// blood_group.js — interactive demo + progress update

(() => {
  // A random sample is chosen on load for the student to test
  // Sample format: { group: "A"|"B"|"AB"|"O", rh: true|false }
  const samples = [
    {group:"A", rh:true},{group:"A", rh:false},
    {group:"B", rh:true},{group:"B", rh:false},
    {group:"AB", rh:true},{group:"AB", rh:false},
    {group:"O", rh:true},{group:"O", rh:false}
  ];
  let sample = samples[Math.floor(Math.random()*samples.length)];

  // Reaction state
  const reactions = { A:null, B:null, D:null };
  let appliedSample = false;
  let identified = false;

  // DOM refs
  const applyBtn = document.getElementById("applySample");
  const antiA = document.getElementById("antiA");
  const antiB = document.getElementById("antiB");
  const antiD = document.getElementById("antiD");
  const identifyBtn = document.getElementById("identifyBtn");
  const revealBtn = document.getElementById("revealBtn");
  const resetBtn = document.getElementById("resetBtn");
  const markBtn = document.getElementById("markBtn");

  const contentA = document.getElementById("contentA");
  const contentB = document.getElementById("contentB");
  const contentD = document.getElementById("contentD");

  const resultA = document.getElementById("resultA");
  const resultB = document.getElementById("resultB");
  const resultD = document.getElementById("resultD");

  const finalResult = document.getElementById("finalResult");
  const status = document.getElementById("status");

  // Utility to clear well visuals
  function clearWell(wellContent, wellResult){
    wellContent.innerHTML = "";
    wellResult.textContent = "";
  }

  function putBloodInWells(){
    if (appliedSample) return;
    [contentA, contentB, contentD].forEach(c=>{
      let drop = document.createElement("div");
      drop.className = "blood-drop";
      c.appendChild(drop);
    });
    appliedSample = true;
    status.querySelector("ol").style.display = "none";
    status.insertAdjacentHTML("beforeend", "<p><strong>Sample applied.</strong> Now add reagents to the wells.</p>");
    antiA.disabled = false; antiB.disabled = false; antiD.disabled = false;
  }

  function showAgglutination(wellContent){
    // make clump element
    const cl = document.createElement("div");
    cl.className = "clump";
    wellContent.appendChild(cl);
  }

  function addReagent(type){
    if (!appliedSample || reactions[type] !== null) return;
    // determine whether agglutination occurs based on hidden sample
    let reacts = false;
    if (type === "A") reacts = (sample.group === "A" || sample.group === "AB");
    if (type === "B") reacts = (sample.group === "B" || sample.group === "AB");
    if (type === "D") reacts = sample.rh === true;

    // set reaction state
    reactions[type] = reacts;

    // show reagent drop (small pale circle) and then reaction
    let wellContent = type === "A" ? contentA : (type === "B" ? contentB : contentD);
    let wellResult = type === "A" ? resultA : (type === "B" ? resultB : resultD);

    // show reagent pipette droplet (visual)
    const reagentDrop = document.createElement("div");
    reagentDrop.style.width = "20px";
    reagentDrop.style.height = "20px";
    reagentDrop.style.borderRadius = "50%";
    reagentDrop.style.background = "rgba(6,20,60,0.08)";
    reagentDrop.style.position = "absolute";
    reagentDrop.style.left = "50%";
    reagentDrop.style.transform = "translateX(-50%)";
    reagentDrop.style.bottom = "6px";
    wellContent.appendChild(reagentDrop);

    // small delay then show reaction/no reaction
    setTimeout(()=>{
      if (reacts){
        showAgglutination(wellContent);
        wellResult.textContent = "Agglutination observed";
        wellResult.style.color = "#7b2b2b";
      } else {
        wellResult.textContent = "No agglutination";
        wellResult.style.color = "#3b7a3b";
      }
      // after any reagent applied, enable Identify if at least one reagent tested
      identifyBtn.disabled = false;
    }, 650);
  }

  function identifyGroup(){
    if (identified) return;
    // require at least one reagent used (ensure appliedSample true)
    if (!appliedSample){
      finalResult.textContent = "First apply the blood sample to wells, then add reagents.";
      return;
    }

    // Do not show correct result for wells not tested (null) — only use tested wells to deduce if possible.
    // But for demo we will deduce using whatever reagents were applied.
    const A = reactions.A; // true/false/null
    const B = reactions.B;
    const D = reactions.D;

    // Determine group using tested results (prefer fully tested)
    let group = null;
    // If both A and B tested:
    if (A !== null && B !== null) {
      if (A && B) group = "AB";
      else if (A && !B) group = "A";
      else if (!A && B) group = "B";
      else if (!A && !B) group = "O";
    } else {
      // If only A tested:
      if (A !== null) group = A ? "A (or AB)" : "Not A (could be B or O)";
      // If only B tested:
      if (!group && B !== null) group = B ? "B (or AB)" : "Not B (could be A or O)";
    }

    // Rh:
    let rhText = "Rh: not tested";
    if (D !== null) rhText = D ? "Rh positive (+)" : "Rh negative (-)";

    // Compose final answer (if group is ambiguous, clearly show tested results)
    let out = "";
    if (typeof group === "string" && (group === "A" || group === "B" || group === "AB" || group === "O")) {
      out = `Identified: <span style="color:#1b5e20">${group}</span> — ${rhText}`;
    } else {
      // ambiguous/partial
      const parts = [];
      if (A !== null) parts.push(`Anti-A: ${A ? "Agglutination" : "No reaction"}`);
      if (B !== null) parts.push(`Anti-B: ${B ? "Agglutination" : "No reaction"}`);
      if (D !== null) parts.push(`Anti-D: ${D ? "Agglutination" : "No reaction"}`);
      out = `<strong>Partial result</strong>. Observed: <br>${parts.join(" · ")}<br>Use all three reagents to fully identify the group. ${rhText}`;
    }

    // If user tested all three, we can give exact
    if (A !== null && B !== null && D !== null) {
      // compute final precise group
      let precise = "Unknown";
      if (A && B) precise = "AB";
      else if (A && !B) precise = "A";
      else if (!A && B) precise = "B";
      else if (!A && !B) precise = "O";
      precise += D ? "+" : "-";
      out = `✅ <strong>Final identification:</strong> <span style="color:#155724">${precise}</span>`;
    }

    finalResult.innerHTML = out;
    identified = true;
    // enable mark completed if we have at least one tested reagent and identify pressed
    markBtn.disabled = false;
  }

  // Reveal teacher-only sample
  function revealSample(){
    finalResult.innerHTML = `🔎 Hidden sample was: <strong>${sample.group}${sample.rh ? '+' : '-'}</strong>`;
  }

  // Reset everything
  function resetDemo(){
    appliedSample = false; identified = false;
    reactions.A = reactions.B = reactions.D = null;
    [contentA,contentB,contentD].forEach(c => c.innerHTML = "");
    [resultA,resultB,resultD].forEach(r => { r.textContent = ""; r.style.color=""; });
    finalResult.textContent = "Result will appear here after identification.";
    status.querySelector("ol").style.display = "block";
    // re-enable apply, disable reagents/identify/mark
    applyBtn.disabled = false;
    antiA.disabled = antiB.disabled = antiD.disabled = true;
    identifyBtn.disabled = true;
    markBtn.disabled = true;
    // pick a new sample for next run
    sample = samples[Math.floor(Math.random()*samples.length)];
  }

  // Mark as completed — increments completed by 1 (but safe: fetch current then increment)
  async function markCompleted(){
    try{
      markBtn.disabled = true;
      markBtn.textContent = "Marking...";
      // fetch current progress
      const res = await fetch("/progress/8");
      if (!res.ok) throw new Error("Could not get progress");
      const data = await res.json();
      const current = (data && typeof data.completed === "number") ? data.completed : 0;
      const total = (data && typeof data.total === "number") ? data.total : 24;
      // compute new completed but do not exceed total
      const newCompleted = Math.min(total, current + 1);
      // update backend
      const upd = await fetch("/update_progress", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ class: 8, completed: newCompleted })
      });
      if (!upd.ok) throw new Error("Update failed");
      const json = await upd.json();
      markBtn.textContent = "✅ Marked";
      // visual confirm
      finalResult.insertAdjacentHTML("beforeend", "<div style='margin-top:8px;color:#0b6a2a;font-weight:700'>Progress updated.</div>");
      markBtn.disabled = true;
    }catch(err){
      console.error(err);
      markBtn.disabled = false;
      markBtn.textContent = "✅ Mark as Completed";
      alert("Could not update progress — try again.");
    }
  }

  // Attach listeners
  applyBtn.addEventListener("click", () => {
    putBloodInWells();
    applyBtn.disabled = true;
  });
  antiA.addEventListener("click", () => addReagent("A"));
  antiB.addEventListener("click", () => addReagent("B"));
  antiD.addEventListener("click", () => addReagent("D"));
  identifyBtn.addEventListener("click", identifyGroup);
  revealBtn.addEventListener("click", revealSample);
  resetBtn.addEventListener("click", resetDemo);
  markBtn.addEventListener("click", markCompleted);

  // initial state
  resetDemo();

})();
