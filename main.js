
    /* ----------------------
       Entrance animations (logo + nav links + button) with staggered delays
       ---------------------- */
    (function(){
      const root = document.documentElement;
      const logo = document.getElementById('logo');
      const links = document.querySelectorAll('.desktop-menu .nav-link');
      const topBtn = document.getElementById('bookBtnTop');

      // animate logo: zoom-out effect (scale from 1.4 -> 1)
      logo.style.opacity = 0;
      logo.style.transform = 'scale(1.4)';
      logo.style.transition = 'transform 520ms cubic-bezier(.2,.9,.3,1), opacity 520ms';
      window.requestAnimationFrame(()=> {
        setTimeout(()=> { logo.style.opacity = 1; logo.style.transform = 'scale(1)'; }, 150);
      });

      // animate nav links with stagger
      links.forEach((lnk, i) => {
        lnk.style.opacity = 0;
        lnk.style.transform = 'scale(1.25)';
        lnk.style.transition = 'transform 420ms cubic-bezier(.2,.9,.3,1), opacity 420ms';
        setTimeout(()=> {
          lnk.style.opacity = 1;
          lnk.style.transform = 'scale(1)';
        }, 300 + i*80); // stagger each link
      });

      // top button zoom out
      if(topBtn){
        topBtn.style.opacity = 0;
        topBtn.style.transform = 'scale(1.25)';
        topBtn.style.transition = 'transform 420ms cubic-bezier(.2,.9,.3,1), opacity 420ms';
        setTimeout(()=> {
          topBtn.style.opacity = 1;
          topBtn.style.transform = 'scale(1)';
        }, 300 + links.length*80 + 40);
      }
    })();

    //  go to top ===================================
      const goTopBtn = document.getElementById("goTopBtn");

      goTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

    /* ----------------------
       Mobile menu toggle (slide from top to bottom)
       ---------------------- */
    (function(){
      const hamburger = document.getElementById('hamburger');
      const mobileMenu = document.getElementById('mobileMenu');

      function openMenu(){
        mobileMenu.classList.add('open');
        mobileMenu.setAttribute('aria-hidden','false');
        hamburger.setAttribute('aria-expanded','true');
        // trap scroll
        document.body.style.overflow = 'hidden';
      }
      function closeMenu(){
        mobileMenu.classList.remove('open');
        mobileMenu.setAttribute('aria-hidden','true');
        hamburger.setAttribute('aria-expanded','false');
        document.body.style.overflow = '';
      }

      hamburger.addEventListener('click', function(){
        if(mobileMenu.classList.contains('open')) closeMenu();
        else openMenu();
      });

      // close mobile menu when clicking any link
      mobileMenu.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', ()=> closeMenu());
      });

      // close on Escape
      document.addEventListener('keydown', e => {
        if(e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
      });
    })();


// FEATURES SECTION ==================================
// Scroll Reveal for Features Section
const featureCards = document.querySelectorAll('.feature-card');

const revealOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;

    const delay = entry.target.getAttribute('data-delay');
    setTimeout(() => {
      entry.target.classList.add('active');
    }, delay);

    observer.unobserve(entry.target);
  });
}, revealOptions);

featureCards.forEach(card => revealObserver.observe(card));




//ABOUT SECTION ====================== Counter Animation
const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      const counter = entry.target;
      const target = +counter.getAttribute('data-target');
      let count = 0;
      const increment = target / 100;
      const updateCounter = () => {
        count += increment;
        if(count < target){
          counter.textContent = Math.ceil(count);
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target;
        }
      };
      updateCounter();
      counterObserver.unobserve(counter);
    }
  });
}, {threshold: 0.5});
counters.forEach(counter => counterObserver.observe(counter));

// Scroll Animation with Delay
const faders = document.querySelectorAll('[data-delay]');
const appearOptions = { threshold: 0.2, rootMargin: "0px 0px -50px 0px" };

