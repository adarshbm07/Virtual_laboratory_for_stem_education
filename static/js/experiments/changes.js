const buttons = document.querySelectorAll(".change-item");
const resultBox = document.getElementById("result");
const markBtn = document.getElementById("markCompleteBtn");

let answered = false;

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const type = button.getAttribute("data-type");
    const name = button.innerText;

    if (type === "physical") {
      resultBox.innerHTML = `✅ <b>${name}</b> is a <span style="color:green;">Physical Change</span>. No new substance is formed.`;
    } else {
      resultBox.innerHTML = `🔥 <b>${name}</b> is a <span style="color:red;">Chemical Change</span>. A new substance is formed with different properties.`;
    }

    // Enable completion button after any interaction
    answered = true;
    markBtn.disabled = false;
  });
});

// ✅ Mark as Completed
markBtn.addEventListener("click", () => {
  if (!answered) return;

  fetch("/update_progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      class: 7,
      experiment: "physical_chemical_changes",
      status: "completed"
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.status === "success") {
      markBtn.innerText = "✔ Completed";
      markBtn.disabled = true;
      resultBox.innerHTML = "✅ Experiment marked as completed.";
      resultBox.style.color = "blue";
    } else {
      alert("Error: Could not save progress.");
    }
  })
  .catch(err => console.error("Error:", err));
});
