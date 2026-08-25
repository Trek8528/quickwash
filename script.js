// ---- Footer year ----
document.getElementById('year').textContent = new Date().getFullYear();

// ---- Mobile nav toggle ----
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile menu after clicking a link, and set active state
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.querySelectorAll('a').forEach(a => a.classList.remove('active'));
    link.classList.add('active');
    navLinks.classList.remove('open');
  });
});

// ---- Smooth scroll for in-page anchors ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId.length > 1) {
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

// ---- Scroll-reveal for "Why Choose" cards ----
const revealItems = document.querySelectorAll('.why-item');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
revealItems.forEach(item => revealObserver.observe(item));

// ---- Pricing plan selection ----
const plans = document.querySelectorAll('.plan');
plans.forEach(plan => {
  const btn = plan.querySelector('.btn-select');
  btn.addEventListener('click', () => {
    plans.forEach(p => p.classList.remove('selected'));
    plan.classList.add('selected');
    const planName = plan.querySelector('h3').textContent;
    showToast(`${planName} selected`);
    // Pre-select matching service isn't guaranteed 1:1, so just scroll to booking form
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ---- Booking form ----
const bookingForm = document.getElementById('bookingForm');
const formStatus = document.getElementById('formStatus');

// Prevent picking a pickup date in the past
const dateInput = document.getElementById('pickupDate');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const date = document.getElementById('pickupDate').value;
  const service = document.getElementById('service').value;

  if (!name || !phone || !date || !service) {
    formStatus.textContent = 'Please fill in all fields before booking.';
    formStatus.className = 'form-status error';
    return;
  }

  const phonePattern = /^[0-9+\-\s()]{7,15}$/;
  if (!phonePattern.test(phone)) {
    formStatus.textContent = 'Please enter a valid phone number.';
    formStatus.className = 'form-status error';
    return;
  }

  formStatus.textContent = `Thanks ${name}! Your ${serviceLabel(service)} pickup is requested for ${formatDate(date)}. We'll call ${phone} to confirm.`;
  formStatus.className = 'form-status success';
  showToast('Pickup requested!');
  bookingForm.reset();
});

function serviceLabel(value) {
  const labels = {
    'wash-fold': 'Wash & Fold',
    'ironing': 'Ironing',
    'dry-cleaning': 'Dry Cleaning',
    'bulk': 'B2B & Bulk'
  };
  return labels[value] || value;
}

function formatDate(isoDate) {
  const d = new Date(isoDate + 'T00:00:00');
  return d.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
}

// ---- Download app button ----
document.getElementById('downloadAppBtn').addEventListener('click', () => {
  showToast('App links coming soon!');
});

// ---- Toast helper ----
let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}
