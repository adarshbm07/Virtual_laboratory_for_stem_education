let canvas = document.getElementById("triangleCanvas");
let ctx = canvas.getContext("2d");

// Base triangle coordinates (ABC)
let A = { x: 100, y: 300 };
let B = { x: 250, y: 100 };
let C = { x: 400, y: 300 };

function distance(p1, p2) {
  return Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
}

function drawTriangles(scale) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw first triangle (ABC)
  ctx.beginPath();
  ctx.moveTo(A.x, A.y);
  ctx.lineTo(B.x, B.y);
  ctx.lineTo(C.x, C.y);
  ctx.closePath();
  ctx.fillStyle = "#64b5f6";
  ctx.fill();
  ctx.stroke();

  // Scaled triangle (PQR)
  let P = { x: 450, y: 300 };
  let Q = { x: 450 + (B.x - A.x) * scale, y: 300 - (A.y - B.y) * scale };
  let R = { x: 450 + (C.x - A.x) * scale, y: 300 };

  ctx.beginPath();
  ctx.moveTo(P.x, P.y);
  ctx.lineTo(Q.x, Q.y);
  ctx.lineTo(R.x, R.y);
  ctx.closePath();
  ctx.fillStyle = "#81c784";
  ctx.fill();
  ctx.stroke();

  // Calculate ratios
  let AB = distance(A, B);
  let BC = distance(B, C);
  let AC = distance(A, C);

  let PQ = distance(P, Q);
  let QR = distance(Q, R);
  let PR = distance(P, R);

  let text = `AB/PQ = ${(AB/PQ).toFixed(2)}, BC/QR = ${(BC/QR).toFixed(2)}, AC/PR = ${(AC/PR).toFixed(2)}`;
  document.getElementById("ratioText").innerText = text;
}

// Slider control
let slider = document.getElementById("scaleSlider");
let scaleDisplay = document.getElementById("scaleValue");

slider.oninput = function () {
  scaleDisplay.innerText = this.value;
  drawTriangles(parseFloat(this.value));
};

// Initial draw
drawTriangles(parseFloat(slider.value));
