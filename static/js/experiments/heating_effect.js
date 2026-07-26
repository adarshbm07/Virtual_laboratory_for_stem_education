document.addEventListener("DOMContentLoaded", () => {
  /* ================================
     Heating Effect of Current (Class 7)
     ================================ */

  // Elements
  const canvas = document.getElementById("circuitCanvas");
  const ctx = canvas && canvas.getContext ? canvas.getContext("2d") : null;
  const observation = document.getElementById("observation-text");
  const switchBtn = document.getElementById("switch-btn");
  const markBtn = document.getElementById("markHeatingBtn");

  if (!canvas || !ctx || !observation || !switchBtn || !markBtn) {
    console.error("heating_effect.js: required DOM elements not found (check IDs).");
    return;
  }

  // State
  let circuitOn = false;
  let animId = null;
  let glowPhase = 0;

  /* --------------------
     Draw Circuit
     -------------------- */
  function drawCircuit(glowIntensity = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Battery
    ctx.fillStyle = "#555";
    ctx.fillRect(30, 120, 30, 60);
    ctx.fillStyle = "#0288d1";
    ctx.fillRect(60, 120, 20, 60);

    // Wires
    ctx.strokeStyle = glowIntensity > 0 ? "#ff9800" : "#000";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(80, 150);
    ctx.lineTo(360, 150); 
    ctx.moveTo(60, 180);
    ctx.lineTo(220, 200); 
    ctx.stroke();

    // Switch
    ctx.beginPath();
    if (circuitOn) {
      ctx.moveTo(220, 200);
      ctx.lineTo(280, 200); 
    } else {
      ctx.moveTo(220, 200);
      ctx.lineTo(280, 190); 
    }
    ctx.strokeStyle = glowIntensity > 0 ? "#ff9800" : "#000";
    ctx.lineWidth = 4;
    ctx.stroke();

    // Bottom-right wire
    ctx.beginPath();
    ctx.moveTo(280, 200);
    ctx.lineTo(400, 190);
    ctx.stroke();

    // Bulb outline
    ctx.beginPath();
    ctx.arc(400, 150, 40, 0, 2 * Math.PI);
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Filament
    const filamentColor = glowIntensity > 0
      ? `rgba(255,${Math.floor(120 + 120 * glowIntensity)},0,1)`
      : "#444";
    ctx.beginPath();
    ctx.moveTo(380, 150);
    ctx.lineTo(420, 150);
    ctx.strokeStyle = filamentColor;
    ctx.lineWidth = 4;
    ctx.stroke();

    // Glow effect
    if (glowIntensity > 0) {
      const maxRadius = 60;
      const radius = 20 + maxRadius * glowIntensity;
      const grd = ctx.createRadialGradient(400, 150, 10, 400, 150, radius);
      grd.addColorStop(0, `rgba(255,200,0,${0.85 * glowIntensity})`);
      grd.addColorStop(1, "rgba(255,200,0,0)");
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(400, 150, radius, 0, 2 * Math.PI);
      ctx.fill();
    }
  }

  /* --------------------
     Glow Animation
     -------------------- */
  function startGlowAnimation() {
    if (animId) return;
    function loop() {
      glowPhase += 0.08;
      const glowValue = (Math.sin(glowPhase) + 1) / 2;
      drawCircuit(glowValue * 0.9);
      animId = requestAnimationFrame(loop);
    }
    animId = requestAnimationFrame(loop);
  }

  function stopGlowAnimation() {
    if (animId) {
      cancelAnimationFrame(animId);
      animId = null;
    }
    drawCircuit(0);
  }

  /* --------------------
     Toggle Circuit
     -------------------- */
  function toggleCircuit() {
    circuitOn = !circuitOn;

    if (circuitOn) {
      switchBtn.innerText = "🔘 Switch OFF";
      observation.innerText = "💡 The bulb is glowing — filament heated due to current (Heating Effect of Current).";
      markBtn.disabled = false;
      startGlowAnimation();
    } else {
      switchBtn.innerText = "🔘 Switch ON";
      observation.innerText = "❌ The bulb is OFF. No current flows in the circuit.";
      markBtn.disabled = true;
      stopGlowAnimation();
    }
  }

  /* --------------------
     Mark as Complete
     -------------------- */
  function markExperimentComplete(experimentId) {
    // Local save
    const completed = JSON.parse(localStorage.getItem("completedExperiments") || "{}");
    completed[experimentId] = { completedAt: new Date().toISOString() };
    localStorage.setItem("completedExperiments", JSON.stringify(completed));

    // UI
    markBtn.disabled = true;
    observation.innerText = "✅ Experiment marked as completed.";

    // Server update
    fetch("/update_progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        class: 7, // ✅ Changed from 10 to 7
        experiment: experimentId,
        status: "completed"
      })
    })
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          console.log("Progress updated on server:", data.class_progress);
        } else {
          console.warn("Server returned error:", data);
        }
      })
      .catch(err => {
        console.error("Failed to update server progress:", err);
      });
  }

  // Expose globally
  window.markExperimentComplete = markExperimentComplete;

  /* --------------------
     Event Bindings
     -------------------- */
  switchBtn.addEventListener("click", toggleCircuit);

  markBtn.addEventListener("click", () => {
    markExperimentComplete("heating_effect");
  });

  // Initial state
  stopGlowAnimation();
  drawCircuit(0);
});
