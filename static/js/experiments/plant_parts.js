document.addEventListener("DOMContentLoaded", () => {
  const infoBox = document.getElementById("infoBox");
  const markBtn = document.getElementById("markBtn");
  const statusBox = document.getElementById("status");

  const partsInfo = {
    root: "Roots anchor the plant and absorb water and nutrients from the soil.",
    stem: "The stem supports the plant and transports water, minerals, and food.",
    leafLeft: "Leaves make food for the plant through photosynthesis.",
    leafRight: "Leaves make food for the plant through photosynthesis.",
    leafTop: "Leaves also help in breathing (exchange of gases)."
  };

  let interacted = false;

  Object.keys(partsInfo).forEach(part => {
    document.getElementById(part).addEventListener("click", () => {
      infoBox.textContent = partsInfo[part];

      if (!interacted) {
        markBtn.disabled = false;
        statusBox.textContent = "Good! Now mark as completed when ready.";
        interacted = true;
      }
    });
  });

  markBtn.addEventListener("click", () => {
    fetch("/update_progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        class: 7,
        experiment: "plant_parts",
        status: "completed"
      })
    })
      .then(r => r.json())
      .then(_ => {
        statusBox.textContent = "✅ Experiment marked as completed!";
        markBtn.disabled = true;
      })
      .catch(() => {
        statusBox.textContent = "⚠️ Error updating progress. Try again.";
      });
  });
});
