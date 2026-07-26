const canvas = document.getElementById('ohmCanvas');
const ctx = canvas.getContext('2d');
const voltageInput = document.getElementById('voltage');
const voltageDisplay = document.getElementById('voltageDisplay');
const currentDisplay = document.getElementById('currentDisplay');
const markBtn = document.getElementById('markBtn');
const resultText = document.getElementById('result');

let step = 0;
const R = 20; // Ohms
let electrons = [];
let glowPhase = 0;

function initElectrons(count) {
    electrons = [];
    for (let i = 0; i < count; i++) {
        electrons.push({
            x: 100 + Math.random() * 450,
            y: 175 + Math.random() * 10,
            speed: 1 + Math.random() * 1
        });
    }
}

function drawCircuit(voltage) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const current = voltage / R;
    voltageDisplay.innerText = voltage.toFixed(2);
    currentDisplay.innerText = current.toFixed(2);

    // --- Battery ---
    ctx.fillStyle = "#ff1744";
    ctx.fillRect(50, 160, 50, 50);
    ctx.fillStyle = "#fff"; 
    ctx.font = "14px Arial"; 
    ctx.fillText("Battery", 55, 190);

    // --- Resistor with glowing effect ---
    const glowIntensity = Math.min(255, current * 30 + Math.sin(glowPhase) * 25);
    ctx.shadowColor = `rgba(255,0,0,0.7)`; 
    ctx.shadowBlur = 25;
    ctx.fillStyle = `rgb(${glowIntensity},0,0)`; 
    ctx.fillRect(350, 170, 120, 30);
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#fff"; 
    ctx.fillText("Resistor", 370, 190);

    // --- Wires (closed loop) ---
    ctx.strokeStyle = "#000"; 
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(100, 185); ctx.lineTo(350, 185);     // wire left → resistor
    ctx.moveTo(470, 185); ctx.lineTo(550, 185);     // wire resistor → right
    ctx.lineTo(550, 250); ctx.lineTo(75, 250);      // down then left
    ctx.lineTo(75, 210); ctx.lineTo(100, 210);      // up back to battery
    ctx.stroke();

    // --- Electrons moving along wire ---
    for (let e of electrons) {
        let accel = (e.x > 350 && e.x < 470) ? 1 + current * 3 : 1 + current * 1.5;
        e.x += e.speed * accel;
        if (e.x > 550) e.x = 100;

        ctx.beginPath();
        ctx.arc(e.x, e.y, 4, 0, 2 * Math.PI);
        ctx.fillStyle = "#2196f3";
        ctx.shadowColor = "#64b5f6"; 
        ctx.shadowBlur = 10;
        ctx.fill(); 
        ctx.shadowBlur = 0;
    }

    glowPhase += 0.1;
}

// Initialize electrons
initElectrons(25);

// Animation loop
function animate() { 
    drawCircuit(Number(voltageInput.value)); 
    requestAnimationFrame(animate); 
}
animate();

// Input events
voltageInput.addEventListener('input', () => {
    markBtn.disabled = false;
});

// Mark as completed
markBtn.addEventListener('click', () => {
    step++; 
    markBtn.disabled = true;
    saveProgress("ohm_law");
    resultText.innerText = "✅ Experiment completed!";
});

// Save progress function
function saveProgress(experiment) {
    fetch("/update_progress", {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ class: 10, experiment: experiment, status: "completed" })
    })
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.error(err));
}
