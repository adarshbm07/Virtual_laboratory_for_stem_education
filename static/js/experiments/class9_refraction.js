// Refraction simulation for rectangular slab
const canvas = document.getElementById('refractCanvas');
const ctx = canvas.getContext('2d');

const W = canvas.width, H = canvas.height;
const slab = {x: 260, y: 80, w: 240, h: 260}; // rectangular slab
let n1 = 1.0; // air
let n2 = parseFloat(document.getElementById('nSlider').value); // slab index

// Incident ray control
let incident = {x: 120, y: 220}; // draggable start point
let hitX = slab.x; // initial incidence at left face mid
let dragging = false;

function updateN(val){
  n2 = parseFloat(val);
  document.getElementById('nVal').innerText = n2.toFixed(2);
  drawAll();
}

function resetRay(){
  incident.x = 120; incident.y = 220;
  drawAll();
}

// Utility: angle between vector (from p1 to p2) and normal at face (vertical normal is along +x)
function angleBetweenPoints(px, py, qx, qy){
  // angle of vector pq relative to +x axis (degrees)
  return Math.atan2(qy - py, qx - px) * 180 / Math.PI;
}

function toRadians(deg){ return deg * Math.PI/180; }
function toDegrees(rad){ return rad * 180/Math.PI; }

function drawSlab(){
  ctx.fillStyle = '#e3f2fd';
  ctx.fillRect(slab.x, slab.y, slab.w, slab.h);
  ctx.strokeStyle = '#0288d1';
  ctx.lineWidth = 2;
  ctx.strokeRect(slab.x, slab.y, slab.w, slab.h);
  ctx.fillStyle = '#033e8c';
  ctx.font = '14px Arial';
  ctx.fillText('Glass slab', slab.x + slab.w/2 - 28, slab.y - 8);
}

