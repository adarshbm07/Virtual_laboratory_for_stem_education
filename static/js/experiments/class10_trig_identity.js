document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('trigCanvas');
  const ctx = canvas.getContext('2d');
  const slider = document.getElementById('angleSlider');
  const startBtn = document.getElementById('startTrigBtn');
  const markBtn = document.getElementById('markTrigBtn');
  const resultP = document.getElementById('trigResult');

  let running = false;
  let angle = parseInt(slider.value);
  const radius = 150;
  const center = { x: canvas.width/2, y: canvas.height/2 };

  function drawCircle() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    // Circle
    ctx.beginPath();
    ctx.arc(center.x, center.y, radius, 0, 2*Math.PI);
    ctx.strokeStyle = "#0288d1";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Line for angle
    const rad = angle * Math.PI/180;
    const x = center.x + radius*Math.cos(rad);
    const y = center.y - radius*Math.sin(rad);
    ctx.beginPath();
    ctx.moveTo(center.x, center.y);
    ctx.lineTo(x, y);
    ctx.strokeStyle = "#f57c00";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Sine projection
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, center.y);
    ctx.strokeStyle = "#2ecc71";
    ctx.setLineDash([5,5]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Cosine projection
    ctx.beginPath();
    ctx.moveTo(center.x, center.y);
    ctx.lineTo(x, center.y);
    ctx.strokeStyle = "#e91e63";
    ctx.setLineDash([5,5]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Dots
    ctx.fillStyle = "#f57c00";
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, 2*Math.PI);
    ctx.fill();
    ctx.fillStyle = "#0288d1";
    ctx.beginPath();
    ctx.arc(center.x, center.y, 4, 0, 2*Math.PI);
    ctx.fill();
  }

  function updateResult() {
    const rad = angle * Math.PI/180;
    const sin = Math.sin(rad).toFixed(3);
    const cos = Math.cos(rad).toFixed(3);
    const identity = (Math.pow(sin,2)+Math.pow(cos,2)).toFixed(3);
    resultP.innerHTML = `Angle θ: ${angle}° <br> sinθ = ${sin}, cosθ = ${cos} <br> sin²θ + cos²θ = ${identity}`;
    if(identity == 1.000) markBtn.disabled = false;
  }

  slider.addEventListener('input', () => {
    angle = parseInt(slider.value);
    drawCircle();
    updateResult();
  });

  startBtn.addEventListener('click', () => {
    running = true;
    markBtn.disabled = false;
    drawCircle();
    updateResult();
  });

  markBtn.addEventListener('click', () => {
    markBtn.disabled = true;
    resultP.innerText = "✅ Experiment Completed!";
    saveProgress('class10_trig_identity');
  });

  function saveProgress(experiment) {
    fetch("/update_progress", {
      method: "POST",
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ class:10, subject:"math", experiment, status:"completed" })
    }).catch(err => console.error(err));
  }

  drawCircle();
  updateResult();
});
