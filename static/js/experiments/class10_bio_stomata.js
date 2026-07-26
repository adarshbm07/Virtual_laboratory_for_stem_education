function showMicroscopeView() {
  const canvas = document.getElementById("stomataCanvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Background (leaf peel texture)
  ctx.fillStyle = "#ccffcc";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw multiple stomata (guard cells + pore)
  for (let i = 0; i < 8; i++) {
    let x = 80 + i * 60;
    let y = 150 + (Math.random() * 80 - 40);

    // Guard cells
    ctx.fillStyle = "#4CAF50";
    ctx.beginPath();
    ctx.ellipse(x, y, 20, 40, Math.PI / 4, 0, 2 * Math.PI);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(x + 30, y, 20, 40, -Math.PI / 4, 0, 2 * Math.PI);
    ctx.fill();

    // Stomatal pore
    ctx.fillStyle = "#000";
    ctx.fillRect(x + 10, y - 20, 10, 40);
  }

  document.getElementById("obsText").innerText =
    "Stomata are visible with guard cells (green) and a central pore (black).";
}
