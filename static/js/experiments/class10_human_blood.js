const bloodCanvas = document.getElementById("bloodCanvas");
const bloodCtx = bloodCanvas.getContext("2d");

let cells = [];
let observationRunning = false;

function createCells() {
  cells = [];
  for (let i = 0; i < 60; i++) {
    cells.push({
      x: Math.random() * bloodCanvas.width,
      y: Math.random() * bloodCanvas.height,
      r: 10 + Math.random() * 5,
      type: "RBC",
      dx: (Math.random() - 0.5) * 2,
      dy: (Math.random() - 0.5) * 2
    });
  }
  // WBCs
  for (let i = 0; i < 8; i++) {
    cells.push({
      x: Math.random() * bloodCanvas.width,
      y: Math.random() * bloodCanvas.height,
      r: 15,
      type: "WBC",
      dx: (Math.random() - 0.5) * 1.5,
      dy: (Math.random() - 0.5) * 1.5
    });
  }
  // Platelets
  for (let i = 0; i < 15; i++) {
    cells.push({
      x: Math.random() * bloodCanvas.width,
      y: Math.random() * bloodCanvas.height,
      r: 5,
      type: "Platelet",
      dx: (Math.random() - 0.5) * 1,
      dy: (Math.random() - 0.5) * 1
    });
  }
}

function drawCells() {
  for (let c of cells) {
    bloodCtx.beginPath();
    bloodCtx.arc(c.x, c.y, c.r, 0, 2 * Math.PI);

    if (c.type === "RBC") {
      bloodCtx.fillStyle = "#e53935"; // Red
    } else if (c.type === "WBC") {
      bloodCtx.fillStyle = "#fff176"; // Yellow/White
    } else {
      bloodCtx.fillStyle = "#8d6e63"; // Brownish for Platelets
    }
    bloodCtx.fill();

    c.x += c.dx;
    c.y += c.dy;

    if (c.x < 0 || c.x > bloodCanvas.width) c.dx *= -1;
    if (c.y < 0 || c.y > bloodCanvas.height) c.dy *= -1;
  }
}

function animateBlood() {
  if (!observationRunning) return;
  bloodCtx.clearRect(0, 0, bloodCanvas.width, bloodCanvas.height);
  drawCells();
  requestAnimationFrame(animateBlood);
}

document.getElementById("startBloodBtn").addEventListener("click", () => {
  if (!observationRunning) {
    createCells();
    observationRunning = true;
    animateBlood();
    document.getElementById("bloodResult").textContent = "🔬 You observed RBCs, WBCs and Platelets!";
    document.getElementById("markBloodBtn").disabled = false;
  }
});

document.getElementById("markBloodBtn").addEventListener("click", () => {
  document.getElementById("bloodResult").textContent = "✅ Experiment completed successfully!";
  observationRunning = false;
});
