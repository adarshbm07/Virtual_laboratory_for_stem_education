function runReaction() {
  const reaction = document.getElementById("reactionSelect").value;
  const canvas = document.getElementById("reactionCanvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  let obsText = "";

  // Common beaker
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 3;
  ctx.strokeRect(200, 120, 250, 250);

  if (reaction === "metalAcid") {
    // Metal + Acid -> Hydrogen bubbles
    ctx.fillStyle = "#a3d5ff"; // Acid solution
    ctx.fillRect(201, 200, 248, 169);

    // Draw bubbles (H2 gas)
    for (let i = 0; i < 10; i++) {
      ctx.beginPath();
      ctx.arc(300 + Math.random() * 80, 200 + Math.random() * 100, 8, 0, 2 * Math.PI);
      ctx.stroke();
    }
    obsText = "Zinc + HCl → ZnCl₂ + H₂ (gas bubbles evolve).";

  } else if (reaction === "metalSalt") {
    // Metal displacement reaction
    ctx.fillStyle = "#ffcccb"; // Salt solution
    ctx.fillRect(201, 200, 248, 169);

    ctx.fillStyle = "#808080"; // Metal rod dipped
    ctx.fillRect(250, 150, 20, 80);

    obsText = "Fe + CuSO₄ → FeSO₄ + Cu (reddish-brown deposit forms).";

  } else if (reaction === "nonmetalOxygen") {
    // Non-metal burning in oxygen
    ctx.fillStyle = "#fff3b0";
    ctx.fillRect(201, 200, 248, 169);

    ctx.beginPath();
    ctx.fillStyle = "orange";
    ctx.arc(325, 250, 40, 0, 2 * Math.PI); // Flame
    ctx.fill();

    obsText = "S + O₂ → SO₂ (Sulphur burns with a blue flame).";
  }

  document.getElementById("obsText").innerText = obsText;
}
