const canvas = document.getElementById('microscopeCanvas');
const ctx = canvas.getContext('2d');
const focusInput = document.getElementById('focusInput');
const markBtn = document.getElementById('markBtn');
let step = 0;

function drawSpecimen(focus){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle="#eeeeee";
    ctx.fillRect(50,50,400,200); // stage

    const size = 30 + focus/2; // simulate focus effect
    ctx.beginPath();
    ctx.arc(250,150,size,0,2*Math.PI);
    ctx.fillStyle = `rgba(0,150,136,0.7)`;
    ctx.fill();

    ctx.strokeStyle="#004d40";
    ctx.lineWidth = 2;
    ctx.stroke();
}

drawSpecimen(Number(focusInput.value));

focusInput.addEventListener('input', ()=>{
    drawSpecimen(Number(focusInput.value));
    if(Number(focusInput.value)>40){
        markBtn.disabled=false;
    }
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
            experiment:"microscope",
            status:"completed",
            steps_completed:step
        })
    }).then(res=>res.json()).then(data=>console.log("Progress saved:", data)).catch(err=>console.error(err));
}