function drawAll(){
  ctx.clearRect(0,0,W,H);
  drawSlab();

  // compute intersection with left face at x = slab.x
  // ray from incident point to a point on left face - we choose hit point at slab.x, y such that line passes through (hitX, hitY)
  // We'll compute hitY as the intersection between line from incident-> (slab.x+small, incident.y) when dragged.
  // Simpler: define incidence point at left face with same y as where a line from incident to right would intersect slab.x
  // Compute intersection of line between incident and point (slab.x+1, incident.y) with vertical x=slab.x -> that's trivial: hitY = incident.y
  // So we will use hit at (slab.x, incident.y) constrained within slab height.
  let hitY = incident.y;
  if (hitY < slab.y + 5) hitY = slab.y + 5;
  if (hitY > slab.y + slab.h - 5) hitY = slab.y + slab.h - 5;

  // draw incident ray to left face
  ctx.beginPath();
  ctx.moveTo(incident.x, incident.y);
  ctx.lineTo(slab.x, hitY);
  ctx.strokeStyle = 'red';
  ctx.lineWidth = 2;
  ctx.stroke();

  // normal at point (vertical line)
  ctx.beginPath();
  ctx.setLineDash([5,5]);
  ctx.moveTo(slab.x, slab.y - 30);
  ctx.lineTo(slab.x, slab.y + slab.h + 30);
  ctx.strokeStyle = 'gray';
  ctx.stroke();
  ctx.setLineDash([]);

  // calculate angle of incidence i with respect to normal
  // vector of incident ray (from hit point back to source)
  const vix = incident.x - slab.x; // since hit at slab.x
  const viy = incident.y - hitY; // should be 0, but keep general
  // angle of ray relative to normal (normal along +x), so compute angle between ray and +x direction
  // angle with respect to normal: i = arctan2(|viy|, |vix|)
  const i_rad = Math.atan2(Math.abs(viy), Math.abs(vix)); // radians, >=0
  const i_deg = toDegrees(i_rad);

  // Snell's law: n1 sin i = n2 sin r
  let r_rad = null;
  let tir = false;
  const sin_r = (n1 / n2) * Math.sin(i_rad);
  if (Math.abs(sin_r) > 1) {
    tir = true;
  } else {
    r_rad = Math.asin(sin_r);
  }

  // draw refracted ray inside slab
  if (!tir) {
    // direction inside slab: from hit point, angle r with normal toward +x (inside slab)
    // compute inside ray vector: dx = cos(r), dy = sin(r) (sign depends on side of incidence)
    // preserve sign of vertical component: if incident came from above hitY < incident.y -> downward? use sign
    const signY = (incident.y <= hitY) ? -1 : 1;
    const dx_in = Math.cos(r_rad);
    const dy_in = signY * Math.sin(r_rad);

    // find intersection with right face x = slab.x + slab.w
    const inside_length = (slab.w);
    const exitX = slab.x + slab.w;
    // param t to reach exitX: slab.x + dx_in * t = exitX  => t = slab.w / dx_in
    const t_exit = inside_length / dx_in;
    const exitY = hitY + dy_in * t_exit;

    // constrain exitY (though for reasonable angles it will be within slab)
    // draw inside ray
    ctx.beginPath();
    ctx.moveTo(slab.x, hitY);
    ctx.lineTo(exitX, exitY);
    ctx.strokeStyle = 'green';
    ctx.lineWidth = 2;
    ctx.stroke();

    // draw emergent ray outside slab: when ray exits into air, it refracts back: n2 sin r = n1 sin e => e = i (for parallel faces ideally)
    // For rectangular slab, emergent ray is parallel to incident but displaced. We'll draw emergent ray from exit point making same angle as incidence (i) w.r.t normal on right face.
    const e_rad = i_rad; // ideally equal
    const signY_exit = signY;
    // emergent direction dx = cos(e), dy = signY_exit * Math.sin(e)
    const dx_out = Math.cos(e_rad);
    const dy_out = signY_exit * Math.sin(e_rad);
    // draw line from exit point to canvas edge
    const outX = Math.min(W - 10, exitX + dx_out * 400);
    const outY = exitY + dy_out * 400;
    ctx.beginPath();
    ctx.moveTo(exitX, exitY);
    ctx.lineTo(outX, outY);
    ctx.strokeStyle = 'blue';
    ctx.lineWidth = 2;
    ctx.stroke();

    // draw small circles at hit and exit points
    ctx.fillStyle = '#000';
    ctx.beginPath(); ctx.arc(slab.x, hitY, 4,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(exitX, exitY, 4,0,Math.PI*2); ctx.fill();

    document.getElementById('anglesText').innerText =
      `i (incidence) ≈ ${i_deg.toFixed(1)}°, r (inside) ≈ ${toDegrees(r_rad).toFixed(1)}°, emergent angle ≈ ${i_deg.toFixed(1)}°. n₁=${n1.toFixed(2)}, n₂=${n2.toFixed(2)}`;
  } else {
    // Total internal reflection case (this occurs only if n2 < n1 for exit; but here light enters slab from air -> n2>n1 usually, so TIR inside is unlikely)
    ctx.beginPath();
    ctx.moveTo(slab.x, hitY);
    // reflect inside: angle = i_rad relative to normal but inside side, draw a reflected line inside
    const signY = (incident.y <= hitY) ? -1 : 1;
    const dx_ref = Math.cos(i_rad);
    const dy_ref = signY * Math.sin(i_rad);
    const reflectEndX = slab.x + dx_ref * 300;
    const reflectEndY = hitY + dy_ref * 300;
    ctx.strokeStyle = 'orange';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(slab.x, hitY); ctx.lineTo(reflectEndX, reflectEndY); ctx.stroke();

    document.getElementById('anglesText').innerText =
      `Total internal reflection (no refraction). i ≈ ${i_deg.toFixed(1)}°. n₁=${n1.toFixed(2)}, n₂=${n2.toFixed(2)}`;
  }
}

// handle dragging
canvas.addEventListener('mousedown', function(e){
  const rect = canvas.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;
  // if mouse near incident point, start dragging
  if (Math.hypot(mx - incident.x, my - incident.y) < 15) {
    dragging = true;
  }
});

canvas.addEventListener('mousemove', function(e){
  if (!dragging) return;
  const rect = canvas.getBoundingClientRect();
  incident.x = e.clientX - rect.left;
  incident.y = e.clientY - rect.top;
  // clamp so incident is on left side of slab region to make sense
  if (incident.x > slab.x - 10) incident.x = slab.x - 10;
  if (incident.x < 10) incident.x = 10;
  if (incident.y < 20) incident.y = 20;
  if (incident.y > H - 20) incident.y = H - 20;
  drawAll();
});

canvas.addEventListener('mouseup', function(){ dragging = false; });
canvas.addEventListener('mouseleave', function(){ dragging = false; });

// initialize
document.addEventListener('DOMContentLoaded', function(){
  updateN(document.getElementById('nSlider').value);
  drawAll();
});
