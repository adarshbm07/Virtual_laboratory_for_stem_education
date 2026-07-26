document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('electrolysisCanvas');
  const ctx = canvas.getContext('2d');
  const startBtn = document.getElementById('startElectrolysisBtn');
  const markBtn = document.getElementById('markElectrolysisBtn');
  const resultP = document.getElementById('result');

  let running = false;
  let bubbles = [];
  let sparks = [];
  let gasVolumes = { H: 0, O: 0 }; 
  let lastBubbleTime = 0;
  let reactionComplete = false;
  let waveOffset = 0;

  // Helper: gradient fill for water
  function waterGradient(y, height) {
    const grad = ctx.createLinearGradient(0, y, 0, y+height);
    grad.addColorStop(0, "rgba(179,229,252,0.9)");
    grad.addColorStop(1, "rgba(2,136,209,0.9)");
    return grad;
  }

  function drawSetup() {
    ctx.clearRect(0,0,canvas.width,canvas.height);

    // glass container
    ctx.fillStyle = "rgba(255,255,255,0.15)";
    ctx.strokeStyle = "#555";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(170, 50, 280, 220, 12);
    ctx.fill();
    ctx.stroke();

    // water fill with ripple
    const waterTop = 160 + Math.sin(Date.now()/500)*2*(running?1:0);
    ctx.fillStyle = waterGradient(waterTop, 110);
    ctx.fillRect(172, waterTop, 276, 108);

    // surface ripple lines
    ctx.strokeStyle = "rgba(255,255,255,0.5)";
    ctx.lineWidth = 1;
    for (let i=0; i<canvas.width; i+=25) {
      ctx.beginPath();
      ctx.arc(i+waveOffset, waterTop+2, 12, 0, Math.PI*2);
      ctx.stroke();
    }
    waveOffset = (waveOffset+1)%25;

    // electrodes
    ctx.fillStyle = "#555";
    ctx.fillRect(215,80,20,150); // cathode
    ctx.fillRect(395,80,20,150); // anode

    // glowing electrode effect when running
    if (running) {
      ctx.shadowBlur = 15;
      ctx.shadowColor = "#00e5ff";
      ctx.fillStyle = "rgba(0,229,255,0.2)";
      ctx.fillRect(215,80,20,150);
      ctx.shadowColor = "#ff7043";
      ctx.fillStyle = "rgba(255,112,67,0.2)";
      ctx.fillRect(395,80,20,150);
      ctx.shadowBlur = 0;
    }

    // gas domes
    ctx.strokeStyle = "#888";
    ctx.beginPath(); ctx.arc(235,60,32, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.arc(405,60,25, Math.PI, 0); ctx.stroke();

    // Gas fill animation
    const leftFill = Math.min(60, (gasVolumes.H/100)*60);
    if (leftFill > 2) {
      ctx.fillStyle = "rgba(79,195,247,0.6)";
      ctx.beginPath();
      ctx.arc(235,60,32, Math.PI, 0);
      ctx.lineTo(267,60-leftFill);
      ctx.lineTo(203,60-leftFill);
      ctx.closePath();
      ctx.fill();
    }
    const rightFill = Math.min(45, (gasVolumes.O/100)*45);
    if (rightFill > 2) {
      ctx.fillStyle = "rgba(255,160,120,0.6)";
      ctx.beginPath();
      ctx.arc(405,60,25, Math.PI, 0);
      ctx.lineTo(430,60-rightFill);
      ctx.lineTo(380,60-rightFill);
      ctx.closePath();
      ctx.fill();
    }

    // battery
    ctx.fillStyle = "#222";
    ctx.fillRect(290,10,70,30);
    ctx.fillStyle = "#fff";
    ctx.font = "13px Segoe UI";
    ctx.fillText("Battery", 305,30);

    ctx.strokeStyle = "#000";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(225,80); ctx.lineTo(225,40); ctx.lineTo(290,40); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(405,80); ctx.lineTo(405,40); ctx.lineTo(360,40); ctx.stroke();
  }

  function drawBubbles() {
    bubbles.forEach((b,i) => {
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI*2);
      ctx.fillStyle = b.type === "H" 
        ? `rgba(79,195,247,${b.alpha})` 
        : `rgba(255,160,120,${b.alpha})`;
      ctx.fill();

      // wobble
      b.y -= b.vy;
      b.x += Math.sin((b.y+Date.now()/100)/15)*0.4;
      b.alpha -= 0.003;

      if (b.y < 75 || b.alpha <= 0) {
        if (b.type === "H") gasVolumes.H += 1.2;
        else gasVolumes.O += 0.6;
        bubbles.splice(i,1);
      }
    });
  }

  function drawSparks() {
    sparks.forEach((s,i) => {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(255,255,0,${s.alpha})`;
      ctx.fill();
      s.alpha -= 0.05;
      s.r += 0.2;
      if (s.alpha <= 0) sparks.splice(i,1);
    });
  }

  function step() {
    drawSetup();
    if (running) {
      const now = Date.now();
      if (now - lastBubbleTime > 250) {
        bubbles.push({ x: 225+(Math.random()*20), y:220, r:3+Math.random()*2, vy:1.2, type:"H", alpha:1 });
        bubbles.push({ x: 405+(Math.random()*20), y:220, r:2+Math.random()*2, vy:1.0, type:"O", alpha:1 });
        if (Math.random()<0.3) sparks.push({ x:225+Math.random()*20, y:220, r:2, alpha:1 });
        if (Math.random()<0.2) sparks.push({ x:405+Math.random()*20, y:220, r:2, alpha:1 });
        lastBubbleTime = now;
      }
      drawBubbles();
      drawSparks();
    }

    // Progress & completion
    if (!reactionComplete && gasVolumes.H >= 70 && gasVolumes.O >= 35) {
      reactionComplete = true;
      markBtn.disabled = false;
      resultP.innerHTML = "✅ Reaction Complete! <br> 2H₂O → 2H₂ ↑ + O₂ ↑";
    } else if (!reactionComplete) {
      if (running) {
        resultP.innerHTML = `⚡ Electrolysis running...<br> H₂: ${Math.round(gasVolumes.H)} | O₂: ${Math.round(gasVolumes.O)}`;
      } else {
        resultP.innerText = "Ready. Click Start Electrolysis to begin.";
      }
    }

    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);

  startBtn.addEventListener('click', () => {
    if (running) return;
    running = true;
    resultP.innerText = "⚡ Electrolysis started... bubbles forming.";
  });

  markBtn.addEventListener('click', () => {
    markBtn.disabled = true;
    running = false;
    resultP.innerText = "💾 Saved: Electrolysis completed.";
    bubbles = [];
    saveProgress('class10_electrolysis');
  });

  function saveProgress(experiment) {
    fetch("/update_progress", {
      method: "POST",
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ class: 10, subject: "chemistry", experiment, status: "completed" })
    }).catch(err => console.error(err));
  }
});
