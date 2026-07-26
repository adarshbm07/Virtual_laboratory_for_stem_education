// Midpoint Theorem interactive demo
const canvas = document.getElementById('midCanvas');
const ctx = canvas.getContext('2d');
const W = canvas.width, H = canvas.height;

const bcLenEl = document.getElementById('bcLen');
const mnLenEl = document.getElementById('mnLen');
const ratioEl = document.getElementById('ratio');
const angleDiffEl = document.getElementById('angleDiff');
const resultEl = document.getElementById('result');
const resetBtn = document.getElementById('resetBtn');
const showHelpers = document.getElementById('showHelpers');

const hitR = 12;
let dragging = false, dragIndex = -1;

let pts = [
  { x: W * 0.25, y: H * 0.25 }, // A (index 0)
  { x: W * 0.75, y: H * 0.28 }, // B (1)
  { x: W * 0.58, y: H * 0.75 }  // C (2)
];

// utility functions
function vec(u, v){ return { x: v.x - u.x, y: v.y - u.y }; }
function len(v){ return Math.hypot(v.x, v.y); }
function dot(u,v){ return u.x*v.x + u.y*v.y; }
function angleBetween(u,v){ // returns degrees between two vectors
  const d = dot(u,v) / (len(u)*len(v) || 1);
  const clamped = Math.min(1, Math.max(-1, d));
  return Math.acos(clamped) * 180 / Math.PI;
}
function midpoint(p,q){ return { x: (p.x+q.x)/2, y: (p.y+q.y)/2 }; }

// draw
function draw() {
  ctx.clearRect(0,0,W,H);

  // triangle
  ctx.fillStyle = '#eaf6ff';
  ctx.strokeStyle = '#0b66a3';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  ctx.lineTo(pts[1].x, pts[1].y);
  ctx.lineTo(pts[2].x, pts[2].y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // draw sides labels
  ctx.fillStyle = '#0b2b3a';
  ctx.font = '14px Arial';

  // compute midpoints M of AB and N of AC
  const M = midpoint(pts[0], pts[1]);
  const N = midpoint(pts[0], pts[2]);

  // draw BC and MN
  ctx.strokeStyle = '#ff7a2d';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(pts[1].x, pts[1].y);
  ctx.lineTo(pts[2].x, pts[2].y);
  ctx.stroke();
  ctx.fillText('BC', (pts[1].x+pts[2].x)/2 + 8, (pts[1].y+pts[2].y)/2);

  ctx.strokeStyle = '#2ecc71';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(M.x, M.y);
  ctx.lineTo(N.x, N.y);
  ctx.stroke();
  ctx.fillText('MN', (M.x+N.x)/2 + 8, (M.y+N.y)/2 - 8);

  // draw points A,B,C
  const labels = ['A','B','C'];
  pts.forEach((p,i)=>{
    ctx.beginPath();
    ctx.fillStyle = '#ffb86b';
    ctx.strokeStyle = '#ff7a2d';
    ctx.lineWidth = 2;
    ctx.arc(p.x, p.y, 9, 0, Math.PI*2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0b2b3a';
    ctx.font = 'bold 14px Arial';
    ctx.fillText(labels[i], p.x + 12, p.y - 10);
  });

  // show midpoints if helpers checked
  if (showHelpers.checked) {
    ctx.beginPath();
    ctx.fillStyle = '#ffd36b';
    ctx.strokeStyle = '#e6a95a';
    ctx.arc(M.x, M.y, 7, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    ctx.fillStyle='#0b2b3a'; ctx.fillText('M', M.x+10, M.y-6);

    ctx.beginPath();
    ctx.fillStyle = '#ffd36b';
    ctx.strokeStyle = '#e6a95a';
    ctx.arc(N.x, N.y, 7, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    ctx.fillStyle='#0b2b3a'; ctx.fillText('N', N.x+10, N.y-6);
  }

  // display numeric values and verification
  computeAndShow(M,N);
}

// compute and verification
function computeAndShow(M,N) {
  const BC = len(vec(pts[1], pts[2]));
  const MN = len(vec(M,N));
  bcLenEl.textContent = BC.toFixed(2);
  mnLenEl.textContent = MN.toFixed(2);
  const ratio = MN / (BC || 1);
  ratioEl.textContent = ratio.toFixed(3);

  // check parallelism: angle between MN vector and BC vector
  const vMN = vec(M,N);
  const vBC = vec(pts[1], pts[2]);
  const ang = angleBetween(vMN, vBC); // 0..180
  // angle difference: pick the acute angle to show closeness to 0
  const angDiff = Math.min(ang, 180 - ang);
  angleDiffEl.textContent = angDiff.toFixed(2);

  // verification: MN ≈ BC/2 within tolerance and angDiff small
  const ratioTol = 0.02; // 2% tolerance
  const angTol = 3.0;    // degrees tolerance
  const ratioOK = Math.abs(ratio - 0.5) <= ratioTol;
  const angOK = angDiff <= angTol;

  if (ratioOK && angOK) {
    resultEl.textContent = 'Verified: MN is parallel to BC and MN ≈ ½·BC (within tolerance).';
    resultEl.style.color = '#0b8e2f';
  } else {
    resultEl.textContent = 'Not exact (move points). The theorem holds for any triangle — adjust points to see numeric closeness.';
    resultEl.style.color = '#b04b3b';
  }
}

// hit test for dragging vertices
function hitTest(mx,my) {
  for (let i=0;i<pts.length;i++){
    const dx = mx - pts[i].x, dy = my - pts[i].y;
    if (dx*dx + dy*dy <= hitR*hitR) return i;
  }
  return -1;
}

// mouse/touch handlers
canvas.addEventListener('mousedown', e=>{
  const rect = canvas.getBoundingClientRect();
  const mx = e.clientX - rect.left, my = e.clientY - rect.top;
  const idx = hitTest(mx,my);
  if (idx >= 0){ dragging=true; dragIndex=idx; }
});
window.addEventListener('mousemove', e=>{
  if (!dragging) return;
  const rect = canvas.getBoundingClientRect();
  const mx = e.clientX - rect.left, my = e.clientY - rect.top;
  pts[dragIndex].x = Math.min(W-20, Math.max(20, mx));
  pts[dragIndex].y = Math.min(H-20, Math.max(20, my));
  draw();
});
window.addEventListener('mouseup', ()=>{ dragging=false; dragIndex=-1; });

canvas.addEventListener('touchstart', e=>{
  const t = e.touches[0];
  const rect = canvas.getBoundingClientRect();
  const mx = t.clientX - rect.left, my = t.clientY - rect.top;
  const idx = hitTest(mx,my);
  if (idx>=0){ dragging=true; dragIndex=idx; e.preventDefault(); }
}, { passive:false });
window.addEventListener('touchmove', e=>{
  if (!dragging) return;
  const t = e.touches[0];
  const rect = canvas.getBoundingClientRect();
  const mx = t.clientX - rect.left, my = t.clientY - rect.top;
  pts[dragIndex].x = Math.min(W-20, Math.max(20, mx));
  pts[dragIndex].y = Math.min(H-20, Math.max(20, my));
  draw();
}, { passive:false });
window.addEventListener('touchend', ()=>{ dragging=false; dragIndex=-1; });

// reset
resetBtn.addEventListener('click', ()=>{
  pts = [
    { x: W * 0.25, y: H * 0.25 },
    { x: W * 0.75, y: H * 0.28 },
    { x: W * 0.58, y: H * 0.75 }
  ];
  draw();
});

showHelpers.addEventListener('change', draw);

// initial draw
draw();
