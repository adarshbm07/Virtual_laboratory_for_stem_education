function showStep(step) {
  const leaf = document.getElementById("leaf");
  const text = document.getElementById("experiment-text");
  const observation = document.getElementById("observation-text");

  // reset leaf state
  leaf.className = "leaf";

  if (step === "boil_water") {
    leaf.classList.add("boiling");
    text.innerText = "Leaf is boiled in hot water to soften it.";
    observation.innerText = "Boiling in water makes the leaf soft and kills cells.";
  }

  if (step === "alcohol") {
    leaf.classList.add("decolorized");
    text.innerText = "Leaf is boiled in alcohol to remove chlorophyll.";
    observation.innerText = "The green pigment dissolves in alcohol, leaving a pale leaf.";
  }

  if (step === "iodine") {
    leaf.classList.add("starch");
    text.innerText = "Iodine solution is added to test for starch.";
    observation.innerText = "Leaf turns blue-black, showing presence of starch (hence chlorophyll is required for photosynthesis).";
  }
}
