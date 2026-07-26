let processRunning = false;

function drawCell(x, y, radius, ctx, color="#69b3a2") {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.fill();
}

function resetExperiment() {
  processRunning = false;
  const canvas = document.getElementById("bioCanvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawCell(300, 200, 60, ctx); // Initial single cell
  document.getElementById("obsText").innerText = "Click a button to view the process...";
}

function startFission() {
  if (processRunning) return;
  processRunning = true;
  const canvas = document.getElementById("bioCanvas");
  const ctx = canvas.getContext("2d");

  let step = 0;
  let interval = setInterval(() => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (step < 5) {
      // elongating cell
      ctx.fillStyle = "#69b3a2";
      ctx.beginPath();
      ctx.ellipse(300, 200, 60 + step*5, 60, 0, 0, 2*Math.PI);
      ctx.fill();
    } else {
      // divide into two
      drawCell(250, 200, 50, ctx);
      drawCell(350, 200, 50, ctx);
    }

    step++;
    if (step > 8) {
      clearInterval(interval);
      processRunning = false;
      document.getElementById("obsText").innerText =
        "Binary Fission: One cell elongated and divided into two daughter cells.";
    }
  }, 400);

  document.getElementById("obsText").innerText = "Binary fission in progress...";
}

function startBudding() {
  if (processRunning) return;
  processRunning = true;
  const canvas = document.getElementById("bioCanvas");
  const ctx = canvas.getContext("2d");

  let budSize = 0;
  let interval = setInterval(() => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawCell(300, 200, 60, ctx); // parent cell
    if (budSize > 0) {
      drawCell(360, 180, budSize, ctx, "#ffafcc");
    }
    budSize += 5;

    if (budSize >= 30) {
      clearInterval(interval);
      processRunning = false;
      document.getElementById("obsText").innerText =
        "Budding in Yeast: A small bud grew from the parent cell, showing asexual reproduction.";
    }
  }, 400);

  document.getElementById("obsText").innerText = "Budding in progress...";
}

window.onload = resetExperiment;
