let canvas = document.getElementById("circleCanvas");
let ctx = canvas.getContext("2d");

let radius = 120;
let centerX = 200, centerY = 200;

function drawCircleSectors(n) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw circle sectors
  for (let i = 0; i < n; i++) {
    let start = (i * 2 * Math.PI) / n;
    let end = ((i + 1) * 2 * Math.PI) / n;

    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, start, end);
    ctx.closePath();

    ctx.fillStyle = i % 2 === 0 ? "#f06292" : "#ba68c8";
    ctx.fill();
    ctx.stroke();
  }

  // Rearranged sectors as parallelogram (right side)
  let angleStep = (2 * Math.PI) / n;
  for (let i = 0; i < n; i++) {
    let x = 400 + (i % 2) * (radius);
    let y = 200 + (i - n / 2) * (radius * Math.PI / n);

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + radius, y);
    ctx.lineTo(x + radius, y + (radius * Math.PI / n));
    ctx.lineTo(x, y + (radius * Math.PI / n));
    ctx.closePath();

    ctx.fillStyle = i % 2 === 0 ? "#f06292" : "#ba68c8";
    ctx.fill();
    ctx.stroke();
  }

  // Update calculation text
  let area = Math.PI * radius * radius;
  document.getElementById("calcText").innerText =
    `Area of circle = πr² = ${Math.PI.toFixed(2)} × ${radius}² = ${area.toFixed(2)}`;
}

// Slider control
let slider = document.getElementById("sectorSlider");
let countDisplay = document.getElementById("sectorCount");

slider.oninput = function () {
  countDisplay.innerText = this.value;
  drawCircleSectors(parseInt(this.value));
};

// Initial draw
drawCircleSectors(parseInt(slider.value));
