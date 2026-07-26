(() => {
  const sol = document.getElementById('solution');
  const crystals = document.getElementById('crystals');
  const status = document.getElementById('status');
  const heatBtn = document.getElementById('heatBtn');
  const coolBtn = document.getElementById('coolBtn');
  const markBtn = document.getElementById('markBtn');

  const STORAGE_KEY = 'completed_water_crystals_class8';

  heatBtn.addEventListener('click', () => {
    sol.style.transform = 'scale(1.2)';
    status.textContent = 'Solution saturated with copper sulphate. Now cool it.';
    heatBtn.disabled = true;
    coolBtn.disabled = false;
  });

  coolBtn.addEventListener('click', () => {
    sol.style.transform = 'scale(1)';
    crystals.innerHTML = '💎💎💎💎💎';
    status.textContent = 'Crystals formed at the bottom!';
  });

  function disableMarkButton() { markBtn.disabled = true; markBtn.textContent = '✅ Completed'; }
  function markCompleted() {
    if (localStorage.getItem(STORAGE_KEY)) { disableMarkButton(); return; }
    fetch('/progress/8').then(r => r.json()).then(data => {
      const completed = (data.completed || 0) + 1;
      return fetch('/update_progress', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ class: 8, completed })
      });
    }).then(() => { localStorage.setItem(STORAGE_KEY,'1'); disableMarkButton(); });
  }

  if (localStorage.getItem(STORAGE_KEY)) disableMarkButton();
  markBtn.addEventListener('click', markCompleted);
})();
