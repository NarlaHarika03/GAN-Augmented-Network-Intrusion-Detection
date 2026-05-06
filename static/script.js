// // <!DOCTYPE html>
// <html lang="en">
// <head>
// <meta charset="UTF-8">
// <title>NIDS Dashboard</title>

// <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

// <style>
// body {
//     margin: 0;
//     font-family: 'Segoe UI', sans-serif;
//     background: radial-gradient(circle at top, #0f172a, #020617);
//     color: #e2e8f0;
// }

// /* HEADER */
// .header {
//     padding: 20px;
//     font-size: 26px;
//     font-weight: bold;
//     text-align: center;
//     background: rgba(2,6,23,0.9);
//     border-bottom: 1px solid #1e293b;
//     letter-spacing: 1px;
// }

// /* CONTAINER */
// .container {
//     padding: 30px;
//     text-align: center;
// }

// /* INPUT */
// textarea {
//     width: 80%;
//     height: 120px;
//     padding: 12px;
//     border-radius: 10px;
//     background: #020617;
//     color: #22c55e;
//     border: 1px solid #334155;
//     transition: 0.3s;
// }

// textarea:focus {
//     border: 1px solid #22c55e;
//     box-shadow: 0 0 10px #22c55e;
// }

// /* BUTTON */
// button {
//     margin-top: 12px;
//     padding: 12px 30px;
//     border-radius: 8px;
//     border: none;
//     background: linear-gradient(90deg, #22c55e, #4ade80);
//     color: black;
//     font-weight: bold;
//     cursor: pointer;
//     transition: 0.3s;
// }

// button:hover {
//     transform: scale(1.05);
//     box-shadow: 0 0 15px #22c55e;
// }

// /* CARD */
// .card {
//     margin-top: 20px;
//     padding: 20px;
//     border-radius: 12px;
//     display: inline-block;
//     min-width: 320px;
//     background: rgba(255,255,255,0.05);
//     backdrop-filter: blur(12px);
//     animation: fadeIn 0.5s ease-in-out;
// }

// .normal {
//     border: 2px solid #22c55e;
//     box-shadow: 0 0 15px #22c55e;
// }

// .attack {
//     border: 2px solid #ef4444;
//     box-shadow: 0 0 20px red;
// }

// /* STATS */
// .stats {
//     display: flex;
//     justify-content: center;
//     gap: 20px;
//     margin-top: 25px;
// }

// .stat-box {
//     padding: 15px;
//     border-radius: 12px;
//     border: 1px solid #334155;
//     width: 150px;
//     background: rgba(2,6,23,0.7);
//     transition: 0.3s;
// }

// .stat-box:hover {
//     transform: translateY(-5px);
//     box-shadow: 0 0 10px #22c55e;
// }

// /* TABLE */
// table {
//     width: 90%;
//     margin: 20px auto;
//     border-collapse: collapse;
//     animation: fadeIn 0.5s;
// }

// th, td {
//     padding: 10px;
//     border-bottom: 1px solid #334155;
// }

// th {
//     color: #22c55e;
// }

// .file-upload {
//     margin-top: 20px;
// }

// /* Hide default input */
// #csvFile {
//     display: none;
// }

// /* Custom upload button */
// .upload-btn {
//     display: inline-block;
//     padding: 10px 25px;
//     border-radius: 8px;
//     background: linear-gradient(90deg, #22c55e, #4ade80);
//     color: black;
//     font-weight: bold;
//     cursor: pointer;
//     transition: 0.3s;
// }

// .upload-btn:hover {
//     transform: scale(1.05);
//     box-shadow: 0 0 12px #22c55e;
// }

// /* File name text */
// #fileName {
//     margin-left: 15px;
//     color: #94a3b8;
//     font-size: 14px;
// }

// /* POPUP ALERT */
// .popup {
//     position: fixed;
//     top: 20px;
//     right: 20px;
//     background: linear-gradient(90deg, #ef4444, #f97316);
//     padding: 15px 20px;
//     border-radius: 10px;
//     display: none;
//     font-weight: bold;
//     box-shadow: 0 0 20px red;
//     animation: slideIn 0.4s ease;
// }

// /* MODEL BOX */
// .model-box {
//     margin-top: 25px;
//     padding: 15px;
//     background: rgba(2,6,23,0.6);
//     border-radius: 10px;
//     border: 1px solid #334155;
// }

// /* ANIMATIONS */
// @keyframes fadeIn {
//     from {opacity: 0; transform: translateY(10px);}
//     to {opacity: 1; transform: translateY(0);}
// }

// @keyframes slideIn {
//     from {transform: translateX(100%);}
//     to {transform: translateX(0);}
// }

