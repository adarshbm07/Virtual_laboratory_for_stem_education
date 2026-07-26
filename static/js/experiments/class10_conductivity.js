const canvas = document.getElementById('conductivityCanvas');
const ctx = canvas.getContext('2d');
const materialSelect = document.getElementById('materialSelect');
const testBtn = document.getElementById('testBtn');
const markBtn = document.getElementById('markBtn');
const result = document.getElementById('result');
let step = 0;

const conductors = ["copper", "aluminium", "iron"];
const insulators = ["wood", "plastic"];

function drawCircuit(material, state){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    // Draw battery
    ctx.fillStyle="#f44336";
    ctx.fillRect(50,120,30,60);
    ctx.fillStyle="#fff"; ctx.font="12px Arial"; ctx.fillText("Battery",45,110);

    // Draw wires
    ctx.strokeStyle="#000"; ctx.lineWidth=4;
    ctx.beginPath(); ctx.moveTo(80,150); ctx.lineTo(200,150); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(200,150); ctx.lineTo(200,250); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(200,250); ctx.lineTo(80,250); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(80,250); ctx.lineTo(80,150); ctx.stroke();

    // Material in the path
    ctx.fillStyle= state === "conducting" ? "#ffeb3b" : "#9e9e9e";
    ctx.fillRect(140,140,20,120);

    ctx.fillStyle="#000"; ctx.font="12px Arial";
    ctx.fillText(material.charAt(0).toUpperCase()+material.slice(1),135,135);
}

testBtn.addEventListener('click',()=>{
    step++;
    const material = materialSelect.value;
    let state;
    if(conductors.includes(material)) state="conducting";
    else state="insulator";
    drawCircuit(material,state);
    result.innerText = state==="conducting" ? "✅ Current flows! Material is a Conductor." : "❌ No current! Material is an Insulator.";
    markBtn.disabled=false;
});

markBtn.addEventListener('click',()=>{
    step++;
    markBtn.disabled=true;
    saveProgress("conductivity");
    alert("Experiment marked as completed!");
});

function saveProgress(experiment){
    fetch("/update_progress",{
        method:"POST",
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({class:10, experiment:experiment, status:"completed"})
    }).then(res=>res.json()).then(data=>console.log(data)).catch(err=>console.error(err));
}
