const canvas = document.getElementById("symCanvas");
const ctx = canvas.getContext("2d");

let step = 0;

function drawFigure() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Step 1: Draw square
  ctx.beginPath();
  ctx.rect(150, 100, 200, 200);
  ctx.strokeStyle = "#0b66a3";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Step 2: Draw symmetry line
  if (step >= 2) {
    ctx.beginPath();
    ctx.moveTo(250, 80);
    ctx.lineTo(250, 320);
    ctx.strokeStyle = "red";
    ctx.setLineDash([5, 5]);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Step 3: Show folded part (right half mirrored onto left)
  if (step >= 3) {
    ctx.beginPath();
    ctx.rect(50, 100, 200, 200); // mirrored square
    ctx.strokeStyle = "green";
    ctx.stroke();
    ctx.fillStyle = "rgba(0,200,0,0.2)";
    ctx.fill();
  }

  // Step 4: Overlap check (shaded region = overlap)
  if (step >= 4) {
    ctx.fillStyle = "rgba(0,150,255,0.3)";
    ctx.fillRect(150, 100, 200, 200); // original square highlight
    ctx.fillRect(50, 100, 200, 200);  // mirrored square highlight
  }
}

function highlightStep() {
  const steps = document.querySelectorAll("#procedure li");
  steps.forEach((s, i) => s.classList.toggle("active", i === step - 1));
}

function nextStep() {
  if (step < 4) {
    step++;
    drawFigure();
    highlightStep();
  }
}

// Initial state
drawFigure();
