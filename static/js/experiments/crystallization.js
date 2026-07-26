const flame = document.getElementById('flame');
const solution = document.getElementById('solution');
const crystals = document.getElementById('crystals');
const tempBox = document.getElementById('temp');
const statusBox = document.getElementById('status');

let temp = 25;
let dissolvedSalt = 0;  // arbitrary units
let saturated = false;
let cooled = false;

function updateTempDisplay() { tempBox.textContent = `Temp: ${temp}°C`; }

document.getElementById('addSaltBtn').addEventListener('click', () => {
  if (temp < 45) {
    statusBox.textContent = "Water is not warm enough. Heat a bit to dissolve more salt.";
  } else {
    dissolvedSalt += 10;
    solution.style.height = Math.min(80, 35 + dissolvedSalt/2) + '%';
    statusBox.textContent = "Salt dissolving... solution becoming concentrated.";
    if (dissolvedSalt >= 30) {
      saturated = true;
      statusBox.textContent = "Solution is saturated at this temperature.";
    }
  }
});

document.getElementById('heatBtn').addEventListener('click', () => {
  temp = Math.min(90, temp + 15);
  updateTempDisplay();
  flame.style.opacity = 1;
  flame.style.filter = "blur(0.5px)";
  setTimeout(() => { flame.style.opacity = .4; }, 700);
  statusBox.textContent = "Heating increases solubility — more salt can dissolve.";
});

document.getElementById('coolBtn').addEventListener('click', () => {
  temp = Math.max(20, temp - 20);
  updateTempDisplay();
  statusBox.textContent = "Cooling reduces solubility — excess salt will come out as crystals.";
  cooled = true;
});

document.getElementById('seedBtn').addEventListener('click', () => {
  if (!saturated || !cooled) {
    statusBox.textContent = "Make a saturated solution, then cool it before seeding.";
    return;
  }
  // show crystals
  crystals.style.height = "20%";
  crystals.innerHTML = '<div class="seed"></div>' + 
    Array.from({length:10}).map(() => '<div class="flake"></div>').join('');
  statusBox.textContent = "Crystals start forming around the seed!";
});

// mark as completed (experiment #4)
document.getElementById('markBtn').addEventListener('click', () => {
  fetch('/update_progress', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ class: 7, completed: 4 })
  }).then(r=>r.json()).then(_ => alert('✅ Marked as completed!'));
});
