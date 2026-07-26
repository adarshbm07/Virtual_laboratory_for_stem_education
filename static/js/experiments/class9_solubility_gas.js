const canvas = document.getElementById('gasCanvas');
const ctx = canvas.getContext('2d');
const tempInput = document.getElementById('tempInput');
const markBtn = document.getElementById('markBtn');
const result = document.getElementById('result');

let step = 0;

// Draw bubbles based on temperature
function drawGasSolubility(temp) {
    ctx.clearRect(0,0,canvas.width,canvas.height);

    // Draw water background
    ctx.fillStyle = "#b3e5fc";
    ctx.fillRect(50,50,400,200);

    // Draw gas bubbles
    const bubbleCount = Math.max(0, 50 - Math.round(temp/2));
    ctx.fillStyle = "#0288d1";
    for(let i=0;i<bubbleCount;i++){
        const x = Math.random()*400 + 50;
        const y = Math.random()*200 + 50;
        ctx.beginPath();
        ctx.arc(x,y,5,0,2*Math.PI);
        ctx.fill();
    }

    result.innerHTML = `Temperature: ${temp}°C → Gas bubbles visible: ${bubbleCount}`;

    // Enable mark button when first observation is done
    if(bubbleCount >= 0) markBtn.disabled = false;
}

// Initial draw
drawGasSolubility(Number(tempInput.value));

// Input listener
tempInput.addEventListener('input', () => drawGasSolubility(Number(tempInput.value)));

// Mark as Completed button
markBtn.addEventListener('click', () => {
    step++;
    markBtn.disabled = true;
    saveProgress();
    alert("✅ Experiment marked as completed!");
});

// Save progress via Flask API
function saveProgress(){
    fetch("/update_progress",{
        method:"POST",
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({
            class:9,
            experiment:"solubility_gas",
            status:"completed",
            steps_completed:step
        })
    })
    .then(res => res.json())
    .then(data => console.log("Progress saved:", data))
    .catch(err => console.error(err));
}
