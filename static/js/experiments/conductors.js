// =========================
// Conductors & Insulators
// =========================

const dropZone = document.getElementById("dropZone");
const bulb = document.getElementById("bulb");
const items = document.querySelectorAll(".item");
const observation = document.getElementById("observation-text");
const markBtn = document.getElementById("markConductorsBtn");

// Make bulb and battery sizes proportional
const circuitImages = document.querySelectorAll(".circuit img");
circuitImages.forEach(img => {
  img.style.width = "80px";
  img.style.height = "auto";
});

// Drag Start
items.forEach(item => {
  item.addEventListener("dragstart", e => {
    e.dataTransfer.setData("type", item.getAttribute("data-type"));
    e.dataTransfer.setData("name", item.innerText);
  });
});

// Drag Over
dropZone.addEventListener("dragover", e => {
  e.preventDefault();
  dropZone.classList.add("dragover");
});

// Drag Leave
dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("dragover");
});

// Drop Event
dropZone.addEventListener("drop", e => {
  e.preventDefault();
  dropZone.classList.remove("dragover");

  const type = e.dataTransfer.getData("type");
  const name = e.dataTransfer.getData("name");

  if (type === "conductor") {
    bulb.src = "/static/images/bulb_on.png";
    bulb.style.filter = "drop-shadow(0 0 15px yellow)"; // glow effect
    dropZone.innerText = `${name} is a Conductor ⚡`;
    observation.innerText = `✅ ${name} conducts electricity. The bulb glows!`;
  } else {
    bulb.src = "/static/images/bulb_off.png";
    bulb.style.filter = "none";
    dropZone.innerText = `${name} is an Insulator 🚫`;
    observation.innerText = `❌ ${name} does not conduct electricity; the bulb remains off.`;
  }

  // Enable mark as complete
  markBtn.disabled = false;
});

// Mark Experiment Complete
function markExperimentComplete(experimentId) {
  let completed = JSON.parse(localStorage.getItem("completedExperiments")) || {};
  completed[experimentId] = "completed";
  localStorage.setItem("completedExperiments", JSON.stringify(completed));

  markBtn.disabled = true;
  observation.innerText = "✅ Experiment marked as completed.";

  // Optional: send to backend
  fetch("/update_progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      class: 7,
      subject: "physics",
      experiment: experimentId,
      status: "completed"
    })
  }).catch(err => console.warn("Server update failed:", err));
}

markBtn.addEventListener("click", () => markExperimentComplete("conductors"));
