// Interactive quadrilateral - compute interior angles and sum
const canvas = document.getElementById('quadCanvas');
const ctx = canvas.getContext('2d');

const aDegEl = document.getElementById('aDeg');
const bDegEl = document.getElementById('bDeg');
const cDegEl = document.getElementById('cDeg');
const dDegEl = document.getElementById('dDeg');
const sumDegEl = document.getElementById('sumDeg');
const obsEl = document.getElementById('obs');
const resetBtn = document.getElementById('resetBtn');
const showDiag = document.getElementById('showDiag');

const W = canvas.width, H = canvas.height;

// initial points (clockwise)
let pts = [
  { x: W * 0.25, y: H * 0.25 }, // A
  { x: W * 0.75, y: H * 0.22 }, // B
  { x: W * 0.70, y: H * 0.72 }, // C
  { x: W * 0.28, y: H * 0.70 }  // D
];

let dragIndex = -1;
let dragging = false;
const hitR = 12;

// utility: vector and angle helpers
function vec(a, b) { return { x: b.x - a.x, y: b.y - a.y }; }
function dot(u, v) { return u.x * v.x + u.y * v.y; }
function cross(u, v) { return u.x * v.y - u.y * v.x; }
function len(u) { return Math.hypot(u.x, u.y); }

// compute interior angle at vertex i using adjacent vertices (prev, cur, next)
// angle between vectors (cur->prev) and (cur->next)
function interiorAngle(i) {
  const cur = pts[i];
  const prev = pts[(i + 3) % 4];
  const next = pts[(i + 1) % 4];

  const v1 = vec(cur, prev); // from cur towards prev
  const v2 = vec(cur, next); // from cur towards next

  // angles using atan2 to avoid issues and then compute positive angle
  const ang1 = Math.atan2(v1.y, v1.x);
  const ang2 = Math.atan2(v2.y, v2.x);
  let diff = (ang2 - ang1) * (180 / Math.PI); // degrees

  // normalize into [0,360)
  diff = ((diff % 360) + 360) % 360;
  // interior angle = 180 - exterior if needed; for polygon interior we want the smaller of diff and 360-diff
  if (diff > 180) diff = 360 - diff;
  // now diff is in (0..180], which is the interior angle
  return diff;
}

function draw() {
  ctx.clearRect(0, 0, W, H);

  // draw polygon
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#0b66a3';
  ctx.fillStyle = '#eaf6ff';
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // optional diagonals
  if (showDiag.checked) {
    ctx.strokeStyle = '#a0b8d6';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    ctx.lineTo(pts[2].x, pts[2].y);
    ctx.moveTo(pts[1].x, pts[1].y);
    ctx.lineTo(pts[3].x, pts[3].y);
    ctx.stroke();
  }

  // draw vertices
  pts.forEach((p, i) => {
    ctx.beginPath();
    ctx.fillStyle = '#ffb86b';
    ctx.strokeStyle = '#ff7a2d';
    ctx.lineWidth = 2;
    ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // label points A,B,C,D
    ctx.fillStyle = '#0b2b3a';
    ctx.font = 'bold 14px Arial';
    const lab = ['A','B','C','D'][i];
    ctx.fillText(lab, p.x + 10, p.y - 10);
  });

  // compute and display angles
  const angles = pts.map((_, i) => {
    const val = interiorAngle(i);
    return Math.round(val * 10) / 10; // 1 decimal
  });

  aDegEl.textContent = angles[0].toFixed(1);
  bDegEl.textContent = angles[1].toFixed(1);
  cDegEl.textContent = angles[2].toFixed(1);
  dDegEl.textContent = angles[3].toFixed(1);

  const sum = angles.reduce((s, v) => s + v, 0);
  sumDegEl.textContent = Math.round(sum * 10) / 10;

  // show small angle arcs at each vertex
  for (let i = 0; i < 4; i++) {
    drawAngleArc(i, angles[i]);
  }
}

