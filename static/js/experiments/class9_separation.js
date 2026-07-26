const canvas = document.getElementById("sepCanvas");
const ctx = canvas.getContext("2d");

function drawMixture() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#d9d9d9"; // sand
  ctx.fillRect(150, 300, 200, 30);
  ctx.fillStyle = "#c2f0c2"; // salt (dissolvable)
  ctx.fillRect(150, 270, 200, 30);
  ctx.fillStyle = "#e6e6fa"; // ammonium chloride
  ctx.fillRect(150, 240, 200, 30);
  ctx.fillStyle = "#000";
  ctx.fillText("Mixture: NH4Cl + Sand + Salt", 160, 230);
}

function stepOne() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#e6e6fa";
  ctx.fillRect(200, 200, 100, 30);
  ctx.fillStyle = "#000";
  ctx.fillText("Ammonium chloride sublimes → Collected separately", 100, 150);
  document.getElementById("obsText").textContent =
    "Step 1: On heating, ammonium chloride sublimes and separates.";
}

function stepTwo() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#d9d9d9";
  ctx.fillRect(200, 300, 100, 30);
  ctx.fillStyle = "#c2f0c2";
  ctx.fillRect(200, 260, 100, 30);
  ctx.fillStyle = "#000";
  ctx.fillText("Salt dissolved in water → filtrate", 150, 220);
  ctx.fillText("Sand remains as residue", 160, 340);
  document.getElementById("obsText").textContent =
    "Step 2: On filtration, sand separates as residue, salt dissolves.";
}

function stepThree() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#c2f0c2";
  ctx.fillRect(220, 250, 60, 30);
  ctx.fillStyle = "#000";
  ctx.fillText("Salt obtained after evaporation", 150, 220);
  document.getElementById("obsText").textContent =
    "Step 3: On evaporation of filtrate, salt is recovered.";
}

function resetExperiment() {
  drawMixture();
  document.getElementById("obsText").textContent =
    "Click a step to start separating the mixture.";
}

drawMixture();
