let canvas, ctx;
let points = [
  {x: 150, y: 300, dragging: false},  // A
  {x: 450, y: 300, dragging: false},  // B
  {x: 450, y: 100, dragging: false}   // C (Right angle at B)
];

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw triangle
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  ctx.lineTo(points[1].x, points[1].y);
  ctx.lineTo(points[2].x, points[2].y);
  ctx.closePath();
  ctx.strokeStyle = "#00796b";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "rgba(0,121,107,0.2)";
  ctx.fill();

  // Draw vertices
  ctx.fillStyle = "#d32f2f";
  points.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  // Calculate side lengths
  let a = distance(points[1], points[2]); // AB vertical
  let b = distance(points[0], points[1]); // BC horizontal
  let c = distance(points[0], points[2]); // AC hypotenuse

  let calc = `a = ${a.toFixed(2)}, b = ${b.toFixed(2)}, c = ${c.toFixed(2)}  
              a² + b² = ${(a*a + b*b).toFixed(2)}  
              c² = ${(c*c).toFixed(2)}  
              ✅ Pythagoras holds: ${(Math.abs((a*a + b*b) - (c*c)) < 1)}`;
  document.getElementById("calcText").innerText = calc;
}

function distance(p1, p2) {
  return Math.sqrt((p1.x - p2.x)**2 + (p1.y - p2.y)**2);
}

// Drag functionality
canvas = document.getElementById("pythCanvas");
ctx = canvas.getContext("2d");

canvas.onmousedown = function(e) {
  let rect = canvas.getBoundingClientRect();
  let mx = e.clientX - rect.left, my = e.clientY - rect.top;
  points.forEach(p => {
    if (Math.abs(mx - p.x) < 10 && Math.abs(my - p.y) < 10) p.dragging = true;
  });
};

canvas.onmousemove = function(e) {
  let rect = canvas.getBoundingClientRect();
  let mx = e.clientX - rect.left, my = e.clientY - rect.top;
  points.forEach(p => {
    if (p.dragging) {
      p.x = mx;
      p.y = my;
      draw();
    }
  });
};

canvas.onmouseup = function() {
  points.forEach(p => p.dragging = false);
};

draw();
