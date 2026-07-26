let points = [];
let draggingPoint = null;

const svg = document.getElementById("quadSVG");

// Add gradient for fill
function addGradient() {
  const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
  defs.innerHTML = `
    <linearGradient id="blueFill" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#42a5f5" stop-opacity="0.7"/>
      <stop offset="100%" stop-color="#0d47a1" stop-opacity="0.9"/>
    </linearGradient>
  `;
  svg.appendChild(defs);
}

function draw() {
  svg.innerHTML = "";
  addGradient();

  // Draw quadrilateral
  if (points.length === 4) {
    const quad = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
    quad.setAttribute("points", points.map(p => `${p.x},${p.y}`).join(" "));
    quad.setAttribute("class", "quad");
    svg.appendChild(quad);
  }

  // Draw draggable points
  points.forEach((p, i) => {
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", p.x);
    circle.setAttribute("cy", p.y);
    circle.setAttribute("r", 7);
    circle.setAttribute("class", "point");
    circle.addEventListener("mousedown", () => { draggingPoint = i; });
    svg.appendChild(circle);
  });

  // Update text
  document.getElementById("infoText").textContent =
    `Points placed: ${points.length} / 4`;

  if (points.length === 4) {
    const lengths = [];
    for (let i = 0; i < 4; i++) {
      const p1 = points[i];
      const p2 = points[(i + 1) % 4];
      const len = Math.hypot(p2.x - p1.x, p2.y - p1.y).toFixed(1);
      lengths.push(`Side ${i+1} = ${len}`);
    }
    document.getElementById("lengths").textContent = lengths.join(" | ");
  } else {
    document.getElementById("lengths").textContent = "";
  }
}

// Place points on click
svg.addEventListener("click", function (e) {
  if (points.length < 4 && draggingPoint === null) {
    points.push({ x: e.offsetX, y: e.offsetY });
    draw();
  }
});

// Drag points
svg.addEventListener("mousemove", function (e) {
  if (draggingPoint !== null) {
    points[draggingPoint].x = e.offsetX;
    points[draggingPoint].y = e.offsetY;
    draw();
  }
});
svg.addEventListener("mouseup", () => { draggingPoint = null; });

draw();
