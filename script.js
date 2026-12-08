const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuButton.textContent = isOpen ? '×' : '☰';
});

navigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    menuButton.textContent = '☰';
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

// Add a gentle pop-up reveal to each major content block as it enters view.
const revealTargets = document.querySelectorAll('.intro-grid, .section-heading, .portfolio-feature, .portfolio-note, .services-top, .service-list > div, .contact-copy, .enquiry-form');
revealTargets.forEach((element, index) => {
  element.classList.add('reveal-on-scroll');
  element.style.transitionDelay = `${(index % 3) * 90}ms`;
});

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach(element => revealObserver.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add('is-visible'));
}

function bookingMessage() {
  const form = new FormData(document.getElementById('enquiry-form'));
  return [
    'Hello Function Unique Pictures, I would like to make a photography booking enquiry.',
    '',
    `Name: ${form.get('name') || 'Not provided'}`,
    `Contact number: ${form.get('phone') || 'Not provided'}`,
    `Enquiry: ${form.get('type') || 'Not specified'}`,
    `Event date: ${form.get('date') || 'Not confirmed'}`,
    `Details: ${form.get('message') || 'I would like to discuss the details.'}`
  ].join('\n');
}

document.getElementById('enquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  const url = `https://wa.me/27786640399?text=${encodeURIComponent(bookingMessage())}`;
  window.open(url, '_blank', 'noopener,noreferrer');
});

// The business email was not supplied yet. Replace this value when the owner confirms it.
const BUSINESS_EMAIL = 'ADD_BUSINESS_EMAIL_HERE';
document.querySelector('.submit-email').addEventListener('click', () => {
  const form = document.getElementById('enquiry-form');
  if (!form.reportValidity()) return;
  if (BUSINESS_EMAIL === 'ADD_BUSINESS_EMAIL_HERE') {
    alert('The business email address has not been added yet. Please use WhatsApp for now, or update BUSINESS_EMAIL in script.js when the owner confirms the email.');
    return;
  }
  const subject = 'Photography booking enquiry - Function Unique Pictures';
  window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bookingMessage())}`;
});
