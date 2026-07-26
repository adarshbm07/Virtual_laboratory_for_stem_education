/**
 * Respiration in Germinating Seeds — Interactive Manometer Demo
 * Flask A: germinating seeds + KOH (absorbs CO2) → pressure drop → water rises
 * Flask B: boiled seeds + KOH → no respiration → no level change
 */

const canvas = document.getElementById('respCanvas');
const ctx = canvas.getContext('2d');

const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const tempSlider = document.getElementById('tempSlider');
const rateSlider = document.getElementById('rateSlider');
const tempVal = document.getElementById('tempVal');
const rateVal = document.getElementById('rateVal');
const obsText = document.getElementById('obsText');

let running = false;
let rafId = null;
let last = 0;

// Layout constants
const layout = {
  baseY: 360,
  manometerTop: 140,
  tubeWidth: 22,
  Ugap: 140,
  A: { x: 230 }, // Flask A center
  B: { x: 740 }  // Flask B center
};

// State: water column heights (relative) in manometers (0..1)
const state = {
  t: 0,
  // h is the extra rise above base for left leg (Flask side). Right leg mirrors.
  hA: 0, // Flask A rise
  hB: 0, // Flask B rise (should remain ~0)
  // parameters affecting rate
  tempC: 25,         // temperature °C
  activity: 2,       // 1=Low,2=Medium,3=High
};

function setLabels() {
  tempVal.textContent = `${state.tempC}°C`;
  rateVal.textContent = state.activity === 1 ? 'Low' : state.activity === 2 ? 'Medium' : 'High';
}

function rateConstant() {
  // Simple model: baseline plus boosts from temperature & activity
  // Higher temperature and activity → faster respiration → faster pressure drop.
  const base = 0.00038;              // base rise per ms
  const tempBoost = (state.tempC - 20) * 0.00001; // +1C adds small boost
  const actBoost = (state.activity - 1) * 0.00018;
  return Math.max(0, base + tempBoost + actBoost);
}

// ---- Drawing helpers ----
function roundRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawFlask(cx, label, seeds = true) {
  const baseW = 160, baseH = 120;
  const neckW = 40, neckH = 70;

  // Body
  ctx.fillStyle = '#f0f3ff';
  roundRect(cx - baseW/2, layout.baseY - baseH, baseW, baseH, 18);
  ctx.fill();
  ctx.strokeStyle = '#9fb4ff'; ctx.lineWidth = 2; ctx.stroke();

  // Neck
  ctx.fillStyle = '#f0f3ff';
  roundRect(cx - neckW/2, layout.baseY - baseH - neckH, neckW, neckH, 10);
  ctx.fill(); ctx.stroke();

  // KOH tube inside
  ctx.fillStyle = '#d6ffe2';
  roundRect(cx - 30, layout.baseY - 60, 60, 30, 8);
  ctx.fill(); ctx.strokeStyle = '#9ed9b4'; ctx.stroke();

  // Seeds bed
  if (seeds) {
    for (let i=0; i<10; i++){
      const sx = cx - 60 + (i%5)*28;
      const sy = layout.baseY - 30 - Math.floor(i/5)*18;
      ctx.fillStyle = '#ffe7a6';
      roundRect(sx, sy, 18, 12, 5);
      ctx.fill(); ctx.strokeStyle = '#e0c37b'; ctx.stroke();
    }
  } else {
    // boiled seeds placeholder (grey)
    for (let i=0; i<10; i++){
      const sx = cx - 60 + (i%5)*28;
      const sy = layout.baseY - 30 - Math.floor(i/5)*18;
      ctx.fillStyle = '#e6e6e6';
      roundRect(sx, sy, 18, 12, 5);
      ctx.fill(); ctx.strokeStyle = '#c9c9c9'; ctx.stroke();
    }
  }

  // Labels
  ctx.fillStyle = '#0b66a3';
  ctx.font = '14px Arial';
  ctx.fillText(label, cx - 40, layout.baseY + 22);
  ctx.fillStyle = '#2f7a57';
  ctx.fillText('KOH (absorbs CO₂)', cx - 70, layout.baseY - 70);
}

