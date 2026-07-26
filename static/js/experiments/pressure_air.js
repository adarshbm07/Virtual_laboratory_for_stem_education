// pressure_air.js
(() => {
  const forceRange = document.getElementById('forceRange');
  const pressureText = document.getElementById('pressureText');
  const pressureVal = document.getElementById('pressureVal');
  const balloon = document.getElementById('balloon');
  const markBtn = document.getElementById('markBtn');

  // parameters (arbitrary units for simulation)
  const basePressure = 1.0;         // ambient
  const chamberArea = 100;          // A (displayed)
  const maxForce = Number(forceRange.max);

  document.getElementById('areaVal').textContent = chamberArea;

  function updateFromForce() {
    const force = Number(forceRange.value);
    // simple model: P = base + k * (F / A)
    const k = 0.045;
    const P = (basePressure + k * (force / chamberArea)).toFixed(2);

    // update gauge text
    pressureText.textContent = `P: ${P}`;
    pressureVal.textContent = P;

    // balloon scale: larger pressure -> smaller balloon
    // map P to scale factor (1 -> 1, 2 -> 0.7, 3 -> 0.5 etc)
    const maxP = (basePressure + k * (maxForce / chamberArea));
    const normalized = Math.min(1, (P - basePressure) / (maxP - basePressure + 0.0001));
    const scale = 1 - normalized * 0.6; // shrink up to 60%
    balloon.setAttribute('rx', 90 * scale);
    balloon.setAttribute('ry', 60 * scale);

    // soft color change with pressure
    const r = Math.round(255 - normalized * 80);
    const g = Math.round(207 - normalized * 80);
    balloon.style.fill = `rgb(${r},${g},${230 - Math.round(normalized * 40)})`;
  }

  // mark-as-completed: safe, idempotent via localStorage for the specific experiment key
  const STORAGE_KEY = 'completed_pressure_air_class8';
  function disableMarkButton() {
    markBtn.disabled = true;
    markBtn.textContent = '✅ Completed';
  }

  function markCompleted() {
    if (localStorage.getItem(STORAGE_KEY)) {
      disableMarkButton();
      return;
    }
    // fetch current progress then increment
    fetch('/progress/8').then(r => r.json()).then(data => {
      const total = data.total || 24;
      const completed = parseInt(data.completed || 0, 10);
      const newCompleted = Math.min(total, completed + 1);
      return fetch('/update_progress', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({class:8, completed: newCompleted})
      });
    }).then(r => r.json()).then(resp => {
      localStorage.setItem(STORAGE_KEY, '1');
      disableMarkButton();
    }).catch(err => {
      console.error('Could not update progress', err);
      alert('Failed to save progress. Try again.');
    });
  }

  // init
  updateFromForce();
  forceRange.addEventListener('input', updateFromForce);

  if (localStorage.getItem(STORAGE_KEY)) disableMarkButton();
  markBtn.addEventListener('click', markCompleted);
})();
