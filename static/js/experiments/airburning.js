document.addEventListener("DOMContentLoaded", () => {
  const flame = document.querySelector(".flame");
  const result = document.getElementById("result");
  const buttons = document.querySelectorAll(".cover-btn");
  const markBtn = document.getElementById("markCompleteBtn");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const type = btn.getAttribute("data-type");

      if (type === "glass") {
        flame.style.display = "none";
        result.textContent = "❌ The flame went out because oxygen was cut off!";
        result.style.color = "red";
      } else {
        flame.style.display = "block";
        result.textContent = "✅ The flame continues to burn in open air.";
        result.style.color = "green";
      }

      // Enable completion button
      markBtn.disabled = false;
    });
  });
});
