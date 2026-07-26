const canvas = document.getElementById('prismCanvas');
const ctx = canvas.getContext('2d');
const splitBtn = document.getElementById('splitBtn');
const markBtn = document.getElementById('markBtn');
let step = 0;

// Draw prism
function drawPrism(spectrum=false){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    // Prism
    ctx.fillStyle = "#ccc";
    ctx.beginPath();
    ctx.moveTo(250,100);
    ctx.lineTo(300,200);
    ctx.lineTo(200,200);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Incident white light
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(50,150);
    ctx.lineTo(220,150);
    ctx.stroke();

    // Split spectrum
    if(spectrum){
        const colors = ["#ff0000","#ff7f00","#ffff00","#00ff00","#0000ff","#4b0082","#8f00ff"];
        let y = 130;
        for(let i=0;i<colors.length;i++){
            ctx.strokeStyle = colors[i];
            ctx.beginPath();
            ctx.moveTo(250,150);
            ctx.lineTo(450,y);
            ctx.stroke();
            y += 10;
        }
    }
}

drawPrism();

splitBtn.addEventListener('click',()=>{
    step++;
    drawPrism(true);
    markBtn.disabled=false;
    alert("Light split into rainbow!");
});

markBtn.addEventListener('click',()=>{
    step++;
    markBtn.disabled=true;
    saveProgress("newton_prism");
    alert("Experiment marked as completed!");
});

function saveProgress(experiment){
    fetch("/update_progress",{
        method:"POST",
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({class:10, experiment:experiment, status:"completed"})
    }).then(res=>res.json()).then(data=>console.log(data)).catch(err=>console.error(err));
}
