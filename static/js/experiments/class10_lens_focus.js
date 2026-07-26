const canvas = document.getElementById('lensCanvas');
const ctx = canvas.getContext('2d');
const objDistanceInput = document.getElementById('objDistance');
const objDistanceDisplay = document.getElementById('objDistanceDisplay');
const imgDistanceDisplay = document.getElementById('imgDistanceDisplay');
const focalLengthDisplay = document.getElementById('focalLengthDisplay');
const modeBtn = document.getElementById('modeBtn');
const markBtn = document.getElementById('markBtn');

let step = 0;
let mode = "simulation"; // "simulation" or "theory"

const f = 100; // focal length in pixels (10 cm scale)

// Draw candle
function drawCandle(x, y, flipped=false) {
    ctx.fillStyle = "red";
    ctx.fillRect(x-5, y-40, 10, 40);
    if(!flipped){
        ctx.beginPath();
        ctx.arc(x, y-45, 6, 0, 2*Math.PI);
        ctx.fillStyle = "orange";
        ctx.fill();
        ctx.strokeStyle = "red";
        ctx.stroke();
    }
}

// Draw arrow (for theory mode)
function drawArrow(x, y, height, color="blue") {
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y-height);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x-5, y-height+10);
    ctx.lineTo(x, y-height);
    ctx.lineTo(x+5, y-height+10);
    ctx.fill();
}

function drawLensExperiment(objDistance){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    const lensX = 350;
    const lensY = 150;

    // Draw lens
    let grd = ctx.createLinearGradient(lensX-20,0,lensX+20,0);
    grd.addColorStop(0,"#b3e5fc");
    grd.addColorStop(0.5,"#e1f5fe");
    grd.addColorStop(1,"#b3e5fc");
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.moveTo(lensX-20,lensY-100);
    ctx.quadraticCurveTo(lensX,lensY,lensX-20,lensY+100);
    ctx.moveTo(lensX+20,lensY-100);
    ctx.quadraticCurveTo(lensX,lensY,lensX+20,lensY+100);
    ctx.fill();
    ctx.strokeStyle="#0288d1";
    ctx.stroke();

    // Calculate image using lens formula
    let u = objDistance;
    let v = 1/(1/f - 1/u);
    const objX = lensX - objDistance;

    if(mode === "simulation"){
        // Object (candle)
        drawCandle(objX, lensY, false);

        if(isFinite(v)){
            const imgX = lensX + v;
            drawCandle(imgX, lensY, true);

            // Rays
            ctx.strokeStyle="rgba(255,200,0,0.9)";
            ctx.lineWidth=2;
            ctx.shadowColor="yellow";
            ctx.shadowBlur=10;

            ctx.beginPath(); ctx.moveTo(objX, lensY-20); ctx.lineTo(lensX, lensY-20); ctx.lineTo(imgX, lensY); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(objX, lensY-20); ctx.lineTo(imgX, lensY); ctx.stroke();

            ctx.shadowBlur=0;
        }
    }
    else if(mode === "theory"){
        // Draw principal axis
        ctx.strokeStyle = "#000";
        ctx.beginPath();
        ctx.moveTo(0, lensY);
        ctx.lineTo(canvas.width, lensY);
        ctx.stroke();

        // Mark F and 2F
        ctx.fillStyle="black";
        ctx.fillText("F", lensX - f/2 - 10, lensY+15);
        ctx.fillText("2F", lensX - f - 15, lensY+15);
        ctx.fillText("F", lensX + f/2 - 5, lensY+15);
        ctx.fillText("2F", lensX + f - 5, lensY+15);

        // Object arrow
        drawArrow(objX, lensY, 50, "red");

        if(isFinite(v)){
            const imgX = lensX + v;
            let imgHeight = -(50 * v/u); // magnification
            drawArrow(imgX, lensY, imgHeight, "green");

            // Rays
            ctx.strokeStyle="orange";
            ctx.lineWidth=1.5;
            ctx.beginPath(); ctx.moveTo(objX, lensY-50); ctx.lineTo(lensX, lensY-50); ctx.lineTo(imgX, lensY); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(objX, lensY-50); ctx.lineTo(imgX, lensY); ctx.stroke();
        }
    }

    // Update readouts
    objDistanceDisplay.innerText = (u/10).toFixed(1);
    imgDistanceDisplay.innerText = isFinite(v)? (v/10).toFixed(1) : "—";
    focalLengthDisplay.innerText = (f/10).toFixed(1);
}

// Animate
function animate(){
    drawLensExperiment(Number(objDistanceInput.value));
    requestAnimationFrame(animate);
}
animate();

objDistanceInput.addEventListener('input',()=> markBtn.disabled=false);

modeBtn.addEventListener('click',()=>{
    mode = (mode === "simulation") ? "theory" : "simulation";
    modeBtn.innerText = mode === "simulation" ? "📐 Switch to Theory Mode" : "🎥 Switch to Simulation Mode";
});

markBtn.addEventListener('click',()=>{
    step++;
    markBtn.disabled=true;
    saveProgress("lens_focus");
    alert("Experiment marked as completed!");
});

function saveProgress(experiment){
    fetch("/update_progress",{
        method:"POST",
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({class:10, experiment:experiment, status:"completed"})
    }).then(res=>res.json()).then(data=>console.log(data)).catch(err=>console.error(err));
}
