const angleA = document.getElementById("angleA");
const angleB = document.getElementById("angleB");
const angleC = document.getElementById("angleC");
const result = document.getElementById("result");
const cutBtn = document.getElementById("cutBtn");
const markBtn = document.getElementById("markBtn");

cutBtn.addEventListener("click", () => {
  // Reset before animation
  [angleA, angleB, angleC].forEach(a => {
    a.style.opacity = 0;
    a.removeAttribute("transform");
  });
  result.textContent = "Cutting the triangle... ✂️";
  markBtn.disabled = true;

  // Step 1: Show & move angle A
  setTimeout(() => {
    angleA.style.opacity = 1;
    angleA.setAttribute("transform", "translate(50,180)");
    result.textContent = "First angle placed...";
  }, 800);

  // Step 2: Show & move angle B
  setTimeout(() => {
    angleB.style.opacity = 1;
    angleB.setAttribute("transform", "translate(110,180)");
    result.textContent = "Second angle placed...";
  }, 1800);

  // Step 3: Show & move angle C
  setTimeout(() => {
    angleC.style.opacity = 1;
    angleC.setAttribute("transform", "translate(170,180)");
    result.textContent = "Third angle placed...";
  }, 2800);

  // Step 4: Final message + enable completion
  setTimeout(() => {
    result.textContent = "✅ All three angles form a straight line → 180°";
    markBtn.disabled = false;
  }, 3800);
});

// Mark as completed
markBtn.addEventListener("click", () => {
  fetch("/update_progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      class: 7,
      experiment: "triangle_property",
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
