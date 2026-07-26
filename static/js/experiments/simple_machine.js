// simple_machine.js
(() => {
  const effortRange = document.getElementById('effortRange');
  const effArm = document.getElementById('effArm');
  const loadArm = document.getElementById('loadArm');
  const computedLoad = document.getElementById('computedLoad');
  const maEl = document.getElementById('ma');

  const effortEl = document.getElementById('effort');
  const effortG = document.getElementById('effortG');
  const loadG = document.getElementById('loadG');
  const plank = document.getElementById('plank');

  const markBtn = document.getElementById('markBtn');
  const STORAGE_KEY = 'completed_simple_machine_class8';

  // Map arm length (cm) to pixel positions on svg (approx)
  function update() {
    const E = Number(effortRange.value);
    const ea = Number(effArm.value); // cm
    const la = Number(loadArm.value); // cm

    // compute achievable load: L = E * (ea / la)
    const load = (E * (ea / la));
    const MA = (load / E).toFixed(2);

    computedLoad.textContent = load.toFixed(2);
    maEl.textContent = MA;

    // move effort and load markers visually: map arm cm -> x coordinate
    // fulcrum center px approx 360 (from svg)
    const fulcrumX = 360;
    const leftLimit = 200;  // px mapping start
    const rightLimit = 520; // px mapping end
    // map 5..180 cm -> leftLimit..fulcrum-20 (for effort) and fulcrum+20..rightLimit (for load)
    const map = (val, inMin, inMax, outMin, outMax) => outMin + (val - inMin) * (outMax - outMin) / (inMax - inMin);

    const effX = map(ea, 5, 180, leftLimit, fulcrumX - 40);
    const loadX = map(la, 5, 180, fulcrumX + 20, rightLimit);

    // set positions
    effortEl.setAttribute('cx', effX);
    document.getElementById('effortLabel').setAttribute('x', effX);

    loadG.setAttribute('transform', `translate(${loadX - 488}, 0)`); // label initially at x ~488 for static
    // rotate plank slightly to visualize imbalance: compute torque difference
    const torqueEff = E * ea;
    const torqueLoad = load * la;
    const angle = Math.max(-10, Math.min(10, (torqueLoad - torqueEff) / (torqueEff + torqueLoad + 1) * 20));
    plank.style.transform = `rotate(${angle}deg)`;
  }

  effortRange.addEventListener('input', update);
  effArm.addEventListener('input', update);
  loadArm.addEventListener('input', update);
  update();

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

  if (localStorage.getItem(STORAGE_KEY)) disableMarkButton();
  markBtn.addEventListener('click', markCompleted);

})();
