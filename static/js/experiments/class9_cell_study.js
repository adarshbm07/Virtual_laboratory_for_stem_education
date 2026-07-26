const canvas = document.getElementById("cellCanvas");
const ctx = canvas.getContext("2d");

let state = {
  slide: "plant",          // 'plant' | 'animal'
  stain: "none",           // 'none' | 'iodine' | 'methylene'
  zoom: 2.0,               // overall zoom factor from lens buttons (4x/10x/40x feel)
  fineZoom: 1.0,           // extra from slider (1–3)
  focus: 50,               // 0–100 blur amount
  labels: true
};

// ----- UI Handlers -----
function changeSlide() {
  state.slide = document.getElementById("slideType").value;
  updateObservation();
  draw();
}

function changeStain() {
  state.stain = document.getElementById("stain").value;
  updateObservation();
  draw();
}

function toggleLabels() {
  state.labels = document.getElementById("showLabels").checked;
  draw();
}

function updateZoom(val) {
  state.fineZoom = parseFloat(val);
  document.getElementById("zoomVal").textContent = `${state.fineZoom.toFixed(1)}x`;
  draw();
}

function updateFocus(val) {
  state.focus = parseInt(val, 10);
  document.getElementById("focusVal").textContent = `${state.focus}%`;
  draw();
}

function setLens(btn) {
  // toggle active
  document.querySelectorAll(".lens").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  state.zoom = parseFloat(btn.dataset.zoom);
  draw();
}

// ----- Drawing Helpers -----
function applyFocus() {
  // simple focus effect: draw to offscreen and blur proportionally
  const blur = Math.round((100 - state.focus) / 10); // 0–10
  ctx.filter = `blur(${blur}px)`;
}

function clearWithFrame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // circular field of view vignette
  ctx.save();
  ctx.fillStyle = "#00000020";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  const r = Math.min(canvas.width, canvas.height) * 0.46;
  ctx.arc(canvas.width/2, canvas.height/2, r, 0, Math.PI*2);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";
  ctx.restore();
}

function drawPlantCell(scale) {
  const cx = canvas.width/2, cy = canvas.height/2;

  // cell wall (rigid rectangle with rounded corners)
  ctx.fillStyle = "#c7e8c3";
  roundRect(cx-170*scale, cy-110*scale, 340*scale, 220*scale, 18*scale, true, false);

  // cell membrane inside
  ctx.strokeStyle = "#6aa86a";
  ctx.lineWidth = 3*scale;
  roundRect(cx-155*scale, cy-95*scale, 310*scale, 190*scale, 16*scale, false, true);

  // large central vacuole
  ctx.fillStyle = "rgba(173, 216, 230, 0.5)";
  roundRect(cx-120*scale, cy-70*scale, 240*scale, 140*scale, 14*scale, true, false);

  // nucleus
  ctx.fillStyle = stainColor("iodine", "#f7d98a");
  circle(cx+70*scale, cy-20*scale, 35*scale, true);

  // nucleolus
  ctx.fillStyle = stainColor("iodine", "#d2b35b");
  circle(cx+70*scale, cy-20*scale, 12*scale, true);

  // chloroplasts (ellipses)
  ctx.fillStyle = stainColor("chloroplast", "#3dbd59");
  for (let i=0;i<8;i++){
    const ex = cx-90*scale + (i%4)*45*scale;
    const ey = cy-60*scale + Math.floor(i/4)*90*scale;
    ellipse(ex, ey, 20*scale, 10*scale, true);
  }

  if (state.labels) {
    label(cx+70*scale, cy-60*scale, "Nucleus");
    label(cx-10*scale, cy, "Large Vacuole");
    label(cx-120*scale, cy-95*scale, "Cell Wall");
    label(cx-40*scale, cy-70*scale, "Chloroplasts");
  }
}

function drawAnimalCell(scale) {
  const cx = canvas.width/2, cy = canvas.height/2;

  // cell membrane (flexible)
  ctx.fillStyle = "#fde9ef";
  ellipse(cx, cy, 180*scale, 120*scale, true);

  // cytoplasm shading
  ctx.fillStyle = "rgba(255, 192, 203, 0.35)";
  ellipse(cx, cy, 160*scale, 100*scale, true);

  // nucleus
  ctx.fillStyle = stainColor("methylene", "#a8b9ff");
  circle(cx-35*scale, cy-5*scale, 38*scale, true);

  // nucleolus
  ctx.fillStyle = stainColor("methylene", "#7d8df0");
  circle(cx-35*scale, cy-5*scale, 12*scale, true);

  // mitochondria (beans)
  ctx.fillStyle = "#ffb57d";
  for (let i=0;i<6;i++){
    const ex = cx-70*scale + (i%3)*60*scale;
    const ey = cy-50*scale + Math.floor(i/3)*70*scale;
    bean(ex, ey, 36*scale, 18*scale);
  }

  if (state.labels) {
    label(cx-35*scale, cy-40*scale, "Nucleus");
    label(cx+40*scale, cy+30*scale, "Mitochondria");
    label(cx+120*scale, cy-10*scale, "Cell Membrane");
  }
}

function stainColor(kindDefault, normalColor) {
  // simulate staining visibility
  if (state.stain === "iodine" && kindDefault === "iodine") return "#e3b340";
  if (state.stain === "methylene" && kindDefault === "methylene") return "#5a73ff";
  if (kindDefault === "chloroplast") {
    return state.stain === "none" ? "#7ddf8b" : "#4ac66a";
  }
  return normalColor;
}

// primitive shapes
function circle(x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI*2);
  fill ? ctx.fill() : ctx.stroke();
}
function ellipse(x, y, rx, ry, fill) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI*2);
  fill ? ctx.fill() : ctx.stroke();
}
function roundRect(x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.moveTo(x+r, y);
  ctx.arcTo(x+w, y, x+w, y+h, r);
  ctx.arcTo(x+w, y+h, x, y+h, r);
  ctx.arcTo(x, y+h, x, y, r);
  ctx.arcTo(x, y, x+w, y, r);
  if (fill) ctx.fill();
  if (stroke) ctx.stroke();
}
function bean(x, y, w, h) {
  ctx.beginPath();
  ctx.ellipse(x, y, w/2, h/2, 0.4, 0, Math.PI*2);
  ctx.fill();
}
function label(x, y, text) {
  ctx.save();
  ctx.fillStyle = "#0b66a3";
  ctx.font = "14px Arial";
  ctx.fillText(text, x + 8, y - 8);
  ctx.restore();
}

// ----- Render -----
function draw() {
  clearWithFrame();
  ctx.save();
  applyFocus();

  // translate/scale for zoom
  const z = state.zoom * state.fineZoom;
  ctx.translate(canvas.width/2, canvas.height/2);
  ctx.scale(z, z);
  ctx.translate(-canvas.width/2, -canvas.height/2);

  if (state.slide === "plant") {
    drawPlantCell(0.9);
  } else {
    drawAnimalCell(1.0);
  }

  ctx.restore();
}

function updateObservation() {
  if (state.slide === "plant") {
    document.getElementById("obsText").textContent =
      "Plant cell: rigid cell wall, rectangular outline, large central vacuole, and chloroplasts (visible depending on stain).";
  } else {
    document.getElementById("obsText").textContent =
      "Animal cell: no cell wall, flexible round shape, prominent nucleus, mitochondria visible; no chloroplasts.";
  }
}

// init
updateObservation();
draw();
