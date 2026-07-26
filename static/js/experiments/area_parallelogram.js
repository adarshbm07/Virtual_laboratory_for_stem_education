// Get elements
const cutBtn = document.getElementById('cutBtn');
const rearrangeBtn = document.getElementById('rearrangeBtn');
const markBtn = document.getElementById('markBtn');
const parallelogram = document.getElementById('parallelogram');
const rectangle = document.getElementById('rectangle');

// Step tracker
let step = 0;

cutBtn.addEventListener('click', () => {
    step++;
    parallelogram.style.border = "3px dashed red";
    alert("Triangle cut! Now rearrange it to form a rectangle.");
    rearrangeBtn.disabled = false;
});

rearrangeBtn.addEventListener('click', () => {
    step++;
    parallelogram.classList.add('hidden');
    rectangle.classList.remove('hidden');
    markBtn.disabled = false;
    alert("Parallelogram transformed into rectangle! ✅");
});

markBtn.addEventListener('click', () => {
    step++;
    markBtn.disabled = true;
    saveProgress();
    alert("Experiment marked as completed!");
});

// Save progress to server (Flask route)
function saveProgress() {
    fetch("/save_progress", {
        method: "POST",
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            experiment: "area_parallelogram",
            status: "completed",
            steps_completed: step
        })
    })
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(err => console.error(err));
}
