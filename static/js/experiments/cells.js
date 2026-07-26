function showCell(type) {
  const cellImage = document.getElementById("cellImage");
  const label = document.getElementById("label");
  const markBtn = document.getElementById("markBtn");
  const statusBox = document.getElementById("status");

  if (type === "onion") {
    cellImage.src = "/static/images/onion_cell.png";
    label.textContent = "Onion Peel Cell: Has cell wall, nucleus, cytoplasm.";
  } else if (type === "cheek") {
    cellImage.src = "/static/images/cheek_cell.png";
    label.textContent = "Cheek Cell: Has nucleus and cytoplasm. No cell wall.";
  }

  // Enable mark button after first interaction
  markBtn.disabled = false;
  statusBox.textContent = "Good! Now mark as completed when ready.";
}

document.addEventListener("DOMContentLoaded", () => {
  const markBtn = document.getElementById("markBtn");
  const statusBox = document.getElementById("status");

  markBtn.addEventListener("click", () => {
    fetch("/update_progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        class: 7,
        experiment: "cells",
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
