const stream1 = document.getElementById("stream1");
const stream2 = document.getElementById("stream2");
const stream3 = document.getElementById("stream3");
const statusBox = document.getElementById("status");
const markBtn = document.getElementById("markBtn");

document.getElementById("fillBtn").addEventListener("click", () => {
  stream1.style.width = "50px";   // top hole (weak pressure)
  stream2.style.width = "100px";  // middle hole (medium pressure)
  stream3.style.width = "160px";  // bottom hole (strong pressure)
  statusBox.textContent = "💦 Tank filled: Pressure increases with depth!";
});

document.getElementById("emptyBtn").addEventListener("click", () => {
  stream1.style.width = "0";
  stream2.style.width = "0";
  stream3.style.width = "0";
  statusBox.textContent = "⬇ Tank emptied.";
});

// Mark experiment as completed (update localStorage and optional backend)
markBtn.addEventListener("click", () => {
  let completed = JSON.parse(localStorage.getItem("completedExperiments") || "{}");
  completed["liquid_pressure"] = { completedAt: new Date().toISOString() };
  localStorage.setItem("completedExperiments", JSON.stringify(completed));

  markBtn.disabled = true;
  statusBox.textContent = "✅ Experiment marked as completed.";

  // Optional backend update (keeps previous behavior if you have endpoint)
  fetch("/update_progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ class: 7, experiment: "liquid_pressure", status: "completed" })
  }).catch(err => console.warn("Server update failed:", err));
});
