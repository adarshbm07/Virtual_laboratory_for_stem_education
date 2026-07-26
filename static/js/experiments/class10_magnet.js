function updateMagnet() {
  const direction = document.getElementById("currentSelect").value;
  const canvas = document.getElementById("magnetCanvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw conductor (vertical wire)
  ctx.fillStyle = "#444";
  ctx.fillRect(290, 50, 20, 300);

  // Current arrow
  ctx.fillStyle = "red";
  ctx.beginPath();
  if (direction === "up") {
    ctx.moveTo(300, 60);
    ctx.lineTo(290, 90);
    ctx.lineTo(310, 90);
  } else {
    ctx.moveTo(300, 340);
    ctx.lineTo(290, 310);
    ctx.lineTo(310, 310);
  }
  ctx.closePath();
  ctx.fill();

  // Draw circular field lines
  ctx.strokeStyle = "#0077cc";
  ctx.lineWidth = 2;

  for (let r = 50; r <= 200; r += 40) {
    ctx.beginPath();
    ctx.arc(300, 200, r, 0, 2 * Math.PI);
    ctx.stroke();

    // Direction arrows on circles
    let angleStep = Math.PI / 2;
    for (let a = 0; a < 2 * Math.PI; a += angleStep) {
      let x = 300 + r * Math.cos(a);
      let y = 200 + r * Math.sin(a);

      ctx.beginPath();
      ctx.moveTo(x, y);
      if (direction === "up") {
        ctx.lineTo(x - 5 * Math.sin(a), y + 5 * Math.cos(a)); // anticlockwise
      } else {
        ctx.lineTo(x + 5 * Math.sin(a), y - 5 * Math.cos(a)); // clockwise
      }
      ctx.stroke();
    }
  }

  // Observation text
  let obsText = document.getElementById("obsText");
  if (direction === "up") {
    obsText.innerText = "With upward current, magnetic field lines are anticlockwise (Right-hand thumb rule).";
  } else {
    obsText.innerText = "With downward current, magnetic field lines are clockwise (Right-hand thumb rule).";
  }

  // Enable completion
  document.getElementById("markBtn").disabled = false;
}

// Initialize on load
window.onload = updateMagnet;

document.getElementById("markBtn").addEventListener("click", () => {
  saveProgress("magnetic_field");
  alert("Experiment marked as completed!");
});

function saveProgress(experiment) {
  fetch("/update_progress", {
    method:"POST",
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({class:10, experiment:experiment, status:"completed"})
  }).then(res=>res.json()).then(data=>console.log(data)).catch(err=>console.error(err));
}
