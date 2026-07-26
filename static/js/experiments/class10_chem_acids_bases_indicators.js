function showReaction() {
  const indicator = document.getElementById("indicatorSelect").value;
  const solution = document.getElementById("solutionSelect").value;
  const canvas = document.getElementById("indicatorCanvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw beaker
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 3;
  ctx.strokeRect(200, 100, 200, 250);

  // Default color
  let color = "#cccccc";
  let obsText = "";

  if (indicator === "litmus") {
    if (solution === "acid") {
      color = "red";
      obsText = "Litmus turns RED in acid.";
    } else {
      color = "blue";
      obsText = "Litmus turns BLUE in base.";
    }
  } else if (indicator === "methylOrange") {
    if (solution === "acid") {
      color = "red";
      obsText = "Methyl Orange turns RED in acid.";
    } else {
      color = "yellow";
      obsText = "Methyl Orange turns YELLOW in base.";
    }
  } else if (indicator === "phenolphthalein") {
    if (solution === "acid") {
      color = "colorless";
      obsText = "Phenolphthalein remains COLORLESS in acid.";
    } else {
      color = "pink";
      obsText = "Phenolphthalein turns PINK in base.";
    }
  }

  // Fill beaker with solution
  ctx.fillStyle = (color === "colorless") ? "#ffffff" : color;
  ctx.fillRect(201, 200, 198, 149);

  // Update observation
  document.getElementById("obsText").innerText = obsText;
}
