document.getElementById("startBtn").addEventListener("click", () => {
  const status = document.getElementById("status");
  const steps = document.querySelectorAll("#stepsList li");
  const water = document.querySelector(".water");
  const leaf1 = document.getElementById("leaf1");
  const leaf2 = document.getElementById("leaf2");

  // Reset
  steps.forEach(step => step.style.fontWeight = "normal");
  water.style.height = "0";
  leaf1.style.color = "black";
  leaf2.style.color = "black";
  status.textContent = "Experiment started...";

  // Step 1: Add water
  setTimeout(() => {
    steps[0].style.fontWeight = "bold";
    status.textContent = "💧 Coloured water is added into the vase.";
  }, 1000);

  // Step 2: Water rises
  setTimeout(() => {
    steps[1].style.fontWeight = "bold";
    status.textContent = "⬆️ Water is moving up the stem...";
    water.style.height = "100%";
  }, 3000);

  // Step 3: Leaves absorb
  setTimeout(() => {
    steps[2].style.fontWeight = "bold";
    status.textContent = "🍃 Leaves are absorbing the coloured water...";
    leaf1.style.color = "blue";
    leaf2.style.color = "blue";
  }, 6000);

  // Step 4: Complete
  setTimeout(() => {
    steps[3].style.fontWeight = "bold";
    status.textContent = "🌿 Transport of water is complete!";
  }, 9000);
});

document.getElementById("markBtn").addEventListener("click", () => {
  fetch("/update_progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ class: 7, completed: 4 }) // adjust completed number
  });
  alert("✅ Experiment marked as completed!");
});
