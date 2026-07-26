// ----- State -----
let mode = 'coin'; // 'coin' | 'dice'
let counts = {};   // outcome -> count
let total = 0;

// Initialize defaults
function initState(){
  mode = document.getElementById('mode').value || 'coin';
  counts = (mode === 'coin')
    ? { Heads: 0, Tails: 0 }
    : { 1:0, 2:0, 3:0, 4:0, 5:0, 6:0 };
  total = 0;
  document.getElementById('totalTrials').innerText = '0';
  document.getElementById('lastOutcome').innerText = '—';
  renderTable();
  drawChart();
}

function switchMode(){
  initState();
}

function resetAll(){
  const nEl = document.getElementById('nTrials');
  if (nEl) nEl.value = 1;
  initState();
}

function runTrials(n){
  if (!Number.isFinite(n) || n < 1) n = 1;
  for (let i = 0; i < n; i++){
    const outcome = (mode === 'coin') ? flipCoin() : rollDice();
    counts[outcome] = (counts[outcome] || 0) + 1;
    total++;
    if (i === n-1) document.getElementById('lastOutcome').innerText = outcome;
  }
  document.getElementById('totalTrials').innerText = total.toString();
  renderTable();
  drawChart();
}

function flipCoin(){
  return Math.random() < 0.5 ? 'Heads' : 'Tails';
}

function rollDice(){
  // 1..6 inclusive
  return (1 + Math.floor(Math.random() * 6)).toString();
}

// ----- Table -----
function renderTable(){
  const wrap = document.getElementById('tableWrap');
  const outcomes = Object.keys(counts);
  const theo = theoretical();
  let rows = outcomes.map(k=>{
    const c = counts[k];
    const rf = total ? (c/total) : 0;
    return `<tr>
      <td>${k}</td>
      <td>${c}</td>
      <td>${total ? rf.toFixed(4) : '0.0000'}</td>
      <td>${theo[k].toFixed(4)}</td>
      <td>${(rf - theo[k]).toFixed(4)}</td>
    </tr>`;
  }).join('');

  wrap.innerHTML = `<table>
    <thead>
      <tr>
        <th>Outcome</th>
        <th>Count</th>
        <th>Relative Frequency</th>
        <th>Theoretical Probability</th>
        <th>Difference (Exp. - Theo.)</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>`;
}

function theoretical(){
  if (mode === 'coin') return { Heads: 0.5, Tails: 0.5 };
  return { 1:1/6, 2:1/6, 3:1/6, 4:1/6, 5:1/6, 6:1/6 };
}

// ----- Chart (Canvas 2D; no external libs) -----
const canvas = document.getElementById('chart');
const ctx = canvas.getContext('2d');

function drawChart(){
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0,0,w,h);

  const outcomes = Object.keys(counts);
  const theo = theoretical();
  const padding = 50;
  const chartW = w - padding*2;
  const chartH = h - padding*2;

  // Axes
  ctx.strokeStyle = '#123';
  ctx.lineWidth = 1.2;
  // Y axis
  ctx.beginPath();
  ctx.moveTo(padding, padding);
  ctx.lineTo(padding, h - padding);
  ctx.stroke();
  // X axis
  ctx.beginPath();
  ctx.moveTo(padding, h - padding);
  ctx.lineTo(w - padding, h - padding);
  ctx.stroke();

  // Y ticks (0 → 1 step 0.1)
  ctx.fillStyle = '#5b6b79';
  ctx.font = '12px Arial';
  for (let t = 0; t <= 10; t++){
    const yVal = t/10; // 0..1
    const y = h - padding - yVal*chartH;
    ctx.beginPath();
    ctx.moveTo(padding-5, y);
    ctx.lineTo(padding, y);
    ctx.stroke();
    ctx.fillText(yVal.toFixed(1), padding-36, y+4);
    // grid
    ctx.strokeStyle = '#e9f2f8';
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(w - padding, y);
    ctx.stroke();
    ctx.strokeStyle = '#123';
  }

  // Bars: experimental (solid) and theoretical (outline)
  const n = outcomes.length;
  const groupWidth = chartW / n;
  const barWidth = Math.min(28, groupWidth/3);

  outcomes.forEach((k, i) => {
    const xCenter = padding + groupWidth * (i + 0.5);
    const exp = total ? counts[k]/total : 0;
    const th = theo[k];

    // Experimental bar
    const expHeight = exp * chartH;
    const expX = xCenter - barWidth - 3;
    const expY = (h - padding) - expHeight;
    ctx.fillStyle = '#0b66a3';
    ctx.fillRect(expX, expY, barWidth, expHeight);

    // Theoretical bar (outline)
    const thHeight = th * chartH;
    const thX = xCenter + 3;
    const thY = (h - padding) - thHeight;
    ctx.strokeStyle = '#0288d1';
    ctx.lineWidth = 2;
    ctx.strokeRect(thX, thY, barWidth, thHeight);

    // Labels under bars
    ctx.fillStyle = '#0c2233';
    ctx.font = '13px Arial';
    ctx.fillText(k, xCenter - 6, h - padding + 18);
  });

  // Legend
  ctx.fillStyle = '#0b66a3';
  ctx.fillRect(w - padding - 170, padding - 30, 12, 12);
  ctx.fillStyle = '#0c2233';
  ctx.fillText('Experimental', w - padding - 150, padding - 20);

  ctx.strokeStyle = '#0288d1';
  ctx.strokeRect(w - padding - 70, padding - 30, 12, 12);
  ctx.fillStyle = '#0c2233';
  ctx.fillText('Theoretical', w - padding - 50, padding - 20);
}

// ----- Boot -----
document.addEventListener('DOMContentLoaded', initState);
