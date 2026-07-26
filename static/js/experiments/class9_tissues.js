const canvas = document.getElementById('tissueCanvas');
const ctx = canvas.getContext('2d');
const viewTissuesBtn = document.getElementById('viewTissuesBtn');
const markBtn = document.getElementById('markBtn');
const width = canvas.width;
const height = canvas.height;
let step = 0;

// Draw cells
function drawCell(x, y, radiusX, radiusY, color){
    ctx.beginPath();
    ctx.ellipse(x, y, radiusX, radiusY, 0, 0, 2*Math.PI);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "#555";
    ctx.lineWidth = 1;
    ctx.stroke();
}

// Draw background tissue structure
function drawTissues(show=false){
    ctx.clearRect(0,0,width,height);
    ctx.fillStyle = "#f0f0f0";
    ctx.fillRect(0,0,width,height);

    if(show){
        // Parenchyma cells (large, round, green)
        for(let i=0;i<10;i++){
            let x = Math.random()*150 + 50;
            let y = Math.random()*150 + 50;
            drawCell(x, y, 20, 15, "#81c784");
        }

        // Collenchyma cells (elongated, orange)
        for(let i=0;i<8;i++){
            let x = Math.random()*150 + 250;
            let y = Math.random()*150 + 50;
            drawCell(x, y, 25, 10, "#ffb74d");
        }

        // Sclerenchyma cells (small, hard, red)
        for(let i=0;i<12;i++){
            let x = Math.random()*150 + 150;
            let y = Math.random()*150 + 180;
            drawCell(x, y, 8, 8, "#e57373");
        }
    }
}

drawTissues();

viewTissuesBtn.addEventListener('click', ()=>{
    step++;
    // Animate cells appearing gradually
    let showStep = 0;
    const interval = setInterval(()=>{
        ctx.clearRect(0,0,width,height);
        drawTissues(true);
        showStep++;
        if(showStep>10){
            clearInterval(interval);
            markBtn.disabled=false;
        }
    }, 200);
});

markBtn.addEventListener('click', ()=>{
    step++;
    markBtn.disabled=true;
    saveProgress();
    alert("Experiment marked as completed!");
});

function saveProgress(){
    fetch("/update_progress",{
        method:"POST",
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({
            class:9,
            experiment:"tissues",
            status:"completed",
            steps_completed:step
        })
    }).then(res=>res.json()).then(data=>console.log("Progress saved:", data)).catch(err=>console.error(err));
}