const appearOnScroll = new IntersectionObserver((entries, appearOnScroll) => {
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    const delay = entry.target.getAttribute('data-delay');
    setTimeout(() => {
      entry.target.classList.add('fade-in');
    }, delay);
    appearOnScroll.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => appearOnScroll.observe(fader));


// TOGGLE MENU JS SECTION ==================================
// Toggle Menu
const menuItems = document.querySelectorAll('.menu-item');
const menuLists = document.querySelectorAll('.menu-list');

menuItems.forEach(item => {
  item.addEventListener('click', () => {
    // Activate menu item
    menuItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');

    const target = item.getAttribute('data-menu');

    menuLists.forEach(list => {
      list.classList.remove('active');
      if(list.id === target){
        list.classList.add('active');
        animateMenuItems(list);
      }
    });
  });
});

// Animate menu items with delay
function animateMenuItems(menu) {
  const items = menu.querySelectorAll('.menu-col');
  items.forEach((item, index) => {
    item.classList.remove('show');
    setTimeout(() => {
      item.classList.add('show');
    }, index * 150);
  });
}

// Initial animation
document.addEventListener("DOMContentLoaded", () => {
  const firstMenu = document.querySelector('.menu-list.active');
  animateMenuItems(firstMenu);
});



// Reservation section animations, form behaviour & video modal

document.addEventListener('DOMContentLoaded', () => {

  /* 1) slide-in animations on scroll for left and right columns */
  const animatedEls = document.querySelectorAll('.animate');
  const animObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        const delay = parseInt(entry.target.getAttribute('data-delay') || 0, 10);
        setTimeout(()=> entry.target.classList.add('in-view'), delay);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  animatedEls.forEach(el => animObserver.observe(el));

  /* 2) floating labels: ensure label floats when input has prefilled value (use placeholder=" " in HTML) */
  // No extra JS required because CSS uses :not(:placeholder-shown) and input placeholder is a single space.

  /* 3) Video modal logic */
  const playBtn = document.querySelector('.play-btn');
  const modal = document.getElementById('video-modal');
  const modalIframe = modal.querySelector('iframe');
  const closeBtn = modal.querySelector('.close-video');
  const backdrop = modal.querySelector('.video-backdrop');

  function openVideo(url){
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    modalIframe.src = url + '?autoplay=1&rel=0';
  }
  function closeVideo(){
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    modalIframe.src = '';
  }

  // Attach to all play-buttons (in case you have multiple)
  document.querySelectorAll('.play-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const url = btn.getAttribute('data-video');
      if(url) openVideo(url);
    });
  });

  closeBtn.addEventListener('click', closeVideo);
  backdrop.addEventListener('click', closeVideo);
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeVideo(); });

  /* 4) form submit (demo) */
  const resForm = document.getElementById('reservation-form');
  resForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Basic validation
    if(!resForm.checkValidity()){
      resForm.reportValidity();
      return;
    }
    // Collect values (replace with actual AJAX / backend submission)
    const formData = new FormData(resForm);
    // Demo — show success and clear form
    alert('Reservation request sent! We will contact you soon.');
    resForm.reset();
    // Trigger label float reset - no JS needed: placeholder=" " keeps labels in place
  });

});



// SCROLL ANIMATION TEAM MEMBERS ==========================
// ========================================================
// TEAM SECTION ANIMATION ==========================
// TEAM SECTION ANIMATION ==========================
const scrollElems = document.querySelectorAll(".scroll-anim");

const revealOnScroll = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target); // animate once
    }
  });
};

const observer = new IntersectionObserver(revealOnScroll, { threshold: 0.15 });

// Observe all elements
scrollElems.forEach(el => observer.observe(el));

// Also trigger animation on page load (for visible elements)
window.addEventListener("load", () => {
  scrollElems.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
});
// =========================
// TESTIMONIALS SECTION JS
// =========================

// 1. Swiper setup
const testimonialSwiper = new Swiper('.testimonial-swiper', {
  slidesPerView: 3,
  spaceBetween: 30,
  loop: true,
  autoplay: {
    delay: 3500,
    disableOnInteraction: false,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  breakpoints: {
    0: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 }
  }
});

// 2. Scroll animation for entire section (including title)
const testimonialScrollElems = document.querySelectorAll(".scroll-anim, .main-title");

const testimonialObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      testimonialObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

testimonialScrollElems.forEach(el => testimonialObserver.observe(el));





// =========================
// FOOTER ANIMATION JS
// =========================
const footerScrollElems = document.querySelectorAll(".scroll-anim");
const footerObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      footerObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

footerScrollElems.forEach(el => footerObserver.observe(el));



// =================================================
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".header-content");
  header.style.opacity = "1";
});



// CONTACT SECTION ===========================================
/* ----------------------
   Contact Section Animation
---------------------- */
(function(){
  const elements = document.querySelectorAll('[data-animate]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.2 });

  elements.forEach(el => observer.observe(el));
})();