function drawManometer(cx, hRise) {
  // U-tube: left leg connects to flask neck
  const w = layout.tubeWidth;
  const gap = layout.Ugap;
  const xLeft = cx + 70;
  const xRight = xLeft + gap;
  const bottom = layout.baseY - 10;
  const top = layout.manometerTop;

  // Glass outline
  ctx.strokeStyle = '#99b7ff';
  ctx.lineWidth = 3;
  // Left leg
  roundRect(xLeft - w/2, top, w, bottom - top, 10); ctx.stroke();
  // Right leg
  roundRect(xRight - w/2, top, w, bottom - top, 10); ctx.stroke();
  // Bottom bridge
  roundRect(xLeft - w/2, bottom - w/2, gap + w, w, w/2); ctx.stroke();

  // Water levels
  const maxRise = bottom - top - 30;
  const risePx = Math.min(maxRise, hRise);
  const leftLevel = bottom - 40 - risePx;     // left rises with pressure drop
  const rightLevel = bottom - 40 + risePx;    // right lowers accordingly

  ctx.fillStyle = '#a3c7ff';
  // Left liquid
  roundRect(xLeft - (w-6)/2, leftLevel, w-6, bottom - leftLevel, 8); ctx.fill();
  // Right liquid
  roundRect(xRight - (w-6)/2, rightLevel, w-6, bottom - rightLevel, 8); ctx.fill();

  // Scale marker
  ctx.fillStyle = '#0b66a3';
  ctx.font = '13px Arial';
  ctx.fillText('Water', xLeft - 18, bottom + 18);
}

function drawCO2Arrows(cx, active) {
  if (!active) return;
  ctx.strokeStyle = '#ff7b54';
  ctx.fillStyle = '#ff7b54';
  ctx.lineWidth = 2;
  const neckY = layout.baseY - 120;
  for (let i = 0; i < 4; i++) {
    const y = neckY + i * 12 + (state.t % 24);
    // Upward wavy arrows in neck
    ctx.beginPath();
    ctx.moveTo(cx - 16, y);
    ctx.lineTo(cx + 16, y - 6);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + 16, y - 6);
    ctx.lineTo(cx + 10, y - 12);
    ctx.lineTo(cx + 4, y - 2);
    ctx.closePath();
    ctx.fill();
  }
}

function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Titles A / B
  ctx.fillStyle = '#0b66a3';
  ctx.font = '16px Arial';
  ctx.fillText('Flask A: Germinating Seeds + KOH', layout.A.x - 120, 40);
  ctx.fillText('Flask B: Boiled Seeds + KOH (Control)', layout.B.x - 140, 40);

  // Draw flasks
  drawFlask(layout.A.x, 'Flask A', true);
  drawFlask(layout.B.x, 'Flask B', false);

  // CO2 arrows (only A)
  drawCO2Arrows(layout.A.x, running);

  // Manometers
  drawManometer(layout.A.x, state.hA);
  drawManometer(layout.B.x, state.hB);
}

// ---- Simulation ----
function step(dt) {
  // Flask A rises according to rate constant; B stays ~0
  const k = rateConstant();
  state.hA += k * dt * 180; // scale factor to look good in px
  // soft cap
  const cap = 160;
  state.hA = Math.min(cap, state.hA);

  // B negligible change (tiny noise)
  state.hB += 0.00002 * dt;
  state.hB = Math.min(6, state.hB);

  state.t += dt * 0.06;
}

function loop(ts) {
  if (!running) return;
  if (!last) last = ts;
  const dt = ts - last;
  last = ts;

  step(dt);
  render();

  // Observation text live update
  const mmA = Math.round(state.hA / 2); // pseudo mm scale
  const mmB = Math.round(state.hB / 2);
  obsText.textContent = `Flask A: water column rose by ~${mmA} arbitrary units due to CO₂ absorption and pressure drop. Flask B: ~${mmB} (no significant change).`;

  rafId = requestAnimationFrame(loop);
}

// ---- Controls ----
startBtn.addEventListener('click', () => {
  if (running) return;
  running = true;
  last = 0;
  rafId = requestAnimationFrame(loop);
});

pauseBtn.addEventListener('click', () => {
  running = false;
  if (rafId) cancelAnimationFrame(rafId);
});

resetBtn.addEventListener('click', () => {
  running = false;
  if (rafId) cancelAnimationFrame(rafId);
  state.hA = 0; state.hB = 0; state.t = 0;
  render();
  obsText.textContent = 'Reset: manometer levels equal. Start to see water rise in Flask A as CO₂ is produced and absorbed by KOH.';
});

tempSlider.addEventListener('input', (e) => {
  state.tempC = parseInt(e.target.value, 10);
  setLabels();
});
rateSlider.addEventListener('input', (e) => {
  state.activity = parseInt(e.target.value, 10);
  setLabels();
});

// Init
setLabels();
render();
