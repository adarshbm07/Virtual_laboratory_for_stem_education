const canvas = document.getElementById('constructionCanvas');
const ctx = canvas.getContext('2d');
const drawPerp = document.getElementById('drawPerp');
const drawAngle = document.getElementById('drawAngle');
const markBtn = document.getElementById('markBtn');
let step = 0;

// Draw base line AB
ctx.strokeStyle="#000";
ctx.lineWidth=2;
ctx.beginPath();
ctx.moveTo(50,250);
ctx.lineTo(450,250);
ctx.stroke();
ctx.font="14px Arial";
ctx.fillText("A",45,265);
ctx.fillText("B",445,265);

function drawPerpendicularBisector(){
    ctx.strokeStyle="#d32f2f";
    ctx.lineWidth=2;
    // midpoint
    const midX = (50+450)/2;
    const midY = 250;
    ctx.beginPath();
    ctx.moveTo(midX, midY);
    ctx.lineTo(midX, midY-150);
    ctx.stroke();
    ctx.fillStyle="#d32f2f";
    ctx.fillText("Perpendicular Bisector", midX-70, midY-160);
}

function drawAngleBisector(){
    ctx.strokeStyle="#1976d2";
    ctx.lineWidth=2;
    ctx.beginPath();
    ctx.moveTo(50,250);
    ctx.lineTo(250,50);
    ctx.lineTo(450,250);
    ctx.stroke();
    ctx.fillStyle="#1976d2";
    ctx.fillText("Angle Bisector", 260,50);
}

drawPerp.addEventListener('click',()=>{
    step++;
    drawPerpendicularBisector();
    markBtn.disabled=false;
});

drawAngle.addEventListener('click',()=>{
    step++;
    drawAngleBisector();
    markBtn.disabled=false;
});

markBtn.addEventListener('click',()=>{
    step++;
    markBtn.disabled=true;
    saveProgress("construction");
    alert("Experiment marked as completed!");
});

function saveProgress(experiment){
    fetch("/update_progress", {
        method:"POST",
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({class:9, experiment:experiment, status:"completed"})
    }).then(res=>res.json())
      .then(data=>console.log(data))
      .catch(err=>console.error(err));
}
