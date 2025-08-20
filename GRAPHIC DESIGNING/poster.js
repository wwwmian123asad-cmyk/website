// Smooth fade-in animation for poster showcase
document.addEventListener("DOMContentLoaded", () => {
  const posters = document.querySelectorAll(".gallery-grid img");
  posters.forEach((poster, index) => {
    poster.style.opacity = "0";
    poster.style.transform = "scale(0.9)";
    setTimeout(() => {
      poster.style.transition = "all 0.8s ease";
      poster.style.opacity = "1";
      poster.style.transform = "scale(1)";
    }, index * 300);
  });
});
