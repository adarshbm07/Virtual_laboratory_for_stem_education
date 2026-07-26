const canvas=document.getElementById("lensCanvas");
const ctx=canvas.getContext("2d");
const objectDist=document.getElementById("objectDist");
const observeBtn=document.getElementById("observeBtn");
const markBtn=document.getElementById("markBtn");

let animationFrame;

// Draw lens
function drawLens(){
    ctx.beginPath();
    ctx.moveTo(300,50);
    ctx.quadraticCurveTo(320,150,300,250);
    ctx.quadraticCurveTo(280,150,300,50);
    ctx.fillStyle="rgba(0,123,255,0.3)";
    ctx.fill();
    ctx.strokeStyle="#005f86";
    ctx.stroke();
}

// Draw object (red) and image (green)
function drawScene(dist){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    drawLens();

    // Object
    ctx.fillStyle="red";
    const objX = 100;
    const objY = 150 - 10;
    ctx.fillRect(objX, objY, 10, 20);

    // Rays and image (approximation using lens formula)
    const f = 75; // focal length in pixels
    const u = dist; // object distance in pixels
    const v = (f*u)/(u-f); // lens formula approximation

    // Draw rays from top and bottom of object through lens
    ctx.strokeStyle="rgba(255,0,0,0.5)";
    ctx.lineWidth=2;
    
    // Top ray
    ctx.beginPath();
    ctx.moveTo(objX+10,objY);
    ctx.lineTo(300,150); // through lens center
    ctx.lineTo(300+v,150-(10*v/u)); // intersection at image
    ctx.stroke();

    // Bottom ray
    ctx.beginPath();
    ctx.moveTo(objX+10,objY+20);
    ctx.lineTo(300,150); // through lens center
    ctx.lineTo(300+v,150+(10*v/u));
    ctx.stroke();

    // Image
    ctx.fillStyle="green";
    ctx.fillRect(300+v-5,150-(10*v/u),10,(20*v/u));
}

// Animate image formation
function animateImage(){
    let dist = Number(objectDist.value);
    let steps = 20;
    let i = 0;
    cancelAnimationFrame(animationFrame);

    function step(){
        const d = dist*(i/steps);
        drawScene(d);
        i++;
        if(i<=steps) animationFrame = requestAnimationFrame(step);
    }
    step();
}

observeBtn.addEventListener("click",()=>{
    animateImage();
    markBtn.disabled=false;
});

markBtn.addEventListener("click",()=>{
    markBtn.disabled=true;
    fetch("/update_progress",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({class:9, experiment:"convex", status:"completed"})
    }).then(res=>res.json())
      .then(data=>console.log("Saved:",data))
      .catch(err=>console.error(err));
});

// Initial draw
drawScene(Number(objectDist.value));