// /* CHART */
// #attackChart {
//     margin-top: 30px;
//     max-width: 800px;
// }
// </style>
// </head>

// <body>

// <div class="header">
// 🚨 AI-Based Network Intrusion Detection System
// </div>

// <div class="container">

// <textarea id="inputData" placeholder="Enter 77 comma-separated values"></textarea><br>

// <button onclick="predict()">Analyze Traffic</button>

// <br><br>

// <div class="file-upload">
//     <label for="csvFile" class="upload-btn">Select CSV File</label>
//     <span id="fileName">No file chosen</span>
//     <input type="file" id="csvFile" onchange="showFileName()">
//     <br>
//     <button onclick="uploadCSV()">Upload & Analyze</button>
// </div>

// <div id="resultBox"></div>

// <!-- STATS -->
// <div class="stats">
//     <div class="stat-box">
//         <p>Status</p>
//         <h3 id="status">-</h3>
//     </div>
//     <div class="stat-box">
//         <p>Confidence</p>
//         <h3 id="confidence">-</h3>
//     </div>
//     <div class="stat-box">
//         <p>Attack Type</p>
//         <h3 id="type">-</h3>
//     </div>
// </div>

// <!-- MODEL CONFIDENCE -->
// <div class="model-box">
//     <h3>📊 Model Confidence</h3>
//     <p id="models">-</p>
// </div>

// <!-- GRAPH -->
// <canvas id="attackChart"></canvas>
// <!-- <canvas id="pieChart" style="max-width:500px; margin-top:30px;"></canvas> -->

// <!-- LOG TABLE -->
// <h3>📜 Detection Logs</h3>
// <table id="logTable">
// <tr>
// <th>Time</th>
// <th>Attack</th>
// <th>Confidence</th>
// <th>Severity</th>
// </tr>
// </table>

// <div id="csvResult"></div>

// </div>

// <div id="alertBox" class="popup"></div>

// <script>
// let attackCounts = {};
// let chart;
// let pieChart;

// /* INIT GRAPH */
// function initChart() {
//     const ctx = document.getElementById('attackChart').getContext('2d');

//     chart = new Chart(ctx, {
//         type: 'bar',
//         data: {
//             labels: [],
//             datasets: [{
//                 label: 'Attack Frequency',
//                 data: []
//             }]
//         }
//     });

//     const pieCtx = document.getElementById('pieChart').getContext('2d');

//     pieChart = new Chart(pieCtx, {
//         type: 'pie',
//         data: {
//             labels: [],
//             datasets: [{
//                 data: []
//             }]
//         }
//     });
// }

// /* UPDATE GRAPH */
// function updateChart(label) {
//     if (label.toLowerCase() === "benign") return;

//     if (!attackCounts[label]) attackCounts[label] = 0;
//     attackCounts[label]++;

//     chart.data.labels = Object.keys(attackCounts);
//     chart.data.datasets[0].data = Object.values(attackCounts);
//     chart.update();
// }

// /* ADD LOG */
// function addLog(data) {
//     let table = document.getElementById("logTable");
//     let row = table.insertRow(1);

//     row.insertCell(0).innerText = data.time;
//     row.insertCell(1).innerText = data.prediction;
//     row.insertCell(2).innerText = data.confidence + "%";
//     row.insertCell(3).innerText = data.severity;
// }

// /* ALERT */
// function showAlert(msg) {
//     let box = document.getElementById("alertBox");
//     box.style.display = "block";
//     box.innerText = "⚠️ " + msg;
//     setTimeout(() => box.style.display = "none", 4000);
// }

// /* MAIN PREDICT */
// function predict() {
//     let input = document.getElementById("inputData").value;
//     let resultBox = document.getElementById("resultBox");

//     resultBox.innerHTML = "⏳ Processing...";

//     fetch("/predict", {
//         method: "POST",
//         headers: {"Content-Type": "application/json"},
//         body: JSON.stringify({input: input})
//     })
//     .then(res => res.json())
//     .then(data => {

//         if(data.error){
//             resultBox.innerHTML = `<p style="color:red">${data.error}</p>`;
//             return;
//         }

//         let isAttack = data.prediction.toLowerCase() !== "benign";
//         let className = isAttack ? "attack" : "normal";

//         resultBox.innerHTML = `
//             <div class="card ${className}">
//                 <h2>${isAttack ? "⚠️ ATTACK DETECTED" : "✅ NORMAL TRAFFIC"}</h2>
//                 <p><b>${data.prediction}</b></p>
//                 <p>Confidence: ${data.confidence}%</p>
//                 <p>Severity: ${data.severity}</p>
//             </div>
//         `;

