let conditions = { water: false, air: false, warmth: false };

document.getElementById("addWaterBtn").addEventListener("click", () => {
  conditions.water = true;
  updateStatus();
});

document.getElementById("giveAirBtn").addEventListener("click", () => {
  conditions.air = true;
  updateStatus();
});

document.getElementById("warmBtn").addEventListener("click", () => {
  conditions.warmth = true;
  updateStatus();
});

document.getElementById("markBtn").addEventListener("click", () => {
  fetch("/update_progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ class: 7, completed: 1 }) // 👈 mark as completed
  });
  alert("✅ Experiment marked as completed!");
});

function updateStatus() {
  let status = document.getElementById("status");
  let seed = document.getElementById("seed");
  let sprout = document.getElementById("sprout");
  let leaves = document.getElementById("leaves");

  if (conditions.water && conditions.air && conditions.warmth) {
    status.textContent = "✅ All conditions met! The seed is germinating...";
    seed.style.transform = "translateX(-50%) scale(0.7)";
    sprout.style.height = "60px";

    setTimeout(() => {
      leaves.style.transform = "translateX(-50%) scale(1)";
      status.textContent = "🌱 The seed has sprouted into a seedling!";
    }, 2000);
  } else {
    status.textContent = `Status: ${
      conditions.water ? "💧 Water ✔ " : "💧 Water ✖ "
    } ${conditions.air ? "🌬️ Air ✔ " : "🌬️ Air ✖ "}
      ${conditions.warmth ? "☀️ Warmth ✔" : "☀️ Warmth ✖"}`;
  }
}
