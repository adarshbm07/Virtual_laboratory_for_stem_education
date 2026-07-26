const acid = document.getElementById('acid');
const metal = document.getElementById('metal');
const bubbles = document.getElementById('bubbles');
const status2 = document.getElementById('status');

let metalAdded = false, acidAdded = false, running = false;

document.getElementById('addMetalBtn').addEventListener('click', () => {
  metalAdded = true;
  metal.style.opacity = 1;
  status2.textContent = "Zinc added. Now add dilute HCl.";
});

document.getElementById('addAcidBtn').addEventListener('click', () => {
  acidAdded = true;
  acid.style.height = "45%";
  status2.textContent = "Acid added. Start the reaction!";
});

document.getElementById('startBtn').addEventListener('click', () => {
  if (!metalAdded || !acidAdded) {
    status2.textContent = "Add both zinc and acid before starting.";
    return;
  }
  if (running) return;
  running = true;
  status2.textContent = "Reaction occurring… Hydrogen gas evolved (bubbles).";

  bubbles.style.height = "60%";
  bubbles.innerHTML = Array.from({length:25})
    .map(()=>'<div class="b"></div>').join('');

  // Light fizz effect
  let t = setTimeout(() => {
    status2.textContent = "Reaction slows down. Hydrogen collected (conceptual).";
    running = false;
  }, 5000);
});

// mark as completed (experiment #5)
document.getElementById('markBtn').addEventListener('click', () => {
  fetch('/update_progress', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ class: 7, completed: 5 })
  }).then(r=>r.json()).then(_ => alert('✅ Marked as completed!'));
});
