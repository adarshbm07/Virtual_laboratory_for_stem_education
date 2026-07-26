const canvas = document.getElementById('cubeCanvas');
const ctx = canvas.getContext('2d');
const edgeInput = document.getElementById('edgeInput');
const drawCubeBtn = document.getElementById('drawCube');
const calculateBtn = document.getElementById('calculateBtn');
const markBtn = document.getElementById('markBtn');
const result = document.getElementById('result');
let step = 0;

function drawCube(a) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#1b4965";
    ctx.lineWidth = 2;

    const startX = 150, startY = 150;

    // Front square
    ctx.strokeRect(startX, startY, a, a);

    // Back square
    const offset = a/2;
    ctx.strokeRect(startX+offset, startY-offset, a, a);

    // Connect edges
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(startX+offset, startY-offset);
    ctx.moveTo(startX+a, startY);
    ctx.lineTo(startX+a+offset, startY-offset);
    ctx.moveTo(startX, startY+a);
    ctx.lineTo(startX+offset, startY+a-offset);
    ctx.moveTo(startX+a, startY+a);
    ctx.lineTo(startX+a+offset, startY+a-offset);
    ctx.stroke();

    step++;
    markBtn.disabled = false;
}

function calculateCube(a) {
    const surfaceArea = 6 * a * a;
    const volume = a * a * a;
    result.innerHTML = `Surface Area = ${surfaceArea} units² <br> Volume = ${volume} units³`;
}

drawCubeBtn.addEventListener('click', () => drawCube(Number(edgeInput.value)));
calculateBtn.addEventListener('click', () => calculateCube(Number(edgeInput.value)));

markBtn.addEventListener('click', () => {
    markBtn.disabled = true;
    saveProgress();
    alert("Experiment marked as completed!");
});

function saveProgress() {
    fetch("/save_progress", {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ experiment: "cube_volume", status: "completed", steps_completed: step })
    })
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.error(err));
}
