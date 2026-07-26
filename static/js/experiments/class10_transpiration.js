const canvas = document.getElementById("transpirationCanvas");
const ctx = canvas.getContext("2d");

let droplets = [];
let experimentRunning = false;

function drawTwig() {
  // Twig stem
  ctx.fillStyle = "#4caf50";
  ctx.fillRect(280, 50, 40, 150);

  // Leaves
  ctx.beginPath();
  ctx.ellipse(260, 80, 40, 20, Math.PI / 4, 0, 2 * Math.PI);
  ctx.fillStyle = "#2e7d32";
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(340, 80, 40, 20, -Math.PI / 4, 0, 2 * Math.PI);
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(260, 140, 40, 20, Math.PI / 4, 0, 2 * Math.PI);
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(340, 140, 40, 20, -Math.PI / 4, 0, 2 * Math.PI);
  ctx.fill();

  // Test tube
  ctx.strokeStyle = "#0288d1";
  ctx.lineWidth = 4;
  ctx.strokeRect(250, 180, 100, 100);
  ctx.fillStyle = "#b3e5fc";
  ctx.fillRect(250, 230, 100, 50);
}

function drawDroplets() {
  for (let i = 0; i < droplets.length; i++) {
    let d = droplets[i];
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, 2 * Math.PI);
    ctx.fillStyle = "rgba(0, 150, 255, 0.7)";
    ctx.fill();
    d.y += d.speed;
    if (d.y > 280) {
      droplets.splice(i, 1);
      i--;
    }
  }
}

function animate() {
  if (!experimentRunning) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawTwig();
  drawDroplets();

  if (Math.random() < 0.1) {
    droplets.push({
      x: 280 + Math.random() * 60,
      y: 190,
      r: 5,
      speed: 2 + Math.random() * 2
    });
  }

  requestAnimationFrame(animate);
}

document.getElementById("startTranspirationBtn").addEventListener("click", () => {
  if (!experimentRunning) {
    experimentRunning = true;
    animate();
    document.getElementById("transpirationResult").textContent = "💧 Water droplets formed due to transpiration!";
    document.getElementById("markTranspirationBtn").disabled = false;
  }
});

document.getElementById("markTranspirationBtn").addEventListener("click", () => {
  document.getElementById("transpirationResult").textContent = "✅ Experiment completed successfully!";
  experimentRunning = false;
});
