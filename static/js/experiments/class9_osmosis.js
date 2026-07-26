let targetSize = 90;   // target potato half-height
let currentSize = 90;  // animated potato size
let flowDirection = 0; // -1 = out, 0 = none, 1 = in
let arrowOffset = 0;   // animation offset for arrows

function updateOsmosis() {
  const solution = document.getElementById("solutionSelect").value;
  const obsText = document.getElementById("obsText");

  if (solution === "water") {
    targetSize = 110; // potato swells
    flowDirection = 1; // water flows IN
    obsText.innerText = "In distilled water, the potato absorbs water and becomes turgid (swells).";
  } else if (solution === "salt") {
    targetSize = 60; // potato shrinks
    flowDirection = -1; // water flows OUT
    obsText.innerText = "In salt solution, water leaves the potato, making it shrink (plasmolysis).";
  } else if (solution === "sugar") {
    targetSize = 90; // normal
    flowDirection = 0; // no flow
    obsText.innerText = "In sugar solution, no major change occurs (isotonic state).";
  }
}

function drawArrows(ctx) {
  ctx.strokeStyle = "#000";
  ctx.fillStyle = "#000";
  ctx.lineWidth = 2;

  const arrowCount = 4;
  for (let i = 0; i < arrowCount; i++) {
    const y = 120 + i * 40;
    const offset = (arrowOffset + i * 20) % 40;

    if (flowDirection === 1) {
      // arrows pointing IN
      ctx.beginPath();
      ctx.moveTo(120 + offset, y);
      ctx.lineTo(180, y);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(180, y);
      ctx.lineTo(170, y - 6);
      ctx.lineTo(170, y + 6);
      ctx.closePath();
      ctx.fill();
    } else if (flowDirection === -1) {
      // arrows pointing OUT
      ctx.beginPath();
      ctx.moveTo(220, y);
      ctx.lineTo(280 - offset, y);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(280 - offset, y);
      ctx.lineTo(270 - offset, y - 6);
      ctx.lineTo(270 - offset, y + 6);
      ctx.closePath();
      ctx.fill();
    }
  }
}

function drawOsmosis() {
  const canvas = document.getElementById("osmosisCanvas");
  const ctx = canvas.getContext("2d");

  // Animate potato size
  currentSize += (targetSize - currentSize) * 0.05;
  arrowOffset += 2;

  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw beaker
  ctx.fillStyle = "#cce6ff";
  ctx.fillRect(50, 50, 300, 220);

  // Draw potato (ellipse)
  ctx.fillStyle = "#ffdd99";
  ctx.beginPath();
  ctx.ellipse(200, 160, 60, currentSize, 0, 0, 2 * Math.PI);
  ctx.fill();

  // Potato outline
  ctx.strokeStyle = "#333";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Draw arrows for water movement
  if (flowDirection !== 0) {
    drawArrows(ctx);
  }

  requestAnimationFrame(drawOsmosis);
}

// Initialize
window.onload = function () {
  updateOsmosis();
  drawOsmosis();
};
