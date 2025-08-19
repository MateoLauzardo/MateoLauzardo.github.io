document.addEventListener('DOMContentLoaded', function() {

// ---------- FADE IN BODY ----------
document.body.classList.add('visible');





// Infinite scroll effect
const container = document.querySelector(".images2"); //grabs images2 HTML
var scrollAmount = 0;


function autoScroll() {
  scrollAmount += 0.2; // Slowly increases the scroll position
  if (scrollAmount >= container.scrollWidth / 2) {
    scrollAmount = 0; // reset loop
  }
  
  container.scrollLeft = scrollAmount; // Actually moves the scroll
  requestAnimationFrame(autoScroll);  // Creates the animation loop
}

// duplicate images for seamless loop
container.innerHTML += container.innerHTML;
autoScroll();
});