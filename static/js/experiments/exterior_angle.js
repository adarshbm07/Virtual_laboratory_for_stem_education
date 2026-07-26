const canvas = document.getElementById("triangleCanvas");
const ctx = canvas.getContext("2d");

let step = 0;
function drawTriangle() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.beginPath();
  ctx.moveTo(100, 300); // A
  ctx.lineTo(250, 100); // B
  ctx.lineTo(400, 300); // C
  ctx.closePath();
  ctx.strokeStyle = "#0b66a3";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Label points
  ctx.font = "16px Arial";
  ctx.fillText("A", 90, 310);
  ctx.fillText("B", 240, 90);
  ctx.fillText("C", 410, 310);

  if (step >= 2) {
    // Extend BC
    ctx.beginPath();
    ctx.moveTo(400, 300);
    ctx.lineTo(500, 300);
    ctx.strokeStyle = "red";
    ctx.stroke();
    ctx.fillText("D", 510, 310);
  }

  if (step >= 3) {
    ctx.fillText("∠A", 120, 280);
    ctx.fillText("∠B", 250, 120);
  }

  if (step >= 4) {
    ctx.fillText("∠Exterior", 430, 290);
  }
}

function highlightStep() {
  const steps = document.querySelectorAll("#procedure li");
  steps.forEach((s, i) => {
    s.classList.toggle("active", i === step - 1);
  });
}

function nextStep() {
  if (step < 5) {
    step++;
    drawTriangle();
    highlightStep();
  }
}

drawTriangle();
