function runReaction() {
  const reaction = document.getElementById("reactionSelect").value;
  const canvas = document.getElementById("reactionCanvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  let obsText = "";

  // Beaker/Container setup
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 3;
  ctx.strokeRect(200, 120, 250, 250);

  if (reaction === "thermal") {
    // Thermal Decomposition (CaCO3 → CaO + CO2)
    ctx.fillStyle = "#f4e1d2"; // powder inside container
    ctx.fillRect(201, 200, 248, 169);

    ctx.fillStyle = "orange";
    ctx.fillRect(300, 80, 50, 30); // Flame
    ctx.fillStyle = "red";
    ctx.fillRect(305, 60, 40, 20);

    ctx.beginPath(); // CO2 bubbles
    for (let i = 0; i < 12; i++) {
      ctx.arc(300 + Math.random() * 100, 180 + Math.random() * 100, 8, 0, 2 * Math.PI);
      ctx.stroke();
    }

    obsText = "CaCO₃ (heated) → CaO + CO₂ (gas bubbles evolve).";

  } else if (reaction === "electrolysis") {
    // Electrolysis of water (H2 & O2 bubbles at electrodes)
    ctx.fillStyle = "#a3d5ff"; // Water
    ctx.fillRect(201, 200, 248, 169);

    ctx.fillStyle = "gray";
    ctx.fillRect(230, 150, 10, 80); // Electrode 1
    ctx.fillRect(410, 150, 10, 80); // Electrode 2

    // Bubbles at electrodes
    ctx.fillStyle = "blue";
    for (let i = 0; i < 10; i++) {
      ctx.beginPath();
      ctx.arc(235 + Math.random() * 5, 200 + Math.random() * 100, 6, 0, 2 * Math.PI);
      ctx.fill();
    }
    ctx.fillStyle = "green";
    for (let i = 0; i < 10; i++) {
      ctx.beginPath();
      ctx.arc(415 + Math.random() * 5, 200 + Math.random() * 100, 6, 0, 2 * Math.PI);
      ctx.fill();
    }

    obsText = "Electrolysis of water: H₂ at cathode, O₂ at anode.";

  } else if (reaction === "photolysis") {
    // Photolysis (AgCl decomposition in sunlight)
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(201, 200, 248, 169);

    ctx.fillStyle = "yellow"; // Sunlight
    ctx.beginPath();
    ctx.arc(325, 100, 40, 0, 2 * Math.PI);
    ctx.fill();

    ctx.fillStyle = "#666";
    ctx.fillRect(250, 250, 150, 80); // Turning dark

    obsText = "2AgCl (sunlight) → 2Ag + Cl₂ (white → grey/black).";
  }

  document.getElementById("obsText").innerText = obsText;
}
