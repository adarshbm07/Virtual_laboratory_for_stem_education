function showMicroorganisms() {
  const slide = document.getElementById("slide-view");
  const text = document.getElementById("observation-text");

  if (slide.classList.contains("active")) {
    slide.classList.remove("active");
    setTimeout(() => { slide.style.display = "none"; }, 700); // wait for animation
    text.innerText = "Click the microscope to start observing.";
  } else {
    slide.style.display = "block";
    setTimeout(() => { slide.classList.add("active"); }, 50); // trigger zoom animation
    text.innerText = "🔍 You can see microorganisms magnified and moving in the water sample!";
  }
}
