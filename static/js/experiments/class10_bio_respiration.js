let bubbling = false;
let bubbleInterval;

function drawSetup() {
  const canvas = document.getElementById("respCanvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw glass beaker with lime water
  ctx.fillStyle = "#b3e6ff"; // lime water (light blue)
  ctx.fillRect(200, 200, 200, 150);

  ctx.strokeStyle = "#000";
  ctx.strokeRect(200, 200, 200, 150);

  // Draw straw
  ctx.fillStyle = "#888";
  ctx.fillRect(280, 100, 20, 100);
  ctx.fillRect(280, 200, 20, 50);
}

function startExperiment() {
  if (bubbling) return;
  bubbling = true;

  const canvas = document.getElementById("respCanvas");
  const ctx = canvas.getContext("2d");

  drawSetup();
  let bubbleY = 250;

  bubbleInterval = setInterval(() => {
    drawSetup();

    // Draw random bubbles
    ctx.fillStyle = "#00aaff";
    for (let i = 0; i < 5; i++) {
      let x = 300 + Math.random() * 40 - 20;
      let y = 320 - Math.random() * 100;
      ctx.beginPath();
      ctx.arc(x, y, 5 + Math.random() * 5, 0, 2 * Math.PI);
      ctx.fill();
    }

    // After few seconds, lime water turns milky
    bubbleY -= 5;
    if (bubbleY < 150) {
      ctx.fillStyle = "#f2f2f2"; // milky color
      ctx.fillRect(200, 200, 200, 150);
      ctx.strokeRect(200, 200, 200, 150);
      clearInterval(bubbleInterval);
      bubbling = false;
      document.getElementById("obsText").innerText =
        "The lime water turned milky due to the presence of CO₂ in exhaled air.";
    }
  }, 400);

  document.getElementById("obsText").innerText =
    "Blowing air... bubbles forming in lime water.";
}

function resetExperiment() {
  clearInterval(bubbleInterval);
  bubbling = false;
  drawSetup();
  document.getElementById("obsText").innerText =
    "Click 'Blow Air' to start the experiment...";
}

// Initialize setup
window.onload = drawSetup;
