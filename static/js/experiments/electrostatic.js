// electrostatic.js
(() => {
  const rubBtn = document.getElementById('rubBtn');
  const attractBtn = document.getElementById('attractBtn');
  const dischargeBtn = document.getElementById('dischargeBtn');
  const balloon = document.getElementById('balloon');
  const hand = document.getElementById('hand');
  const papers = Array.from(document.querySelectorAll('.paper'));
  const markBtn = document.getElementById('markBtn');

  const STORAGE_KEY = 'completed_electrostatic_class8';

  let charged = false;

  function animateRub() {
    // show glove and move it across balloon
    hand.style.opacity = 1;
    hand.style.transform = 'translateX(24px)';
    balloon.style.transform = 'scale(0.98) rotate(-3deg)';
    setTimeout(() => {
      hand.style.transform = 'translateX(0)';
      hand.style.opacity = 0;
      balloon.style.transform = 'scale(1) rotate(0deg)';
      charged = true;
      attractBtn.disabled = false;
      dischargeBtn.disabled = false;
      rubBtn.textContent = '✅ Balloon Rubbed';
      rubBtn.disabled = true;
    }, 800);
  }

  function attractPapers() {
    if (!charged) return;
    // Move each paper toward balloon with slight random offset
    papers.forEach((p, i) => {
      const dx = -140 - i * 8 + (Math.random() * 12 - 6);
      const dy = -30 + (Math.random() * 50 - 25);
      p.style.transform = `translate(${dx}px, ${dy}px) scale(0.95)`;
      p.style.opacity = 1;
    });

    // small balloon wobble
    balloon.animate([
      { transform: 'translateY(0px)' },
      { transform: 'translateY(-6px)' },
      { transform: 'translateY(0px)' }
    ], { duration: 700, iterations: 1 });
  }

  function discharge() {
    charged = false;
    attractBtn.disabled = true;
    dischargeBtn.disabled = true;
    rubBtn.disabled = false;
    rubBtn.textContent = '🧼 Rub Balloon';
    papers.forEach(p => {
      p.style.transform = 'translate(0,0)';
      p.style.opacity = 1;
    });
  }

  // Mark completed (idempotent with localStorage)
  function disableMarkButton() {
    markBtn.disabled = true;
    markBtn.textContent = '✅ Completed';
  }
  function markCompleted() {
    if (localStorage.getItem(STORAGE_KEY)) {
      disableMarkButton();
      return;
    }
    fetch('/progress/8').then(r => r.json()).then(data => {
      const total = data.total || 24;
      const completed = parseInt(data.completed || 0, 10);
      const newCompleted = Math.min(total, completed + 1);
      return fetch('/update_progress', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({class:8, completed: newCompleted})
      });
    }).then(() => {
      localStorage.setItem(STORAGE_KEY, '1');
      disableMarkButton();
    }).catch(e => {
      console.error(e); alert('Failed to save progress.');
    });
  }

  // init
  if (localStorage.getItem(STORAGE_KEY)) disableMarkButton();
  rubBtn.addEventListener('click', animateRub);
  attractBtn.addEventListener('click', attractPapers);
  dischargeBtn.addEventListener('click', discharge);
  markBtn.addEventListener('click', markCompleted);
})();
