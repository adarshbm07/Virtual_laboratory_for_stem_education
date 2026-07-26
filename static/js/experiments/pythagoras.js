function update() {
  const a = parseInt(document.getElementById("a").value);
  const b = parseInt(document.getElementById("b").value);
  document.getElementById("aVal").textContent = a;
  document.getElementById("bVal").textContent = b;

  const c = Math.sqrt(a * a + b * b);

  const svg = document.getElementById("pySVG");
  svg.innerHTML = "";

  // Centering offsets (so the triangle is inside SVG area)
  const offsetX = 100;  
  const offsetY = 300;  

  // Triangle vertices
  const points = [
    `${offsetX},${offsetY}`,          // bottom-left (0,0)
    `${offsetX + a},${offsetY}`,      // bottom-right (a,0)
    `${offsetX},${offsetY - b}`       // top-left (0,b)
  ].join(" ");

  // Draw triangle
  const triangle = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
  triangle.setAttribute("points", points);
  triangle.setAttribute("class", "triangle");
  svg.appendChild(triangle);

  // Side labels
  const labelA = document.createElementNS("http://www.w3.org/2000/svg", "text");
  labelA.setAttribute("x", offsetX + a / 2);
  labelA.setAttribute("y", offsetY + 20);
  labelA.setAttribute("class", "text-label");
  labelA.textContent = `a = ${a}`;
  svg.appendChild(labelA);

  const labelB = document.createElementNS("http://www.w3.org/2000/svg", "text");
  labelB.setAttribute("x", offsetX - 40);
  labelB.setAttribute("y", offsetY - b / 2);
  labelB.setAttribute("class", "text-label");
  labelB.textContent = `b = ${b}`;
  svg.appendChild(labelB);

  const labelC = document.createElementNS("http://www.w3.org/2000/svg", "text");
  labelC.setAttribute("x", offsetX + a / 2);
  labelC.setAttribute("y", offsetY - b / 2);
  labelC.setAttribute("class", "text-label");
  labelC.textContent = `c = ${c.toFixed(2)}`;
  svg.appendChild(labelC);

  // Update formula text
  document.getElementById("calcText").textContent =
    `a² + b² = ${a*a} + ${b*b} = ${a*a+b*b} ; c = ${c.toFixed(2)}`;
}

// Initial render
update();
