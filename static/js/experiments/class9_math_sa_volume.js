const shapeSelect = document.getElementById('shapeSelect');
const lInput = document.getElementById('l');
const bInput = document.getElementById('b');
const hInput = document.getElementById('h');
const saVal = document.getElementById('saVal');
const volVal = document.getElementById('volVal');
const formulaText = document.getElementById('formulaText');

const canvas = document.getElementById('saCanvas');
const ctx = canvas.getContext('2d');

function onShapeChange() {
  if (shapeSelect.value === 'cube') {
    // hide b,h and use l as 'a'
    bInput.parentElement.style.display = 'none';
    hInput.parentElement.style.display = 'none';
    lInput.value = lInput.value || 5;
  } else {
    bInput.parentElement.style.display = '';
    hInput.parentElement.style.display = '';
  }
  compute();
}

function compute() {
  const shape = shapeSelect.value;
  let l = parseFloat(lInput.value) || 0;
  let b = parseFloat(bInput.value) || 0;
  let h = parseFloat(hInput.value) || 0;

  if (shape === 'cube') {
    const a = l;
    const SA = 6 * a * a;
    const V = a * a * a;
    saVal.textContent = SA.toFixed(3);
    volVal.textContent = V.toFixed(3);
    formulaText.innerHTML = `Cube: Surface area = 6a², Volume = a³. (a = ${a})`;
    drawCubePreview(a);
  } else {
    const SA = 2 * (l*b + b*h + h*l);
    const V = l * b * h;
    saVal.textContent = SA.toFixed(3);
    volVal.textContent = V.toFixed(3);
    formulaText.innerHTML = `Cuboid: Surface area = 2(lb + bh + hl), Volume = l·b·h. (l=${l}, b=${b}, h=${h})`;
    drawCuboidPreview(l,b,h);
  }
}

// Simple isometric-ish preview (scaled)
function drawCuboidPreview(l,b,h) {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  // scale to fit
  const maxDim = Math.max(l,b,h,1);
  const scale = Math.min(160 / maxDim, 1.6);
  const L = l * scale, B = b * scale, Ht = h * scale;

  // origin
  const ox = 60, oy = 210;

  // isometric offset
  const isoX = 0.6 * B;
  const isoY = -0.4 * B;

  // corners
  const A = { x: ox, y: oy - Ht };
  const B1 = { x: ox + L, y: oy - Ht };
  const C = { x: ox + L + isoX, y: oy - Ht + isoY };
  const D = { x: ox + isoX, y: oy - Ht + isoY };

  const A2 = { x: ox, y: oy };
  const B2 = { x: ox + L, y: oy };
  const C2 = { x: ox + L + isoX, y: oy + isoY};
  const D2 = { x: ox + isoX, y: oy + isoY};

  // draw faces
  ctx.fillStyle = '#eaf6ff';
  ctx.beginPath(); // top
  ctx.moveTo(A.x,A.y); ctx.lineTo(B1.x,B1.y); ctx.lineTo(C.x,C.y); ctx.lineTo(D.x,D.y); ctx.closePath();
  ctx.fill(); ctx.strokeStyle='#9fc3f8'; ctx.stroke();

  ctx.fillStyle = '#fff1d9';
  ctx.beginPath(); // front
  ctx.moveTo(A2.x,A2.y); ctx.lineTo(B2.x,B2.y); ctx.lineTo(B1.x,B1.y); ctx.lineTo(A.x,A.y); ctx.closePath();
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#e6ffe6';
  ctx.beginPath(); // side
  ctx.moveTo(B2.x,B2.y); ctx.lineTo(C2.x,C2.y); ctx.lineTo(C.x,C.y); ctx.lineTo(B1.x,B1.y); ctx.closePath();
  ctx.fill(); ctx.stroke();

  // dims
  ctx.fillStyle = '#0b2b3a'; ctx.font='12px Arial';
  ctx.fillText(`l=${l}`, (A.x+B1.x)/2 - 10, A.y - 8);
  ctx.fillText(`b=${b}`, C.x + 10, (B1.y + C.y)/2);
  ctx.fillText(`h=${h}`, A2.x - 40, (A2.y + A.y)/2);
}

function drawCubePreview(a) {
  // reuse cuboid renderer with l=b=h
  drawCuboidPreview(a,a,a);
}

// init
onShapeChange();
compute();
