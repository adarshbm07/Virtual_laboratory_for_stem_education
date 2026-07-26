function startSeparation(method) {
  const box = document.getElementById("animation-box");
  const animText = document.getElementById("animation-text");
  const result = document.getElementById("observation-text");

  // Clear previous
  box.innerHTML = "";

  if (method === "sedimentation") {
    animText.innerText = "";
    for (let i = 0; i < 12; i++) {
      let particle = document.createElement("div");
      particle.classList.add("particle");
      particle.style.left = Math.random() * 90 + "%";
      particle.style.animationDelay = (Math.random() * 2) + "s";
      box.appendChild(particle);
    }
    result.innerText = "Sedimentation: Heavier particles settle at the bottom of the container.";
  }

  else if (method === "filtration") {
    animText.innerText = "";
    for (let i = 0; i < 15; i++) {
      let drop = document.createElement("div");
      drop.classList.add("drop");
      drop.style.left = Math.random() * 90 + "%";
      drop.style.animationDelay = (Math.random() * 2) + "s";
      box.appendChild(drop);
    }
    result.innerText = "Filtration: Solid particles are trapped, while liquid passes through the filter.";
  }

  else if (method === "decantation") {
    animText.innerText = "";
    let liquid = document.createElement("div");
    liquid.classList.add("liquid");
    box.appendChild(liquid);
    result.innerText = "Decantation: Clear liquid is poured off from the top, leaving sediment behind.";
  }
}
