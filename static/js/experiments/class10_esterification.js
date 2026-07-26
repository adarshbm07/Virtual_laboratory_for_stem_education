// static/js/experiments/class10_esterification.js
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('esterificationCanvas');
  const ctx = canvas.getContext('2d');
  const startBtn = document.getElementById('startEsterificationBtn');
  const markBtn = document.getElementById('markEsterificationBtn');
  const resultP = document.getElementById('result');

  let running = false;
  let startTime = 0;
  let flameParticles = [];
  let aromaParticles = [];
  let liquidTemp = 20;
  let particleInterval;

  function drawSetup() {
    ctx.clearRect(0,0,canvas.width,canvas.height);

    // Background (lab bench)
    ctx.fillStyle = "#f5f5f5";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    // Flask (round bottom)
    ctx.beginPath();
    ctx.ellipse(300, 220, 100, 120, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "#555";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Flask neck
    ctx.beginPath();
    ctx.rect(270, 80, 60, 60);
    ctx.stroke();

    // Mixture inside flask
    let liquidHeight = 80 + Math.min(40, (liquidTemp - 20) * 0.6);
    let liquidTop = 300 - liquidHeight;

    // color transition: bluish → orange → light green
    const r = Math.min(200, 100 + (liquidTemp - 20) * 3);
    const g = Math.max(100, 180 - (liquidTemp - 20) * 2);
    const b = Math.max(80, 250 - (liquidTemp - 20) * 5);

    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.beginPath();
    ctx.ellipse(300, 220 + (120 - liquidHeight/2), 95, liquidHeight/2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Gloss effect on flask
    let grad = ctx.createLinearGradient(220, 150, 380, 300);
    grad.addColorStop(0, "rgba(255,255,255,0.4)");
    grad.addColorStop(1, "rgba(255,255,255,0.05)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(300, 220, 100, 120, 0, 0, Math.PI * 2);
    ctx.fill();

    // Stand
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(200, 340); ctx.lineTo(400, 340);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(300, 340); ctx.lineTo(300, 370);
    ctx.stroke();
  }

  function drawFlame() {
    flameParticles.forEach(p => {
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, p.size*0.6, p.size, 0, 0, Math.PI*2);
      ctx.fillStyle = `rgba(255,${150 + Math.floor(Math.random()*80)},0,${0.6 - p.size/40})`;
      ctx.fill();
      p.y -= p.vy;
      p.size *= 0.96;
      p.life--;
    });
    flameParticles = flameParticles.filter(p => p.life > 0 && p.size > 1);
  }

  function drawAroma() {
    aromaParticles.forEach((p,i) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(200,120,255,${p.a})`;
      ctx.fill();
      p.y -= p.vy;
      p.x += Math.sin((Date.now()/400 + i)) * 0.3;
      p.a -= 0.002;
    });
    aromaParticles = aromaParticles.filter(p => p.a > 0);
  }

  function step() {
    drawSetup();

    if (running) {
      // add flame
      if (Math.random() < 0.4) {
        flameParticles.push({
          x: 300 + (Math.random()-0.5)*20,
          y: 360 + Math.random()*10,
          size: 8 + Math.random()*10,
          vy: 0.5 + Math.random()*1,
          life: 30 + Math.floor(Math.random()*30)
        });
      }
      drawFlame();

      // heat liquid
      if (liquidTemp < 95) liquidTemp += 0.05;

      // release aroma after warming
      if (liquidTemp > 40 && Math.random() < 0.1) {
        aromaParticles.push({
          x: 300 + (Math.random()-0.5)*60,
          y: 180,
          r: 6 + Math.random()*5,
          vy: 0.4 + Math.random()*0.5,
          a: 0.4 + Math.random()*0.4
        });
      }
      drawAroma();

      // progress messages
      const elapsed = (Date.now() - startTime)/1000;
      if (elapsed < 4) {
        resultP.innerText = "🔥 Heating the mixture...";
      } else if (elapsed < 8) {
        resultP.innerText = "⚗️ Reaction occurring — fruity ester aroma forming...";
      } else {
        resultP.innerText = "✅ Ester formed (CH3COOH + C2H5OH → CH3COOC2H5 + H2O)";
        markBtn.disabled = false;
      }
    } else {
      drawAroma(); // idle subtle particles
    }

    requestAnimationFrame(step);
  }

  requestAnimationFrame(step);

  // Start
  startBtn.addEventListener('click', () => {
    if (running) return;
    running = true;
    startTime = Date.now();
    resultP.innerText = "Heating started...";
  });

  // Mark Completed
  markBtn.addEventListener('click', () => {
    markBtn.disabled = true;
    running = false;
    resultP.innerText = "Saved: Esterification completed.";
    liquidTemp = 20;
    flameParticles = [];
    aromaParticles = [];
    saveProgress("class10_esterification");
  });

  function saveProgress(experiment) {
    fetch("/update_progress", {
      method: "POST",
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ class: 10, subject: "chemistry", experiment: experiment, status: "completed" })
    }).then(r => {
      if (!r.ok) console.error("Failed to update progress");
    }).catch(err => console.error(err));
  }
});
