const beaker = document.getElementById("beaker");
const resultText = document.getElementById("result");
const substances = document.querySelectorAll(".substance");
const markBtn = document.getElementById("markCompleteBtn");

// Drag start
substances.forEach(substance => {
  substance.addEventListener("dragstart", e => {
    e.dataTransfer.setData("type", substance.getAttribute("data-type"));
    e.dataTransfer.setData("name", substance.innerText);
  });
});

// Drag over
beaker.addEventListener("dragover", e => {
  e.preventDefault();
  beaker.style.background = "#d0ebff";
});

// Drag leave
beaker.addEventListener("dragleave", () => {
  beaker.style.background = "#f9fcff";
});

// Drop
beaker.addEventListener("drop", e => {
  e.preventDefault();
  beaker.style.background = "#f9fcff";

  const type = e.dataTransfer.getData("type");
  const name = e.dataTransfer.getData("name");

  if (type === "soluble") {
    resultText.innerText = name + " dissolves in water (Soluble ✅)";
    resultText.style.color = "green";
  } else {
    resultText.innerText = name + " does not dissolve in water (Insoluble ❌)";
    resultText.style.color = "red";
  }

  // Enable "Mark as Completed" button after first drop
  markBtn.disabled = false;
});

// ✅ Mark as Completed
markBtn.addEventListener("click", () => {
  fetch("/update_progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      class: 7,
      experiment: "solubility_test",
      status: "completed"
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.status === "success") {
      markBtn.innerText = "✔ Completed";
      markBtn.disabled = true;
      resultText.innerText = "✅ Experiment marked as completed.";
      resultText.style.color = "blue";
    } else {
      alert("Error: Could not save progress.");
    }
  })
  .catch(err => console.error("Error:", err));
});
