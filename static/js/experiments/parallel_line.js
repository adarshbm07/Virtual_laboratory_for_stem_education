const canvas = document.getElementById("constructionCanvas");
const ctx = canvas.getContext("2d");
let step = 1;
const stepDesc = document.getElementById("stepDesc");
const markBtn = document.getElementById("markBtn");

function drawStep(step) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#0b66a3";

  if (step === 1) {
    ctx.beginPath();
    ctx.moveTo(100, 300);
    ctx.lineTo(500, 300);
    ctx.stroke();
    ctx.fillText("A", 90, 300);
    ctx.fillText("B", 510, 300);

    ctx.beginPath();
    ctx.arc(300, 150, 5, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillText("P", 310, 150);

    stepDesc.innerText = "Step 1: Draw line AB and mark a point P above it.";
  } else if (step === 2) {
    drawStep(1);
    ctx.beginPath();
    ctx.moveTo(300, 150);
    ctx.lineTo(450, 350);
    ctx.stroke();
    stepDesc.innerText = "Step 2: Draw a line through P cutting AB at point C.";
  } else if (step === 3) {
    drawStep(2);
    ctx.beginPath();
    ctx.arc(450, 350, 30, Math.PI, 1.2 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(300, 150, 30, 0.2 * Math.PI, 0.7 * Math.PI);
    ctx.stroke();
    stepDesc.innerText = "Step 3: Using compass, copy angle at C to point P.";
  } else if (step === 4) {
    drawStep(3);
    ctx.beginPath();
    ctx.moveTo(200, 150);
    ctx.lineTo(500, 150);
    ctx.strokeStyle = "green";
    ctx.stroke();
    stepDesc.innerText = "Step 4: Draw line through P parallel to AB.";
    markBtn.disabled = false;
  }
}

function nextStep() {
  if (step < 4) step++;
  drawStep(step);
}

function prevStep() {
  if (step > 1) step--;
  drawStep(step);
}

markBtn.addEventListener("click", () => {
  fetch("/update_progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      class: 7,
      experiment: "parallel_line",
      status: "completed"
    })
  })
    .then(r => r.json())
    .then(_ => {
      stepDesc.textContent = "🎉 Experiment marked as completed!";
      markBtn.disabled = true;
    })
    .catch(() => {
      stepDesc.textContent = "⚠️ Error updating progress. Try again.";
    });
});

// Initialize
drawStep(step);
