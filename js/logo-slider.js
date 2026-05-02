const logoSection = document.querySelector(".product-logos");
const logoTrack = document.querySelector(".logo-track");

logoSection.addEventListener("mouseenter", () => {
  logoTrack.style.animationPlayState = "paused";
});

logoSection.addEventListener("mouseleave", () => {
  logoTrack.style.animationPlayState = "running";
});
