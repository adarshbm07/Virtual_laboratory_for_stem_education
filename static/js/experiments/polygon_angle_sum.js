function update() {
  const n = parseInt(document.getElementById("sides").value);
  document.getElementById("sidesVal").innerText = n;

  const sum = (n - 2) * 180;
  const each = sum / n;

  document.getElementById("sumText").innerText = `Sum = ${sum}°`;
  document.getElementById("angleText").innerText = `Each angle = ${each.toFixed(1)}°`;

  drawPolygon(n);
}

function drawPolygon(n) {
  const svg = document.getElementById("polySVG");
  svg.innerHTML = ""; // clear previous

  const radius = 150;
  const points = [];
  for (let i = 0; i < n; i++) {
    let angle = (2 * Math.PI / n) * i - Math.PI / 2;
    points.push(`${radius * Math.cos(angle)},${radius * Math.sin(angle)}`);
  }

  // Draw polygon
  const poly = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
  poly.setAttribute("points", points.join(" "));
  svg.appendChild(poly);

  // Draw arcs to indicate angles
  for (let i = 0; i < n; i++) {
    let p1 = points[i].split(",").map(Number);
    let p2 = points[(i+1)%n].split(",").map(Number);

    let arc = document.createElementNS("http://www.w3.org/2000/svg", "path");
    let d = `M${p1[0]},${p1[1]} Q${(p1[0]+p2[0])/2},${(p1[1]+p2[1])/2} ${p2[0]},${p2[1]}`;
    arc.setAttribute("d", d);
    arc.setAttribute("class", "angle-arc");
    svg.appendChild(arc);
  }
}

// Initialize
update();
