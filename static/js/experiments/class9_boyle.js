const canvas = document.getElementById("boyleCanvas");
const ctx = canvas.getContext("2d");

let volume = 200; // cm³
let pressure = 1 / volume; // proportional, not absolute

function updateVolume(val) {
  volume = parseInt(val);
  pressure = 1 / volume;
  document.getElementById("volVal").innerText = volume;
  document.getElementById("obsText").innerText =
    `At volume ${volume} cm³, pressure is proportional to ${pressure.toFixed(4)} (1/V).`;
  drawCylinder();
}

function drawCylinder() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Cylinder outline
  ctx.beginPath();
  ctx.rect(150, 50, 100, 300);
  ctx.strokeStyle = "black";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Piston position depends on volume
  let pistonHeight = (volume / 300) * 300; // scaled
  let pistonY = 350 - pistonHeight;

  // Piston
  ctx.fillStyle = "#0288d1";
  ctx.fillRect(150, pistonY, 100, 10);

  // Gas area
  ctx.fillStyle = "rgba(255, 193, 7, 0.4)";
  ctx.fillRect(150, pistonY + 10, 100, 390 - pistonY);

  // Labels
  ctx.fillStyle = "black";
  ctx.font = "14px Arial";
  ctx.fillText(`Volume: ${volume} cm³`, 140, 30);
  ctx.fillText(`Pressure ∝ ${pressure.toFixed(4)}`, 140, 50);
}

// Initial draw
drawCylinder();
