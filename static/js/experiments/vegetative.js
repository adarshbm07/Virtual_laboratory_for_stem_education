let step = 0;

document.getElementById("plantBtn").addEventListener("click", () => {
  document.getElementById("cutting").style.opacity = "1";
  document.getElementById("status").innerText = "Stem cutting planted. Now water the soil.";
  document.getElementById("plantBtn").disabled = true;
  document.getElementById("waterBtn").disabled = false;
  step = 1;
});

document.getElementById("waterBtn").addEventListener("click", () => {
  if (step === 1) {
    let dropsContainer = document.getElementById("waterDrops");
    dropsContainer.style.display = "block";
    dropsContainer.innerHTML = "";
    for (let i = 0; i < 5; i++) {
      let drop = document.createElement("div");
      drop.className = "drop";
      drop.style.animationDelay = `${i * 0.2}s`;
      dropsContainer.appendChild(drop);
    }

    setTimeout(() => {
      dropsContainer.style.display = "none";
      document.getElementById("roots").style.height = "40px";
      document.getElementById("status").innerText = "Roots are developing. Provide sunlight next.";
      document.getElementById("waterBtn").disabled = true;
      document.getElementById("sunBtn").disabled = false;
      step = 2;
    }, 2000);
  }
});

document.getElementById("sunBtn").addEventListener("click", () => {
  if (step === 2) {
    let rays = document.getElementById("sunRays");
    rays.style.display = "block";

    setTimeout(() => {
      rays.style.display = "none";
      document.getElementById("leaves").innerText = "🍃🍃";
      document.getElementById("leaves").style.opacity = "1";
      document.getElementById("status").innerText = "New leaves have grown! The cutting is now a plant.";
      document.getElementById("sunBtn").disabled = true;
      document.getElementById("markBtn").disabled = false;
      step = 3;
    }, 3000);
  }
});

document.getElementById("markBtn").addEventListener("click", () => {
  fetch("/update_progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ class: 8, completed: 1 })
  });
  document.getElementById("status").innerText = "✅ Experiment marked as completed!";
  document.getElementById("markBtn").disabled = true;
});
