const sideA = document.getElementById('sideA');
const sideB = document.getElementById('sideB');
const sideC = document.getElementById('sideC');
const calcBtn = document.getElementById('calcBtn');
const markBtn = document.getElementById('markBtn');
const result = document.getElementById('result');
const canvas = document.getElementById('triangleCanvas');
const ctx = canvas.getContext('2d');
let step = 0;

function drawTriangle(a, b, c){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    // Use law of cosines to find angles
    const angleC = Math.acos((a*a + b*b - c*c)/(2*a*b));
    // Scaling factor
    const scale = 20;
    // Triangle vertices
    const A = {x:50, y:250};
    const B = {x:A.x + b*scale, y:A.y};
    const C = {x:A.x + b*scale - a*Math.cos(angleC)*scale, y:A.y - a*Math.sin(angleC)*scale};

    ctx.fillStyle = "#ffe0b2";
    ctx.strokeStyle = "#ff6f00";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(A.x, A.y);
    ctx.lineTo(B.x, B.y);
    ctx.lineTo(C.x, C.y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Label sides
    ctx.fillStyle="#000";
    ctx.font="14px Arial";
    ctx.fillText(`a=${a}`, (B.x+C.x)/2, (B.y+C.y)/2 - 5);
    ctx.fillText(`b=${b}`, (A.x+C.x)/2 - 20, (A.y+C.y)/2 - 10);
    ctx.fillText(`c=${c}`, (A.x+B.x)/2, (A.y+B.y)/2 + 15);
}

calcBtn.addEventListener('click', () => {
    step++;
    const a = Number(sideA.value);
    const b = Number(sideB.value);
    const c = Number(sideC.value);
    const s = (a+b+c)/2;
    const area = Math.sqrt(s*(s-a)*(s-b)*(s-c));

    result.innerHTML = `✅ Semi-perimeter s = ${s.toFixed(2)} <br> Area = ${area.toFixed(2)}`;
    drawTriangle(a,b,c);
    markBtn.disabled=false;
});

markBtn.addEventListener('click', () => {
    step++;
    markBtn.disabled=true;
    saveProgress("heron");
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
