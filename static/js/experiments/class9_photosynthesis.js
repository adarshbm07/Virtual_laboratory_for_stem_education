const canvas = document.getElementById('photoCanvas');
const ctx = canvas.getContext('2d');
const applyIodineBtn = document.getElementById('applyIodineBtn');
const markBtn = document.getElementById('markBtn');
const result = document.getElementById('result');
let step = 0;

// Draw leaf
function drawLeaf(starch=false){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = "#4caf50";
    ctx.fillRect(150,100,200,150); // Leaf

    if(starch){
        ctx.fillStyle = "#3e2723"; // iodine reaction
        ctx.fillRect(200,150,100,50);
    }
}

drawLeaf();

applyIodineBtn.addEventListener('click',()=>{
    step++;
    drawLeaf(true);
    result.innerHTML = "✅ Iodine applied! Blue-black color indicates starch presence.";
    markBtn.disabled = false;
});

markBtn.addEventListener('click',()=>{
    step++;
    markBtn.disabled = true;
    saveProgress();
    alert("Experiment marked as completed!");
});

function saveProgress(){
    fetch("/update_progress",{
        method:"POST",
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({
            class:9,
            experiment:"photosynthesis",
            status:"completed",
            steps_completed:step
        })
    })
    .then(res=>res.json())
    .then(data=>console.log("Progress saved:", data))
    .catch(err=>console.error(err));
}
