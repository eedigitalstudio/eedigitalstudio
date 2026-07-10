/* ============================================
   MOBILE NAV TOGGLE
   ============================================ */
const navToggle = document.getElementById('navToggle');
const mobilePanel = document.getElementById('mobilePanel');

navToggle.addEventListener('click', () => {
  const isOpen = navToggle.classList.toggle('active');
  mobilePanel.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

// Close mobile panel when a link is clicked
mobilePanel.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    mobilePanel.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ============================================
   SCROLL REVEAL ANIMATION (staggered via CSS var)
   ============================================ */
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => observer.observe(el));

/* ============================================
   HERO PARALLAX (subtle, desktop pointer only)
   ============================================ */
const heroVisual = document.getElementById('heroVisual');
const heroFrame = document.getElementById('heroFrame');
const cardPalette = document.getElementById('cardPalette');
const cardGrowth = document.getElementById('cardGrowth');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

if (heroVisual && !prefersReducedMotion && hasFinePointer) {
  let ticking = false;
  let lastEvent = null;

  const applyParallax = () => {
    const rect = heroVisual.getBoundingClientRect();
    const relX = (lastEvent.clientX - rect.left) / rect.width - 0.5;
    const relY = (lastEvent.clientY - rect.top) / rect.height - 0.5;

    heroFrame.style.transform = `translate3d(${relX * 10}px, ${relY * 10}px, 0)`;
    cardPalette.style.transform = `translate3d(${relX * 22}px, ${relY * 22}px, 0)`;
    cardGrowth.style.transform = `translate3d(${relX * -18}px, ${relY * -18}px, 0)`;
    ticking = false;
  };

  heroVisual.addEventListener('mousemove', (e) => {
    lastEvent = e;
    if (!ticking) {
      requestAnimationFrame(applyParallax);
      ticking = true;
    }
  });

  heroVisual.addEventListener('mouseleave', () => {
    heroFrame.style.transform = 'translate3d(0,0,0)';
    cardPalette.style.transform = 'translate3d(0,0,0)';
    cardGrowth.style.transform = 'translate3d(0,0,0)';
  });
}

/* ============================================
   BOOKING FORM SUBMIT (FormSubmit.co)
   ============================================ */
const bookingForm = document.getElementById('bookingForm');
const bookingWrap = document.getElementById('bookingWrap');
const formNote = document.getElementById('formNote');
const submitBtn = document.getElementById('submitBtn');
const submitLabel = submitBtn.querySelector('.btn-label');
const sendAnotherBtn = document.getElementById('sendAnother');

bookingForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  bookingForm.classList.add('attempted');

  if (!bookingForm.checkValidity()) {
    formNote.classList.add('error');
    formNote.textContent = 'Please fill in the required fields highlighted above.';
    return;
  }

  submitBtn.disabled = true;
  submitBtn.classList.add('is-loading');
  submitLabel.textContent = 'Sending...';
  formNote.classList.remove('error');
  formNote.textContent = 'Sending your enquiry...';

  try {
    const formData = new FormData(bookingForm);
    const response = await fetch(bookingForm.action, {
      method: 'POST',
      body: formData,
      headers: { Accept: 'application/json' }
    });

    if (!response.ok) throw new Error('Network response was not ok');

    // Show success state and clear the form
    bookingWrap.classList.add('sent');
    bookingForm.reset();
    bookingForm.classList.remove('attempted');
  } catch (err) {
    formNote.classList.add('error');
    formNote.textContent = "Something went wrong sending that — please email us directly at eedigitalstudio@gmail.com.";
  } finally {
    submitBtn.disabled = false;
    submitBtn.classList.remove('is-loading');
    submitLabel.textContent = 'Start My Project';
  }
});

// Let the person submit another enquiry without reloading the page
sendAnotherBtn.addEventListener('click', () => {
  bookingWrap.classList.remove('sent');
  formNote.classList.remove('error');
  formNote.textContent = "We'll reply by email within one business day.";
});