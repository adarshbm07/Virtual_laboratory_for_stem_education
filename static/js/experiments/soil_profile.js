let step = 0;
const layers = ["subsoil", "parent", "bedrock"];

document.getElementById("digBtn").addEventListener("click", () => {
  if (step < layers.length) {
    let layer = document.querySelector("." + layers[step]);
    layer.style.opacity = "1";
    step++;
    document.getElementById("status").textContent = `⛏️ You revealed ${layer.textContent}`;
  } else {
    document.getElementById("status").textContent = "✅ All soil layers revealed!";
  }
});

document.getElementById("markBtn").addEventListener("click", () => {
  fetch("/update_progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ class: 7, completed: 3 })
  });
  alert("✅ Experiment marked as completed!");
});
