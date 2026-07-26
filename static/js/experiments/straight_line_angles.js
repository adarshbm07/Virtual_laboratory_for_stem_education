const angle1 = document.getElementById("angle1");
const angle2 = document.getElementById("angle2");
const result = document.getElementById("result");
const verifyBtn = document.getElementById("verifyBtn");
const markBtn = document.getElementById("markBtn");

verifyBtn.addEventListener("click", () => {
  // Reset
  angle1.style.opacity = 0;
  angle2.style.opacity = 0;
  result.textContent = "Measuring angles...";
  markBtn.disabled = true;

  // Show first angle
  setTimeout(() => {
    angle1.style.opacity = 1;
    result.textContent = "First angle revealed!";
  }, 800);

  // Show second angle
  setTimeout(() => {
    angle2.style.opacity = 1;
    result.textContent = "Second angle revealed!";
  }, 1600);

  // Show final sum + enable completion
  setTimeout(() => {
    result.textContent = "✅ The sum of adjacent angles on a straight line = 180°";
    markBtn.disabled = false;
  }, 2600);
});

// Mark as completed
markBtn.addEventListener("click", () => {
  fetch("/update_progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      class: 7,
      experiment: "straight_line_angles",
      status: "completed"
    })
  })
    .then(r => r.json())
    .then(_ => {
      result.textContent = "🎉 Experiment marked as completed!";
      markBtn.disabled = true;
    })
    .catch(() => {
      result.textContent = "⚠️ Error updating progress. Try again.";
    });
});
