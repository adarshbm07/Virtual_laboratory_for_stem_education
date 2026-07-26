function showFriction(surface) {
  const output = document.getElementById("outputBox");
  const markBtn = document.getElementById("markBtn");

  let result = "";
  let color = "";

  switch(surface) {
    case "glass":
      result = "🪟 Glass → Very Low Friction ❄️ (smooth surface)";
      color = "#00bcd4"; break;
    case "wood":
      result = "🪵 Wood → Moderate Friction 🌲";
      color = "#8d6e63"; break;
    case "carpet":
      result = "🧶 Carpet → High Friction 🧲 (rough)";
      color = "#c2185b"; break;
    case "sandpaper":
      result = "📄 Sandpaper → Very High Friction 🔥";
      color = "#e64a19"; break;
    case "ice":
      result = "🧊 Ice → Extremely Low Friction 🛷 (slippery)";
      color = "#81d4fa"; break;
    case "marble":
      result = "🏛 Marble → Low Friction ⚪ (polished)";
      color = "#9e9e9e"; break;
    case "rubber":
      result = "🛞 Rubber → High Friction 🚗 (grips well)";
      color = "#4caf50"; break;
    case "grass":
      result = "🌱 Grass → Moderate Friction 🌿";
      color = "#2e7d32"; break;
    case "concrete":
      result = "🏗 Concrete → High Friction 🧱 (rough surface)";
      color = "#6d4c41"; break;
    default:
      result = "❓ Unknown surface";
      color = "#000";
  }

  output.innerText = result;
  output.style.background = color + "20"; // tinted bg
  output.style.borderColor = color;
  output.style.color = color;

  output.style.transform = "scale(1.1)";
  setTimeout(() => { output.style.transform = "scale(1)"; }, 200);

  // Enable completion
  markBtn.disabled = false;
}

document.getElementById("markBtn").addEventListener("click", () => {
  fetch("/update_progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      class: 8,
      experiment: "friction",
      status: "completed"
    })
  })
    .then(r => r.json())
    .then(_ => {
      document.getElementById("outputBox").textContent = "🎉 Experiment marked as completed!";
      document.getElementById("markBtn").disabled = true;
    })
    .catch(() => {
      document.getElementById("outputBox").textContent = "⚠️ Error updating progress. Try again.";
    });
});
