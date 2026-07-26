const canvas = document.getElementById("bisectorCanvas");
const ctx = canvas.getContext("2d");

let step = 0;

function drawSetup() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw line AB
  ctx.beginPath();
  ctx.moveTo(100, 300);
  ctx.lineTo(400, 300);
  ctx.strokeStyle = "#0b66a3";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillText("A", 90, 300);
  ctx.fillText("B", 410, 300);

  if (step >= 2) {
    // Midpoint
    ctx.beginPath();
    ctx.arc(250, 300, 5, 0, 2 * Math.PI);
    ctx.fillStyle = "red";
    ctx.fill();
    ctx.fillText("M", 260, 290);
  }

  if (step >= 3) {
    // Perpendicular bisector
    ctx.beginPath();
    ctx.moveTo(250, 200);
    ctx.lineTo(250, 400);
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = "green";
    ctx.stroke();
    ctx.setLineDash([]);
  }

  if (step >= 4) {
    // Point P on bisector
    ctx.beginPath();
    ctx.arc(250, 200, 5, 0, 2 * Math.PI);
    ctx.fillStyle = "blue";
    ctx.fill();
    ctx.fillText("P", 260, 190);
  }

  if (step >= 5) {
    // Distances PA & PB
    ctx.beginPath();
    ctx.moveTo(250, 200);
    ctx.lineTo(100, 300);
    ctx.moveTo(250, 200);
    ctx.lineTo(400, 300);
    ctx.strokeStyle = "purple";
    ctx.stroke();
    ctx.fillText("PA = PB", 260, 220);
  }
}

function highlightStep() {
  const steps = document.querySelectorAll("#procedure li");
  steps.forEach((s, i) => s.classList.toggle("active", i === step - 1));
}

function nextStep() {
  if (step < 5) {
    step++;
    drawSetup();
    highlightStep();
  }
}

drawSetup();
