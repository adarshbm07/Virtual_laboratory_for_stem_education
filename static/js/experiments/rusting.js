function showResult(jar) {
  let textBox = document.getElementById("observation-text");

  // Reset all jars
  document.querySelectorAll(".jar").forEach(j => {
    j.classList.remove("rust-light", "rust-heavy", "no-rust");
  });

  if (jar === "A") {
    document.getElementById("jarA").classList.add("no-rust");
    textBox.innerText = "Jar A: No rusting. Dry air does not cause rusting.";
  }
  else if (jar === "B") {
    document.getElementById("jarB").classList.add("rust-light");
    textBox.innerText = "Jar B: Slight rusting occurs due to water and oxygen.";
  }
  else if (jar === "C") {
    document.getElementById("jarC").classList.add("rust-heavy");
    textBox.innerText = "Jar C: Heavy rusting due to salt water accelerating corrosion.";
  }
  else if (jar === "D") {
    document.getElementById("jarD").classList.add("no-rust");
    textBox.innerText = "Jar D: No rusting. Oil coating prevents contact with air and water.";
  }
}
