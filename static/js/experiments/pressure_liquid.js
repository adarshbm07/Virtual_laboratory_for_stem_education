// pressure_liquid.js
(() => {
  const heightRange = document.getElementById('heightRange');
  const water = document.getElementById('water');
  const pressureValue = document.getElementById('pressureValue');
  const pressureOut = document.getElementById('pressureOut');
  const rhoEl = document.getElementById('rho');
  const gValEl = document.getElementById('gVal');
  const markBtn = document.getElementById('markBtn');

  const STORAGE_KEY = 'completed_pressure_liquid_class8';

  // constants
  const rho = 1000; // kg/m^3
  const g = 9.8; // m/s^2
  rhoEl.textContent = rho;
  gValEl.textContent = g;

  // svg mapping: slider 1..200 maps to pixel height roughly 1..180
  function update() {
    const h_cm = Number(heightRange.value); // cm
    // compute pressure at base: P = rho * g * h (h in meters)
    const h_m = h_cm / 100;
    const P = Math.round(rho * g * h_m); // Pascals (~ Pa)
    pressureValue.textContent = `${P} Pa`;
    pressureOut.textContent = P;

    // update svg water rect: original rect at y=200 height=80 -> corresponds to some baseline
    // map h_cm (1..200) to rect height (5..240)
    const minH = 6;
    const maxH = 260;
    const mapped = minH + (h_cm - 1) * (maxH - minH) / (200 - 1);
    const y = 20 + (260 - mapped);
    water.setAttribute('y', y.toFixed(1));
    water.setAttribute('height', mapped.toFixed(1));
  }

  // mark completed
  function disableMarkButton() {
    markBtn.disabled = true;
    markBtn.textContent = '✅ Completed';
  }
  function markCompleted() {
    if (localStorage.getItem(STORAGE_KEY)) {
      disableMarkButton();
      return;
    }
    fetch('/progress/8').then(r => r.json()).then(data => {
      const total = data.total || 24;
      const completed = parseInt(data.completed || 0, 10);
      const newCompleted = Math.min(total, completed + 1);
      return fetch('/update_progress', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({class:8, completed: newCompleted})
      });
    }).then(() => {
      localStorage.setItem(STORAGE_KEY, '1');
      disableMarkButton();
    }).catch(e => {
      console.error(e); alert('Failed to save progress.');
    });
  }

  heightRange.addEventListener('input', update);
  update();

  if (localStorage.getItem(STORAGE_KEY)) disableMarkButton();
  markBtn.addEventListener('click', markCompleted);
})();
