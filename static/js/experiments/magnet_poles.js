const magnet = document.getElementById("magnet");
const statusBox = document.getElementById("status");
const markBtn = document.getElementById("markBtn");

document.getElementById("startBtn").addEventListener("click", () => {
  statusBox.textContent = "Magnet swinging...";
  magnet.style.transition = "transform 1s ease-in-out";

  let angle = -30; // initial tilt angle
  let swingCount = 0;

  let swing = setInterval(() => {
    magnet.style.transform = `rotate(${angle}deg)`;
    angle = -angle * 0.7; // gradually reduces amplitude (damping effect)
    swingCount++;

    // Stop oscillation when angle is almost zero
    if (Math.abs(angle) < 2) {
      clearInterval(swing);
      magnet.style.transform = "rotate(0deg)";
      statusBox.textContent = "✅ Magnet aligned North–South!";
      markBtn.disabled = false; // enable mark as completed
    }
  }, 1000);
});

document.getElementById("resetBtn").addEventListener("click", () => {
  magnet.style.transition = "none";
  magnet.style.transform = "rotate(0deg)";
  statusBox.textContent = "Status: Reset. Ready to start again.";
  markBtn.disabled = true;
});

// ✅ Mark experiment as completed
markBtn.addEventListener("click", () => {
  fetch("/update_progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ class: 7, completed: 3 }) // 3rd experiment
  })
    .then(res => res.json())
    .then(() => {
      alert("✅ Experiment marked as completed!");
    });
});
