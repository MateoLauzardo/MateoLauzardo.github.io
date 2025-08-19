
    // When the page fully loads, add the "visible" class
    window.addEventListener('load', () => {
    document.body.classList.add('visible');
  });
  

//---------------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {

    const counters = document.querySelectorAll(".counter span"); // grabs all counter spans so we can animate 
    const container = document.querySelector(".counters"); //grabs the div which all counters are within

    let activated = false;
    const animationDuration = 85000;

    //The Counting Animation
    function animateCounter(counter) {
      
        const target = parseInt(counter.dataset.count);
        const startTime = performance.now();
        
        const updateCount = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / animationDuration, 1);
            const value = Math.floor(progress * target);
            
            counter.innerText = value;
            
            if (progress < 1) {
                requestAnimationFrame(updateCount);
            }
        };
        requestAnimationFrame(updateCount);
    }


    //Trigger
    function handleScroll() {
        const rect = container.getBoundingClientRect();
        const triggerPoint = window.innerHeight / 1; 
        
        if (rect.top < triggerPoint && rect.bottom > 0 && !activated) {
            counters.forEach(counter => {
                counter.innerText = '0';
                animateCounter(counter);
            });
            activated = true;
        }
    }

    handleScroll();
    
    // Optimized scroll listener
    window.addEventListener('scroll', () => {
        requestAnimationFrame(handleScroll);
    }, { passive: true });

});

//---------------------------------------------------------------



// image2
const images2 = document.querySelector('.images2');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      images2.classList.add('visible'); // triggers your CSS transition
      
    }
  });
}, { threshold: 0.80 }); // 10% of element visible

observer.observe(images2);








// FAQ Accordion Functionality
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        const isOpen = question.classList.contains('active');
        
        // Close all other FAQs
        document.querySelectorAll('.faq-question').forEach(q => {
            if (q !== question) {
                q.classList.remove('active');
                q.nextElementSibling.style.maxHeight = null;
            }
        });
        
        // Toggle current FAQ
        question.classList.toggle('active');
        
        if (!isOpen) {
            answer.style.maxHeight = answer.scrollHeight + 'px';
        } else {
            answer.style.maxHeight = null;
        }
    });
});

// bottom section
document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".animation");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        section.classList.add("visible");
        observer.unobserve(section);
      }
    });
  }, { threshold: 0.5 });

  observer.observe(section);
});



// popup1 slide-in observer
const slideInEl = document.querySelector('.popup1 .slide-in');

if (slideInEl) {
  const popupObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        slideInEl.classList.add('show');   // add .show when visible
      }
    });
  }, { threshold: 0.5 });

  popupObserver.observe(slideInEl);
}

popup1Img.addEventListener("click", () => {
  window.location.href = "secondpage.html";
});