const canvas = document.getElementById('motorCanvas');
const ctx = canvas.getContext('2d');
const switchBtn = document.getElementById('switchBtn');
const markBtn = document.getElementById('markBtn');
const speedRange = document.getElementById('speedRange');
const currentDisplay = document.getElementById('currentDisplay');

let motorOn = false;
let angle = 0;
let speed = parseInt(speedRange.value);
let current = 0;

// Draw the motor
function drawMotor() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    const cx = canvas.width/2;
    const cy = canvas.height/2;

    // Draw magnets
    ctx.fillStyle="#d32f2f"; // North
    ctx.fillRect(cx-120, cy-25, 50, 50);
    ctx.fillStyle="#1976d2"; // South
    ctx.fillRect(cx+70, cy-25, 50, 50);
    ctx.fillStyle="#000";
    ctx.font="16px Arial";
    ctx.fillText("N", cx-105, cy+5);
    ctx.fillText("S", cx+90, cy+5);

    // Draw rotating coil
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.strokeStyle="#000";
    ctx.lineWidth=3;
    ctx.strokeRect(-60, -30, 120, 60);

    // Draw moving current arrows
    ctx.beginPath();
    let arrowPos = (Date.now()/100)%120 - 60; // animate arrow along coil
    ctx.moveTo(arrowPos, -15); ctx.lineTo(arrowPos+10, -15);
    ctx.moveTo(-arrowPos, 15); ctx.lineTo(-arrowPos-10, 15);
    ctx.strokeStyle="#ff6f00";
    ctx.lineWidth=2;
    ctx.stroke();
    ctx.restore();

    // Draw axle
    ctx.beginPath();
    ctx.arc(cx, cy, 6, 0, 2*Math.PI);
    ctx.fillStyle="#555";
    ctx.fill();
}

// Animate motor
function animate() {
    if(motorOn){
        angle += speed * 0.02; // rotation speed
        current = speed * 0.1;
    } else {
        current = 0;
    }
    currentDisplay.innerText = current.toFixed(1);
    drawMotor();
    requestAnimationFrame(animate);
}
animate();

// Switch button
switchBtn.addEventListener('click', ()=>{
    motorOn = !motorOn;
    switchBtn.innerText = motorOn ? "🔌 Turn Off" : "🔌 Turn On";
    markBtn.disabled = !motorOn;
});

// Speed control
speedRange.addEventListener('input', ()=>{
    speed = parseInt(speedRange.value);
});

// Mark experiment as completed
markBtn.addEventListener('click', ()=>{
    markBtn.disabled = true;
    saveProgress("electric_motor");
    alert("✅ Experiment marked as completed!");
});

function saveProgress(experiment){
    fetch("/update_progress",{
        method:"POST",
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({class:10, experiment:experiment, status:"completed"})
    }).then(res=>res.json()).then(data=>console.log(data)).catch(err=>console.error(err));
}
