// Smooth fade-in for showcase images
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll(".gallery-grid img");
  images.forEach((img, index) => {
    img.style.opacity = "0";
    img.style.transform = "translateY(30px)";
    setTimeout(() => {
      img.style.transition = "all 0.8s ease";
      img.style.opacity = "1";
      img.style.transform = "translateY(0)";
    }, index * 250);
  });
});
