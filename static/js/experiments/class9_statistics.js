const canvas = document.getElementById('statsCanvas');
const ctx = canvas.getContext('2d');
const dataInput = document.getElementById('dataInput');
const drawBtn = document.getElementById('drawBtn');
const markBtn = document.getElementById('markBtn');
let step = 0;

function drawBarGraph(data){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    const barWidth = 40;
    data.forEach((val,i)=>{
        ctx.fillStyle="#ff7043";
        const x = i*60 + 50;
        const barHeight = val*15;
        let currentHeight=0;
        const anim = setInterval(()=>{
            ctx.clearRect(x, canvas.height-200, barWidth, 200);
            ctx.fillRect(x, canvas.height - currentHeight -50, barWidth, currentHeight);
            currentHeight+=2;
            if(currentHeight>=barHeight) clearInterval(anim);
        },10);
    });
}

drawBtn.addEventListener('click', ()=>{
    step++;
    const data = dataInput.value.split(',').map(Number);
    drawBarGraph(data);
    markBtn.disabled=false;
});

markBtn.addEventListener('click', ()=>{
    step++;
    markBtn.disabled=true;
    saveProgress("statistics");
    alert("Experiment marked as completed!");
});

function saveProgress(experiment){
    fetch("/update_progress",{
        method:"POST",
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({
            class:9,
            experiment:experiment,
            status:"completed",
            steps_completed:step
        })
    }).then(res=>res.json()).then(data=>console.log("Progress saved:", data)).catch(err=>console.error(err));
}
