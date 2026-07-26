const canvas = document.getElementById("reflectionCanvas");
const ctx = canvas.getContext("2d");

let mirrorY = 200; // horizontal mirror line
let rayStart = {x: 100, y: 100};
let rayEnd = {x: 300, y: 200}; // point of incidence
let dragging = false;

function drawSetup() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Mirror line
  ctx.beginPath();
  ctx.moveTo(50, mirrorY);
  ctx.lineTo(550, mirrorY);
  ctx.strokeStyle = "black";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillText("Mirror", 480, mirrorY - 10);

  // Normal at point of incidence
  ctx.beginPath();
  ctx.moveTo(rayEnd.x, mirrorY - 150);
  ctx.lineTo(rayEnd.x, mirrorY + 150);
  ctx.strokeStyle = "gray";
  ctx.setLineDash([5, 5]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Incident ray
  ctx.beginPath();
  ctx.moveTo(rayStart.x, rayStart.y);
  ctx.lineTo(rayEnd.x, mirrorY);
  ctx.strokeStyle = "red";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Reflected ray (mirror symmetry)
  let dx = rayEnd.x - rayStart.x;
  let dy = mirrorY - rayStart.y;
  let reflectedEnd = {x: rayEnd.x + dx, y: mirrorY + dy};

  ctx.beginPath();
  ctx.moveTo(rayEnd.x, mirrorY);
  ctx.lineTo(reflectedEnd.x, reflectedEnd.y);
  ctx.strokeStyle = "blue";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Mark angles
  let angleInc = Math.abs(Math.atan2(mirrorY - rayStart.y, rayEnd.x - rayStart.x) * 180 / Math.PI - 90);
  let angleRef = angleInc;

  document.getElementById("obsText").innerText =
    `Angle of Incidence ≈ ${angleInc.toFixed(1)}°, Angle of Reflection ≈ ${angleRef.toFixed(1)}°`;
}

// Dragging the incident ray start
canvas.addEventListener("mousedown", function(e) {
  let rect = canvas.getBoundingClientRect();
  let x = e.clientX - rect.left;
  let y = e.clientY - rect.top;
  if (Math.hypot(x - rayStart.x, y - rayStart.y) < 15) dragging = true;
});

canvas.addEventListener("mousemove", function(e) {
  if (!dragging) return;
  let rect = canvas.getBoundingClientRect();
  rayStart.x = e.clientX - rect.left;
  rayStart.y = e.clientY - rect.top;
  drawSetup();
});

canvas.addEventListener("mouseup", () => dragging = false);

drawSetup();
