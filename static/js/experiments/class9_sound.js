const canvas=document.getElementById('tubeCanvas');
const ctx=canvas.getContext('2d');
const waterLevel=document.getElementById('waterLevel');
const observeBtn=document.getElementById('observeBtn');
const markBtn=document.getElementById('markBtn');

// Draw tube and water
function drawTube(level){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.strokeStyle="#0077b6";
    ctx.lineWidth=4;
    ctx.strokeRect(200,50,100,200); // tube
    ctx.fillStyle="#00bfff";
    const waterHeight=(level/50)*200;
    ctx.fillRect(200,250-waterHeight,100,waterHeight);
    // Air column
    ctx.fillStyle="rgba(255,255,0,0.3)";
    ctx.fillRect(200,50,100,200-waterHeight);
}

// Animation of resonance (pulsating air column)
function pulseAir(){
    let i=0;
    const pulse=setInterval(()=>{
        ctx.fillStyle=`rgba(255,255,0,${0.3+0.2*Math.sin(i/5)})`;
        const airHeight=250-waterLevel.value/50*200;
        ctx.fillRect(200,50,100,airHeight);
        i++;
        if(i>30) clearInterval(pulse);
    },50);
}

observeBtn.addEventListener('click',()=>{
    drawTube(waterLevel.value);
    pulseAir();
    alert("🎵 Maximum sound observed!");
    markBtn.disabled=false;
});

markBtn.addEventListener('click',()=>{
    markBtn.disabled=true;
    fetch("/update_progress",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({class:9, experiment:"sound", status:"completed"})
    }).then(res=>res.json())
      .then(data=>console.log("Saved:",data))
      .catch(err=>console.error(err));
});

drawTube(waterLevel.value);
