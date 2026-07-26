const canvas = document.getElementById('angleCanvas');
const ctx = canvas.getContext('2d');
const markBtn = document.getElementById('markBtn');
let step = 0;

function drawAngle(degrees, color) {
    const centerX = 250, centerY = 300;
    const radius = 100;

    // Draw baseline
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(centerX + radius, centerY);
    ctx.stroke();

    // Draw angle line
    const rad = degrees * Math.PI / 180;
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(centerX + radius * Math.cos(rad), centerY - radius * Math.sin(rad));
    ctx.stroke();

    step++;
    markBtn.disabled = false;
}

document.getElementById('draw30').addEventListener('click', () => drawAngle(30, "#f77f00"));
document.getElementById('draw45').addEventListener('click', () => drawAngle(45, "#fcbf49"));
document.getElementById('draw60').addEventListener('click', () => drawAngle(60, "#e07a5f"));
document.getElementById('draw90').addEventListener('click', () => drawAngle(90, "#3d405b"));

markBtn.addEventListener('click', () => {
    markBtn.disabled = true;
    saveProgress();
    alert("Experiment marked as completed!");
});

function saveProgress() {
    fetch("/save_progress", {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ experiment: "construction_angles", status: "completed", steps_completed: step })
    })
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.error(err));
}
