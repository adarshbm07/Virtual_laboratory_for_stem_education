function startRespiration() {
  const bubbleContainer = document.getElementById("bubbles");
  const limewater = document.getElementById("limewater");
  const text = document.getElementById("observation-text");

  // Clear old bubbles
  bubbleContainer.innerHTML = "";

  // Generate bubbles
  for (let i = 0; i < 10; i++) {
    let bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.style.left = `${40 + Math.random() * 40}%`;
    bubble.style.animationDuration = `${2 + Math.random() * 2}s`;
    bubble.style.animationDelay = `${Math.random()}s`;
    bubbleContainer.appendChild(bubble);
  }

  // After few seconds, limewater turns milky
  setTimeout(() => {
    limewater.classList.add("milky");
    limewater.textContent = "Milky Limewater (CO₂ present)";
    text.innerText = "The germinating seeds respire, releasing CO₂, which turns limewater milky.";
  }, 3000);
}
