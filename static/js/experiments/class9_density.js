const canvas=document.getElementById("densityCanvas");
const ctx=canvas.getContext("2d");
const massInput=document.getElementById("massInput");
const volumeInput=document.getElementById("volumeInput");
const calculateBtn=document.getElementById("calculateBtn");
const markBtn=document.getElementById("markBtn");
const result=document.getElementById("result");

function drawCylinder(volume){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.strokeStyle="#0077b6";
    ctx.lineWidth=3;
    ctx.strokeRect(200,50,100,200);
    ctx.fillStyle="#00bfff";
    let waterHeight=(volume/50)*200;
    ctx.fillRect(200,250-waterHeight,100,waterHeight);
}

calculateBtn.addEventListener("click",()=>{
    const mass=Number(massInput.value);
    const vol=Number(volumeInput.value);
    if(vol<=0){ alert("Volume must be > 0"); return;}
    const density=(mass/vol).toFixed(2);
    result.innerHTML=`Density = ${density} g/ml`;
    drawCylinder(vol);
    markBtn.disabled=false;
});

markBtn.addEventListener("click",()=>{
    markBtn.disabled=true;
    fetch("/update_progress",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({class:9, experiment:"density", status:"completed"})
    }).then(res=>res.json())
      .then(data=>console.log("Saved:",data))
      .catch(err=>console.error(err));
});

drawCylinder(Number(volumeInput.value));
