function heatSubstance(type, beaker) {
  let textBox = document.getElementById("observation-text");
  let flame = beaker.querySelector(".flame");
  let substance = beaker.querySelector(".substance");

  // Reset flame visibility for all
  document.querySelectorAll(".flame").forEach(f => f.classList.add("hidden"));
  document.querySelectorAll(".substance").forEach(s => {
    s.style.opacity = "1";
    s.style.filter = "none";
    s.style.transform = "scale(1)";
  });

  // Show flame
  flame.classList.remove("hidden");

  // Heating effects
  setTimeout(() => {
    if (type === "sugar") {
      substance.style.filter = "brightness(0.2) sepia(1)";
      textBox.innerText = "Sugar: Caramelizes and turns black due to charring (chemical change).";
    }
    else if (type === "wax") {
      substance.style.opacity = "0.2";
      substance.style.transform = "scale(0.7)";
      textBox.innerText = "Wax: Melts on heating (physical change).";
    }
    else if (type === "ammonium") {
      substance.style.opacity = "0";
      textBox.innerText = "Ammonium Chloride: Sublimes directly to vapour (physical change).";
    }
    else if (type === "copper") {
      substance.style.filter = "hue-rotate(180deg) saturate(2)";
      textBox.innerText = "Copper Sulphate: Loses water of crystallization, turns from blue to white (chemical change).";
    }
  }, 1500);

  // Auto-hide flame after 5s
  setTimeout(() => {
    flame.classList.add("hidden");
  }, 5000);
}
