(() => {
  const sol = document.getElementById('solution');
  const litmus = document.getElementById('litmus');
  const status = document.getElementById('status');
  const markBtn = document.getElementById('markBtn');

  const STORAGE_KEY = 'completed_acid_base_class8';

  document.getElementById('acidBtn').addEventListener('click', () => {
    sol.style.color = 'red';
    litmus.textContent = '🔴 Litmus';
    status.textContent = 'Acid added: Litmus turned red!';
  });

  document.getElementById('baseBtn').addEventListener('click', () => {
    sol.style.color = 'blue';
    litmus.textContent = '🔵 Litmus';
    status.textContent = 'Base added: Litmus turned blue!';
  });

  document.getElementById('resetBtn').addEventListener('click', () => {
    sol.style.color = 'black';
    litmus.textContent = '🔵 Litmus';
    status.textContent = 'Choose acid or base to test with litmus.';
  });

  function disableMarkButton() {
    markBtn.disabled = true;
    markBtn.textContent = '✅ Completed';
  }

  function markCompleted() {
    if (localStorage.getItem(STORAGE_KEY)) { disableMarkButton(); return; }
    fetch('/progress/8').then(r => r.json()).then(data => {
      const total = data.total || 24;
      const completed = (data.completed || 0) + 1;
      return fetch('/update_progress', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ class: 8, completed })
      });
    }).then(() => {
      localStorage.setItem(STORAGE_KEY, '1');
      disableMarkButton();
    });
  }

  if (localStorage.getItem(STORAGE_KEY)) disableMarkButton();
  markBtn.addEventListener('click', markCompleted);
})();
