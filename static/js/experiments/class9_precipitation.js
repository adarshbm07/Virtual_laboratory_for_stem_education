const canvas = document.getElementById('precipitationCanvas');
const ctx = canvas.getContext('2d');
const mixBtn = document.getElementById('mixBtn');
const markBtn = document.getElementById('markBtn');
let step = 0;

// Draw beaker with optional precipitate
function drawBeaker(precipitate=false){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    // Beaker outline
    ctx.strokeStyle="#000";
    ctx.lineWidth=2;
    ctx.strokeRect(150,50,200,200);

    // Solution in beaker
    ctx.fillStyle="#64b5f6";
    ctx.fillRect(150,150,200,100);

    // Precipitate animation
    if(precipitate){
        for(let i=0;i<30;i++){
            const x = 150 + Math.random()*200;
            const y = 230 + Math.random()*20;
            ctx.beginPath();
            ctx.arc(x,y,3,0,2*Math.PI);
            ctx.fillStyle="#ff6f00";
            ctx.fill();
        }
    }
}

// Initial draw
drawBeaker();

// Mix solutions
mixBtn.addEventListener('click',()=>{
    step++;
    drawBeaker(true);
    markBtn.disabled=false;
    alert("🧪 Solutions mixed! Precipitate formed at the bottom.");
});

// Mark experiment as completed
markBtn.addEventListener('click',()=>{
    step++;
    markBtn.disabled=true;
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
            experiment:"precipitation",
            status:"completed",
            steps_completed:step
        })
    })
    .then(res => res.json())
    .then(data => console.log("Progress saved:", data))
    .catch(err => console.error(err));
}
