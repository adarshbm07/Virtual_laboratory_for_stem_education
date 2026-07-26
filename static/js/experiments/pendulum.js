let count = 0;
let running = false;
let interval;

const string = document.getElementById("string");
const countBox = document.getElementById("count");
const statusBox = document.getElementById("status");
const markBtn = document.getElementById("markBtn");

document.getElementById("startBtn").addEventListener("click", () => {
  if (!running) {
    running = true;
    count = 0;
    countBox.textContent = count;
    string.style.animation = "swing 2s infinite ease-in-out";

    // Count oscillations every 2 sec (one full swing cycle)
    interval = setInterval(() => {
      count++;
      countBox.textContent = count;
      if (count > 0) markBtn.disabled = false; // enable after first oscillation
    }, 2000);

    statusBox.textContent = "📌 Status: Pendulum in motion...";
  }
});

document.getElementById("stopBtn").addEventListener("click", () => {
  running = false;
  string.style.animation = "none";
  clearInterval(interval);
  statusBox.textContent = `📌 Status: Stopped after ${count} oscillations.`;
});

// ✅ Mark experiment as completed
markBtn.addEventListener("click", () => {
  let completed = JSON.parse(localStorage.getItem("completedExperiments")) || {};
  completed["simple_pendulum"] = { completedAt: new Date().toISOString() };
  localStorage.setItem("completedExperiments", JSON.stringify(completed));

  markBtn.disabled = true;
  statusBox.textContent = "✅ Experiment marked as completed.";

  // Optional: update backend
  fetch("/update_progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      class: 7,
      subject: "physics",
      experiment: "simple_pendulum",
      status: "completed"
    })
  }).catch(err => console.warn("Server update failed:", err));
});
  