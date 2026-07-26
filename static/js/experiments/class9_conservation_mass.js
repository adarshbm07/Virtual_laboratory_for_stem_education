const canvas = document.getElementById("reactionCanvas");
const ctx = canvas.getContext("2d");

function drawReaction(reactA, reactB, prod) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Reactants
  ctx.fillStyle = "#3498db";
  ctx.fillRect(80, 100, 50, reactA * 2);
  ctx.fillStyle = "#2ecc71";
  ctx.fillRect(180, 100, 50, reactB * 2);

  // Products
  ctx.fillStyle = "#e67e22";
  ctx.fillRect(350, 100, 60, prod * 2);

  ctx.fillStyle = "black";
  ctx.fillText("Reactant A", 70, 90);
  ctx.fillText("Reactant B", 170, 90);
  ctx.fillText("Products", 345, 90);
}

function startReaction() {
  let reactA = parseFloat(document.getElementById("reactantA").value);
  let reactB = parseFloat(document.getElementById("reactantB").value);

  if (isNaN(reactA) || isNaN(reactB)) {
    document.getElementById("obsText").innerText = "Please enter valid reactant values.";
    return;
  }

  let totalMass = reactA + reactB;
  drawReaction(reactA, reactB, totalMass);

  document.getElementById("obsText").innerText =
    `Reactants: ${reactA}g + ${reactB}g = ${totalMass}g → Products: ${totalMass}g. 
    ✅ Law of Conservation of Mass verified.`;
}
