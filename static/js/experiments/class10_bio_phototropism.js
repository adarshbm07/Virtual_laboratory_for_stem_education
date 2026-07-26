let bending = false;
let angle = 0;
let lightOn = false;

function drawSetup() {
  const canvas = document.getElementById("photoCanvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Pot
  ctx.fillStyle = "#8b5a2b";
  ctx.fillRect(250, 300, 100, 50);

  // Plant stem
  ctx.strokeStyle = "#228B22";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(300, 300);
  ctx.lineTo(300, 180);
  ctx.stroke();

  // Leaf
  ctx.fillStyle = "#2ecc71";
  ctx.beginPath();
  ctx.ellipse(300, 180, 20, 10, 0, 0, 2 * Math.PI);
  ctx.fill();

  // Lamp (light source on right side)
  if (lightOn) {
    ctx.fillStyle = "#ffd60a";
    ctx.beginPath();
    ctx.arc(520, 100, 40, 0, 2 * Math.PI);
    ctx.fill();
  }
}

function startExperiment() {
  if (bending) return;
  bending = true;
  lightOn = true;
  angle = 0;

  const canvas = document.getElementById("photoCanvas");
  const ctx = canvas.getContext("2d");

  let growthInterval = setInterval(() => {
    drawSetup();

    // Draw bending plant
    ctx.save();
    ctx.translate(300, 300);
    ctx.rotate(-angle * Math.PI / 180); // bend towards light (right side)
    ctx.strokeStyle = "#228B22";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -120);
    ctx.stroke();

    ctx.fillStyle = "#2ecc71";
    ctx.beginPath();
    ctx.ellipse(0, -120, 20, 10, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.restore();

    angle += 2;

    if (angle >= 25) {
      clearInterval(growthInterval);
      bending = false;
      document.getElementById("obsText").innerText =
        "The plant bent towards the light source, showing positive phototropism.";
    }
  }, 300);

  document.getElementById("obsText").innerText = "Light is on, plant is bending...";
}

function resetExperiment() {
  bending = false;
  lightOn = false;
  angle = 0;
  drawSetup();
  document.getElementById("obsText").innerText =
    "Click 'Turn On Light' to begin the experiment...";
}

window.onload = drawSetup;