//         document.getElementById("status").innerText = isAttack ? "ATTACK" : "NORMAL";
//         document.getElementById("confidence").innerText = data.confidence + "%";
//         document.getElementById("type").innerText = data.prediction;

//         document.getElementById("models").innerHTML = `
//             CNN: ${data.models.cnn}% |
//             LSTM: ${data.models.lstm}% |
//             GRU: ${data.models.gru}% |
//             Transformer: ${data.models.transformer}%
//         `;

//         addLog(data);
//         updateChart(data.prediction);

//         if(isAttack){
//             showAlert(data.prediction + " detected!");
//         }
//     });
// }

// function showFileName() {
//     let file = document.getElementById("csvFile").files[0];
//     document.getElementById("fileName").innerText = file ? file.name : "No file chosen";
// }

// /* CSV UPLOAD */
// // function uploadCSV() {
// //     let file = document.getElementById("csvFile").files[0];

// //     if (!file) {
// //         alert("Please select a CSV file first");
// //         return;
// //     }

// //     let formData = new FormData();
// //     formData.append("file", file);

// //     document.getElementById("csvResult").innerHTML = "⏳ Processing CSV...";

// //     fetch("/upload", {
// //         method: "POST",
// //         body: formData
// //     })
// //     .then(res => res.json())
// //     .then(data => {

// //         if (data.error) {
// //             document.getElementById("csvResult").innerHTML =
// //                 `<p style="color:red">${data.error}</p>`;
// //             return;
// //         }

// //         // 🔥 Build summary UI
// //         let output = `
// //             <div class="card ${data.attack_rate > 0 ? 'attack' : 'normal'}">
// //                 <h2>📊 CSV Analysis Result</h2>

// //                 <p><b>Total Packets:</b> ${data.total}</p>
// //                 <p><b>Attack Rate:</b> ${data.attack_rate}%</p>
// //                 <p><b>Dominant Attack:</b> ${data.dominant_attack}</p>

// //                 <h3>📌 Distribution</h3>
// //         `;

// //         for (let key in data.summary) {
// //             output += `<p>${key}: ${data.summary[key]}</p>`;
// //         }

// //         output += `</div>`;

// //         document.getElementById("csvResult").innerHTML = output;

// //         // 🔥 Also update graph dynamically
// //         for (let key in data.summary) {
// //             if (key.toLowerCase() !== "benign") {
// //                 attackCounts[key] = data.summary[key];
// //             }
// //         }

// //         chart.data.labels = Object.keys(attackCounts);
// //         chart.data.datasets[0].data = Object.values(attackCounts);
// //         chart.update();
// //     });
// // }

// function uploadCSV() {
//     let file = document.getElementById("csvFile").files[0];
//     let formData = new FormData();
//     formData.append("file", file);

//     fetch("/upload", {
//         method: "POST",
//         body: formData
//     })
//     .then(res => res.json())
//     .then(data => {

//         if(data.error){
//             document.getElementById("csvResult").innerHTML =
//                 `<p style="color:red">${data.error}</p>`;
//             return;
//         }

//         // DISPLAY SUMMARY
//         let output = `<h3>📊 Batch Result</h3>`;
//         output += `<p>Total: ${data.total}</p>`;

//         for (let key in data.summary) {
//             output += `<p>${key}: ${data.summary[key]}</p>`;
//         }

//         document.getElementById("csvResult").innerHTML = output;

//         // 🔥 UPDATE BAR CHART
//         chart.data.labels = Object.keys(data.summary);
//         chart.data.datasets[0].data = Object.values(data.summary);
//         chart.update();

//         // 🔥 UPDATE PIE CHART
//         pieChart.data.labels = Object.keys(data.summary);
//         pieChart.data.datasets[0].data = Object.values(data.summary);
//         pieChart.update();

//         // 🔥 UPDATE LOGS TABLE (MULTIPLE ROWS)
//         let table = document.getElementById("logTable");

//         // Clear old logs except header
//         table.innerHTML = `
//         <tr>
//             <th>Time</th>
//             <th>Attack</th>
//             <th>Confidence</th>
//             <th>Severity</th>
//         </tr>`;

//         let currentTime = new Date().toLocaleTimeString();

//         for (let key in data.summary) {
//             let count = data.summary[key];

//             for (let i = 0; i < count; i++) {
//                 let row = table.insertRow(-1);

//                 row.insertCell(0).innerText = currentTime;
//                 row.insertCell(1).innerText = key;
//                 row.insertCell(2).innerText = "-";
//                 row.insertCell(3).innerText = key.toLowerCase() === "benign" ? "None" : "Detected";
//             }
//         }
//     });
// }

// window.onload = initChart;
// </script>

// </body>
// </html>