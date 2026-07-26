const canvas = document.getElementById('neutralizationCanvas');
const ctx = canvas.getContext('2d');
const acidVolume = document.getElementById('acidVolume');
const baseVolume = document.getElementById('baseVolume');
const mixBtn = document.getElementById('mixBtn');
const markBtn = document.getElementById('markBtn');
const result = document.getElementById('result');

let step = 0;

// Draw beaker with acid, base, and neutralization color
function drawBeaker(acid, base) {
    ctx.clearRect(0,0,canvas.width,canvas.height);

    // Beaker
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 2;
    ctx.strokeRect(150, 50, 200, 200);

    // Acid layer
    let acidHeight = Math.min(acid*5, 200);
    ctx.fillStyle = "#ff1744"; 
    ctx.fillRect(150, 250 - acidHeight, 200, acidHeight);

    // Base layer
    let totalHeight = Math.min((acid+base)*5, 200);
    ctx.fillStyle = "#2979ff"; 
    ctx.fillRect(150, 250 - totalHeight, 200, base*5);

    // Neutralization gradient
    if(base>0){
        let ratio = base / (acid+base);
        let red = 255 - Math.round(255*ratio);
        let green = Math.round(255*ratio);
        let blue = 255 - Math.round(255*ratio);
        ctx.fillStyle = `rgb(${red},${green},${blue})`;
        ctx.fillRect(150, 250 - totalHeight, 200, totalHeight);
    }
}

// Initial draw
drawBeaker(Number(acidVolume.value), Number(baseVolume.value));

// Input events
acidVolume.addEventListener('input', () => drawBeaker(Number(acidVolume.value), Number(baseVolume.value)));
baseVolume.addEventListener('input', () => drawBeaker(Number(acidVolume.value), Number(baseVolume.value)));

// Mix Solutions
mixBtn.addEventListener('click', () => {
    step++;
    drawBeaker(Number(acidVolume.value), Number(baseVolume.value));
    result.innerHTML = "✅ Acid and base mixed! Observe the color gradient for neutralization.";
    markBtn.disabled = false;
});

// Mark as Completed and save progress
markBtn.addEventListener('click', () => {
    step++;
    markBtn.disabled = true;
    saveProgress();
    alert("Experiment marked as completed!");
});

// Save progress via Flask API
function saveProgress() {
    fetch("/update_progress", {
        method: "POST",
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({class:9, experiment:"neutralization", status:"completed", steps_completed:step})
    })
    .then(res => res.json())
    .then(data => console.log("Progress saved:", data))
    .catch(err => console.error(err));
}
