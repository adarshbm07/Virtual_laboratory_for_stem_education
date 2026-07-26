const buttons = document.querySelectorAll(".items button");
const resultBox = document.getElementById("result");
const markBtn = document.getElementById("markBtn");
const statusBox = document.getElementById("status");

let interacted = false;

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const type = button.getAttribute("data-type");
    const name = button.innerText;

    if (type === "living") {
      resultBox.innerHTML = `✅ <b>${name}</b> is a <span style="color:green;">Living Thing</span>. It can grow, breathe, and reproduce.`;
    } else {
      resultBox.innerHTML = `❌ <b>${name}</b> is a <span style="color:red;">Non-Living Thing</span>. It does not have life processes.`;
    }

    // Enable completion
    interacted = true;
    markBtn.disabled = false;
    statusBox.textContent = "Good! Now mark as completed when ready.";
  });
});

markBtn.addEventListener("click", () => {
  fetch("/update_progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      class: 7,
      experiment: "living_nonliving",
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
