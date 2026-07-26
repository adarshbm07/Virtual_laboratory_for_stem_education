(() => {
  const flame = document.getElementById('flame');
  const solution = document.getElementById('solution');
  const heatBtn = document.getElementById('heatBtn');
  const addWaterBtn = document.getElementById('addWaterBtn');
  const status = document.getElementById('status');
  const markBtn = document.getElementById('markBtn');

  const STORAGE_KEY = 'completed_heat_cuso4_class8';

  heatBtn.addEventListener('click', () => {
    flame.classList.add('active');
    status.textContent = 'Heating... Crystals are losing water of crystallization.';
    setTimeout(() => {
      solution.classList.remove('blue');
      solution.classList.add('white');
      status.textContent = 'Crystals turned white! Add water to rehydrate.';
      heatBtn.disabled = true;
      addWaterBtn.disabled = false;
    }, 3000); // simulate heating time
  });

  addWaterBtn.addEventListener('click', () => {
    flame.classList.remove('active');
    solution.classList.remove('white');
    solution.classList.add('blue');
    status.textContent = 'Blue color restored after adding water!';
    addWaterBtn.disabled = true;
  });

  function disableMarkButton() {
    markBtn.disabled = true;
    markBtn.textContent = '✅ Completed';
  }

  function markCompleted() {
    if (localStorage.getItem(STORAGE_KEY)) { disableMarkButton(); return; }
    fetch('/progress/8')
      .then(r => r.json())
      .then(data => {
        const completed = (data.completed || 0) + 1;
        return fetch('/update_progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ class: 8, completed })
        });
      })
      .then(() => {
        localStorage.setItem(STORAGE_KEY, '1');
        disableMarkButton();
      });
  }

  if (localStorage.getItem(STORAGE_KEY)) disableMarkButton();
  markBtn.addEventListener('click', markCompleted);
})();
