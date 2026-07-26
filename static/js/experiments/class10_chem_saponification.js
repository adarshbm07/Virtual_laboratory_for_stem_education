function runSaponification() {
  const canvas = document.getElementById("saponificationCanvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw beaker
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 3;
  ctx.strokeRect(200, 100, 250, 280);

  // Oil layer
  ctx.fillStyle = "#ffcc66";
  ctx.fillRect(201, 300, 248, 80);

  // NaOH solution layer
  ctx.fillStyle = "#a3d5ff";
  ctx.fillRect(201, 200, 248, 100);

  // Heat source
  ctx.fillStyle = "orange";
  ctx.fillRect(300, 70, 50, 30);
  ctx.fillStyle = "red";
  ctx.fillRect(310, 50, 30, 20);

  // After reaction (soap + glycerol)
  ctx.fillStyle = "#fff";
  for (let i = 0; i < 20; i++) {
    ctx.beginPath();
    ctx.arc(220 + Math.random() * 200, 180 + Math.random() * 180, 10, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
  }

  // Glycerol drops
  ctx.fillStyle = "#996633";
  for (let i = 0; i < 10; i++) {
    ctx.beginPath();
    ctx.arc(230 + Math.random() * 180, 340 + Math.random() * 30, 6, 0, 2 * Math.PI);
    ctx.fill();
  }

  document.getElementById("obsText").innerText = 
    "Oil + NaOH (heated) → Soap (white precipitate) + Glycerol (brown liquid).";
}
