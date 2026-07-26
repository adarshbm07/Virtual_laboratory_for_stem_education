const canvas = document.getElementById("mirrorCanvas");
const ctx = canvas.getContext("2d");
const angleSlider = document.getElementById("angleRange");
const angleDisplay = document.getElementById("angleDisplay");
const observation = document.getElementById("observation-text");
const markBtn = document.getElementById("markReflectionBtn");

function drawReflection(angle) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const centerX = canvas.width / 2;
  const baseY = canvas.height - 50;

  // Mirror
  ctx.beginPath();
  ctx.moveTo(centerX, baseY - 150);
  ctx.lineTo(centerX, baseY + 150);
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 4;
  ctx.stroke();

  // Convert angle
  const radians = angle * Math.PI / 180;
  const length = 120;

  // Incident Ray
  ctx.beginPath();
  ctx.moveTo(centerX, baseY);
  ctx.lineTo(centerX - length * Math.sin(radians), baseY - length * Math.cos(radians));
  ctx.strokeStyle = "#e74c3c";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Reflected Ray
  ctx.beginPath();
  ctx.moveTo(centerX, baseY);
  ctx.lineTo(centerX + length * Math.sin(radians), baseY - length * Math.cos(radians));
  ctx.strokeStyle = "#3498db";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Labels
  ctx.fillStyle = "#000";
  ctx.font = "14px Arial";
  ctx.fillText("Incident Ray", centerX - 100, baseY - 60);
  ctx.fillText("Reflected Ray", centerX + 30, baseY - 60);

  // Update observation
  observation.innerText = `📐 Angle of Incidence = ${angle}°, Angle of Reflection = ${angle}°`;
  markBtn.disabled = false; // enable mark once used
}

angleSlider.addEventListener("input", () => {
  const angle = parseInt(angleSlider.value);
  angleDisplay.textContent = angle;
  drawReflection(angle);
});

// Mark experiment complete
function markExperimentComplete(experimentId) {
  const completed = JSON.parse(localStorage.getItem("completedExperiments") || "{}");
  completed[experimentId] = { completedAt: new Date().toISOString() };
  localStorage.setItem("completedExperiments", JSON.stringify(completed));

  markBtn.disabled = true;
  observation.innerText += "\n✅ Experiment marked as completed.";

  // Optional server update
  fetch("/update_progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      class: 7,
      experiment: experimentId,
      status: "completed"
    })
  }).catch(err => console.warn("Server update failed:", err));
}
window.markExperimentComplete = markExperimentComplete;

// Initial draw
drawReflection(45);
