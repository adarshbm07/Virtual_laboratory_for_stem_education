const strip = document.getElementById('strip');
const flash = document.getElementById('flash');
const ash = document.getElementById('ash');
const status3 = document.getElementById('status');

let cleaned = false, burned = false;

document.getElementById('cleanBtn').addEventListener('click', () => {
  cleaned = true;
  strip.style.background = '#e7eef7';
  status3.textContent = "Ribbon cleaned. Ready to ignite.";
});

document.getElementById('igniteBtn').addEventListener('click', () => {
  if (!cleaned) { status3.textContent = "Clean the ribbon first for proper burning."; return; }
  if (burned) return;
  burned = true;

  // Flash + fade + ash
  flash.style.opacity = 1;
  status3.textContent = "Burning… bright white flame observed!";
  setTimeout(() => {
    flash.style.opacity = 0;
    strip.style.opacity = 0;
    ash.style.opacity = 1;
    status3.textContent = "White ash (MgO) formed after burning.";
  }, 2000);
});

// mark as completed (experiment #6)
document.getElementById('markBtn').addEventListener('click', () => {
  fetch('/update_progress', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ class: 7, completed: 6 })
  }).then(r=>r.json()).then(_ => alert('✅ Marked as completed!'));
});
