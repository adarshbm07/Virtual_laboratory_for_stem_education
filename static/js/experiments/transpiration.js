(() => {
  const bag = document.getElementById('bag');
  const droplets = document.getElementById('droplets');
  const coverBtn = document.getElementById('coverBtn');
  const waitBtn = document.getElementById('waitBtn');
  const status = document.getElementById('status');
  const markBtn = document.getElementById('markBtn');
  const STORAGE_KEY = 'completed_transpiration_class8';

  coverBtn.addEventListener('click', () => {
    bag.style.opacity = 1;
    status.textContent = "Plant covered with polythene bag.";
    coverBtn.disabled = true;
    waitBtn.disabled = false;
  });

  waitBtn.addEventListener('click', () => {
    status.textContent = "Waiting... Sunlight causing transpiration.";
    setTimeout(() => {
      droplets.style.opacity = 1;
      status.textContent = "Water droplets observed! Transpiration confirmed.";
      waitBtn.disabled = true;
    }, 3000);
  });

  function disableMark() {
    markBtn.disabled = true; markBtn.textContent = "✅ Completed";
  }
  function markCompleted() {
    if (localStorage.getItem(STORAGE_KEY)) { disableMark(); return; }
    fetch('/progress/8').then(r=>r.json()).then(data=>{
      const completed=(data.completed||0)+1;
      return fetch('/update_progress',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({class:8,completed})});
    }).then(()=>{ localStorage.setItem(STORAGE_KEY,'1'); disableMark(); });
  }
  if(localStorage.getItem(STORAGE_KEY)) disableMark();
  markBtn.addEventListener('click',markCompleted);
})();
