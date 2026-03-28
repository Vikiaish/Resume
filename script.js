// ---- PARTICLES ----
const container = document.getElementById('particles');
const colors = ['#6366f1', '#818cf8', '#a78bfa', '#c4b5fd'];
for (let i = 0; i < 50; i++) {
  const p = document.createElement('div');
  p.classList.add('particle');
  const size = Math.random() * 5 + 2;
  const color = colors[Math.floor(Math.random() * colors.length)];
  p.style.cssText = `
    width: ${size}px;
    height: ${size}px;
    left: ${Math.random() * 100}%;
    background: ${color};
    animation-duration: ${Math.random() * 18 + 12}s;
    animation-delay: -${Math.random() * 20}s;
    filter: blur(${Math.random() > 0.7 ? 1 : 0}px);
  `;
  container.appendChild(p);
}

// ---- SCROLL REVEAL ----
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
reveals.forEach(el => revealObserver.observe(el));

// ---- NAVBAR SCROLL ----
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ---- HAMBURGER MENU ----
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.innerHTML = navLinks.classList.contains('open')
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// ---- TYPING EFFECT ----
const typingEl = document.querySelector('.typing');
const words = [
  'Product Quality Analyst',
  'Data Enthusiast',
  'Automotive Professional',
  'Continuous Learner',
  'Problem Solver'
];
let wi = 0, ci = 0, deleting = false;

function type() {
  const word = words[wi];
  typingEl.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ci++);

  if (!deleting && ci > word.length) {
    deleting = true;
    setTimeout(type, 1600);
    return;
  }
  if (deleting && ci < 0) {
    deleting = false;
    wi = (wi + 1) % words.length;
    ci = 0;
    setTimeout(type, 400);
    return;
  }
  setTimeout(type, deleting ? 45 : 85);
}
type();

// ---- ACTIVE NAV HIGHLIGHT ----
const sections = document.querySelectorAll('section[id]');
const navAs = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 140) current = s.id;
  });
  navAs.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}, { passive: true });

// ---- SMOOTH TILT ON CARDS ----
document.querySelectorAll('.timeline-card, .project-card, .edu-card, .cert-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(600px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ---- COUNTER ANIMATION (12% rework reduction highlight) ----
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const step = target / 40;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current) + suffix;
    if (current >= target) clearInterval(timer);
  }, 40);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const strong = entry.target.querySelector('strong');
      if (strong && strong.textContent.includes('12%')) {
        strong.textContent = '0%';
        animateCounter(strong, 12, '% reduction in rework');
      }
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.card-points li').forEach(li => {
  if (li.textContent.includes('12%')) statObserver.observe(li);
});
