// main.js
// Handles scroll reveal and general UI interactions

document.addEventListener("DOMContentLoaded", () => {

  // --- Scroll fade-in ---
  const fadeEls = document.querySelectorAll(
    ".step, .impact-card, .score-card, .stack-item, .scenario, .stat-item"
  );

  fadeEls.forEach(el => el.classList.add("fade-in"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  fadeEls.forEach(el => observer.observe(el));

  // --- Demo: allow Enter key to trigger classify ---
  const demoInput = document.getElementById("demoInput");
  if (demoInput) {
    demoInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        classifyDemo();
      }
    });
  }

});
