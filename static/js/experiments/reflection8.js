const canvas = document.getElementById("mirrorCanvas");
const ctx = canvas.getContext("2d");

let mirrorY = canvas.height / 2; // horizontal mirror
let incidentX = 300, incidentY = 120; 
let dragging = false;

// Draw Scene
function drawScene() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Mirror Line
  ctx.beginPath();
  ctx.moveTo(0, mirrorY);
  ctx.lineTo(canvas.width, mirrorY);
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Normal Line
  ctx.beginPath();
  ctx.setLineDash([6, 6]);
  ctx.moveTo(incidentX, mirrorY - 150);
  ctx.lineTo(incidentX, mirrorY + 150);
  ctx.strokeStyle = "red";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.setLineDash([]);

  // Incident Ray
  ctx.beginPath();
  ctx.moveTo(incidentX, incidentY);
  ctx.lineTo(incidentX, mirrorY);
  ctx.strokeStyle = "#0b66a3";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Reflected Ray
  let reflectedY = mirrorY + (mirrorY - incidentY);
  ctx.beginPath();
  ctx.moveTo(incidentX, mirrorY);
  ctx.lineTo(incidentX, reflectedY);
  ctx.strokeStyle = "#ff9800";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Angles (since movement is vertical, just relative distance)
  let incidenceAngle = Math.atan2(mirrorY - incidentY, 100) * (180 / Math.PI);
  incidenceAngle = Math.abs(incidenceAngle);

  document.getElementById("incidence").innerText = incidenceAngle.toFixed(1) + "°";
  document.getElementById("reflection").innerText = incidenceAngle.toFixed(1) + "°";

  // Enable completion when user interacts
  document.getElementById("markBtn").disabled = false;
}

canvas.addEventListener("mousedown", (e) => {
  let rect = canvas.getBoundingClientRect();
  let x = e.clientX - rect.left;
  let y = e.clientY - rect.top;
  if (Math.abs(x - incidentX) < 25 && Math.abs(y - incidentY) < 25) {
    dragging = true;
  }
});

canvas.addEventListener("mousemove", (e) => {
  if (dragging) {
    let rect = canvas.getBoundingClientRect();
    incidentX = e.clientX - rect.left;
    incidentY = e.clientY - rect.top;
    if (incidentY < mirrorY - 10) {
      drawScene();
    }
  }
});

canvas.addEventListener("mouseup", () => dragging = false);

drawScene();

// -------------------------
// Progress Update
// -------------------------
document.getElementById("markBtn").addEventListener("click", () => {
  fetch("/update_progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      class: 8,
      experiment: "reflection",
      status: "completed"
    })
  })
    .then(r => r.json())
    .then(_ => {
      document.getElementById("incidence").innerText = "🎉 Completed!";
      document.getElementById("reflection").innerText = "";
      document.getElementById("markBtn").disabled = true;
    })
    .catch(() => {
      alert("⚠️ Error updating progress. Try again.");
    });
});
