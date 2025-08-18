document.addEventListener('DOMContentLoaded', function() {

    // ---------- FADE IN BODY ----------
    document.body.classList.add('visible');


    // Infinite scroll effect
const container = document.querySelector(".images2");
let scrollAmount = 0;

function autoScroll() {
  scrollAmount += 0.2; // speed
  if (scrollAmount >= container.scrollWidth / 2) {
    scrollAmount = 0; // reset loop
  }
  container.scrollLeft = scrollAmount;
  requestAnimationFrame(autoScroll);
}

// duplicate images for seamless loop
container.innerHTML += container.innerHTML;
autoScroll();
});