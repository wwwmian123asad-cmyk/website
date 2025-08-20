// Fade-in effect for gallery
document.addEventListener("DOMContentLoaded", () => {
  const galleryItems = document.querySelectorAll(".gallery-grid img");
  galleryItems.forEach((img, i) => {
    img.style.opacity = "0";
    img.style.transform = "translateY(30px)";
    setTimeout(() => {
      img.style.transition = "all 0.8s ease";
      img.style.opacity = "1";
      img.style.transform = "translateY(0)";
    }, i * 200); // staggered animation
  });
});
