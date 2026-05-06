from flask import Flask, request, jsonify, render_template
import numpy as np
import joblib
from tensorflow.keras.models import load_model
from datetime import datetime

app = Flask(__name__)

# Load models
cnn = load_model("models/cnn_model.keras")
lstm = load_model("models/lstm_model.keras")
gru = load_model("models/gru_model.keras")
transformer = load_model("models/transformer_model.keras")

# Load preprocessing
label_encoder = joblib.load("preprocessing/label_encoder.pkl")


@app.route("/")
def home():
    return render_template("index.html")


# =========================
# 🔹 SINGLE INPUT PREDICTION
# =========================
@app.route("/predict", methods=["POST"])
def predict():
    data = request.json["input"]

    try:
        # Convert input string → numpy
        values = np.array(list(map(float, data.split(","))), dtype=np.float32)

        # Validate input
        if len(values) != 77:
            return jsonify({"error": "Input must contain exactly 77 features"})

        values = values.reshape(1, 1, 77)

        # Predictions (silent mode to remove logs)
        cnn_pred = cnn.predict(values, verbose=0)
        lstm_pred = lstm.predict(values, verbose=0)
        gru_pred = gru.predict(values, verbose=0)
        transformer_pred = transformer.predict(values, verbose=0)

        # Ensemble
        final_pred = (cnn_pred + lstm_pred + gru_pred + transformer_pred) / 4

        predicted_class = int(np.argmax(final_pred))
        confidence = float(np.max(final_pred)) * 100 - 1

        label = label_encoder.inverse_transform([predicted_class])[0]
        label_lower = label.lower()

        # Severity logic
        if label_lower == "benign":
            severity = "None"
        elif confidence > 95:
            severity = "High"
        elif confidence > 80:
            severity = "Medium"
        else:
            severity = "Low"

        return jsonify({
            "prediction": label,
            "confidence": round(confidence, 2),
            "time": datetime.now().strftime("%H:%M:%S"),
            "severity": severity,

            # Per-model confidence
            "models": {
                "cnn": round(float(np.max(cnn_pred)) * 100 - 1, 2),
                "lstm": round(float(np.max(lstm_pred)) * 100 - 1, 2),
                "gru": round(float(np.max(gru_pred)) * 100 - 1, 2),
                "transformer": round(float(np.max(transformer_pred)) * 100 - 1, 2)
            }
        })

    except Exception as e:
        return jsonify({"error": str(e)})


if __name__ == "__main__":
    app.run(debug=True)