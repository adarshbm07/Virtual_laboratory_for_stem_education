const canvas = document.getElementById("reactionCanvas");
const ctx = canvas.getContext("2d");

function resetCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#eee";
  ctx.fillRect(150, 250, 200, 100); // beaker
  ctx.fillStyle = "#a3c2f7";
  ctx.fillRect(150, 280, 200, 70); // acid
  ctx.strokeRect(150, 250, 200, 100);
  ctx.fillStyle = "#000";
  ctx.fillText("Dilute HCl", 210, 370);
}

function drawBubbles() {
  for (let i = 0; i < 5; i++) {
    let x = 250 + Math.random() * 80 - 40;
    let y = 320 - Math.random() * 50;
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, 2 * Math.PI);
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.stroke();
  }
}

function startReaction() {
  resetCanvas();
  const metal = document.getElementById("metalSelect").value;
  if (!metal) {
    document.getElementById("obsText").textContent =
      "Select a metal to see the reaction with dilute HCl.";
    return;
  }

  ctx.fillStyle = "#888";
  ctx.fillRect(230, 300, 40, 20); // metal piece

  if (metal === "zinc" || metal === "iron") {
    drawBubbles();
    document.getElementById("obsText").textContent =
      `${metal.toUpperCase()} reacts with dilute HCl → ${metal.toUpperCase()}Cl₂ + H₂ gas released.`;
  } else if (metal === "copper") {
    document.getElementById("obsText").textContent =
      "Copper does not react with dilute HCl. No bubbles observed.";
  }
}

// initial beaker
resetCanvas();