// draw a small arc showing the interior angle at vertex i
function drawAngleArc(i, angleDeg) {
  const p = pts[i];
  const prev = pts[(i + 3) % 4];
  const next = pts[(i + 1) % 4];

  const v1 = vec(p, prev);
  const v2 = vec(p, next);
  let a1 = Math.atan2(v1.y, v1.x);
  let a2 = Math.atan2(v2.y, v2.x);

  // ensure arc goes the shorter way (interior)
  // convert to [0,2pi)
  a1 = (a1 + 2 * Math.PI) % (2 * Math.PI);
  a2 = (a2 + 2 * Math.PI) % (2 * Math.PI);
  // determine start and end so that arc length corresponds to interior angle
  let start = a1;
  let end = a2;
  let diff = end - start;
  if (diff <= -Math.PI) diff += 2 * Math.PI;
  else if (diff > Math.PI) diff -= 2 * Math.PI;
  // if diff positive, arc from start->end is shortest; if negative swap
  if (diff < 0) {
    // swap
    start = a2;
    end = a1;
    diff = -diff;
  }
  // draw arc with radius
  const r = 28;
  ctx.beginPath();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#0b66a3';
  ctx.arc(p.x, p.y, r, start, start + diff, false);
  ctx.stroke();

  // draw numeric label near bisector
  const bis = start + diff / 2;
  const lx = p.x + (r + 18) * Math.cos(bis);
  const ly = p.y + (r + 18) * Math.sin(bis);
  ctx.fillStyle = '#0b2b3a';
  ctx.font = '13px Arial';
  const label = (Math.round(angleDeg * 10) / 10).toFixed(1) + '°';
  ctx.fillText(label, lx - 12, ly + 4);
}

// hit test for dragging
function hitTest(mx, my) {
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const dx = mx - p.x, dy = my - p.y;
    if (dx * dx + dy * dy <= hitR * hitR) return i;
  }
  return -1;
}

// mouse / touch handlers
canvas.addEventListener('mousedown', e => {
  const rect = canvas.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;
  const idx = hitTest(mx, my);
  if (idx >= 0) {
    dragIndex = idx; dragging = true;
  }
});
window.addEventListener('mousemove', e => {
  if (!dragging) return;
  const rect = canvas.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;
  // clamp to inside canvas margin
  pts[dragIndex].x = Math.min(W - 20, Math.max(20, mx));
  pts[dragIndex].y = Math.min(H - 20, Math.max(20, my));
  draw();
});
window.addEventListener('mouseup', () => { dragging = false; dragIndex = -1; });

// touch support
canvas.addEventListener('touchstart', e => {
  const t = e.touches[0];
  const rect = canvas.getBoundingClientRect();
  const mx = t.clientX - rect.left, my = t.clientY - rect.top;
  const idx = hitTest(mx, my);
  if (idx >= 0) { dragIndex = idx; dragging = true; e.preventDefault(); }
}, { passive:false });
window.addEventListener('touchmove', e => {
  if (!dragging) return;
  const t = e.touches[0];
  const rect = canvas.getBoundingClientRect();
  const mx = t.clientX - rect.left, my = t.clientY - rect.top;
  pts[dragIndex].x = Math.min(W - 20, Math.max(20, mx));
  pts[dragIndex].y = Math.min(H - 20, Math.max(20, my));
  draw();
}, { passive:false });
window.addEventListener('touchend', () => { dragging = false; dragIndex = -1; });

// reset
resetBtn.addEventListener('click', () => {
  pts = [
    { x: W * 0.25, y: H * 0.25 },
    { x: W * 0.75, y: H * 0.22 },
    { x: W * 0.70, y: H * 0.72 },
    { x: W * 0.28, y: H * 0.70 }
  ];
  draw();
});

showDiag.addEventListener('change', draw);

// initial draw
draw();
