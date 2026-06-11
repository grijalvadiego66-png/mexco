const navbar   = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

hamburger.addEventListener('click', () => {
  const links = document.querySelector('.nav-links');
  links.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.remove('open');
  });
});

const heroImg = document.querySelector('.hero-img');
if (heroImg) {
  // Si la imagen cargó antes del script
  if (heroImg.complete) {
    heroImg.classList.add('loaded');
  } else {
    heroImg.addEventListener('load', () => heroImg.classList.add('loaded'));
  }
}
const heroMedia = document.querySelector('.hero-media');
window.addEventListener('scroll', () => {
  if (!heroMedia) return;
  const y = window.scrollY;
  heroMedia.style.transform = `translateY(${y * 0.3}px)`;
}, { passive: true });
const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

revealEls.forEach(el => revealObs.observe(el));

function animateCounter(el, target, duration = 1800) {
  let start = null;
  const step = (ts) => {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    // Ease out cubic
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString();
  };
  requestAnimationFrame(step);
}

const counterEls = document.querySelectorAll('.big-num[data-target]');

const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      animateCounter(el, parseInt(el.dataset.target));
      counterObs.unobserve(el);
    }
  });
}, { threshold: 0.5 });

counterEls.forEach(el => counterObs.observe(el));
document.querySelectorAll('.food-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - .5) * 8;
    const y = ((e.clientY - rect.top)  / rect.height - .5) * 8;
    card.style.transform = `translateY(-6px) perspective(600px) rotateY(${x}deg) rotateX(${-y}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

document.querySelectorAll('.dest-main, .dest-small').forEach(dest => {
  dest.addEventListener('mousemove', (e) => {
    const rect = dest.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    dest.style.setProperty('--mx', `${x}px`);
    dest.style.setProperty('--my', `${y}px`);
  });
});

const sections = document.querySelectorAll('section[id]');
const navAs    = document.querySelectorAll('.nav-links a');

const sectionObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAs.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObs.observe(s));
const style = document.createElement('style');
style.textContent = `.nav-links a.active { color: #fff !important; }
.nav-links a.active::after { width: 100% !important; }`;
document.head.appendChild(style);

window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.hero .reveal-up').forEach((el, i) => {
    el.style.setProperty('--delay', `${i * 0.18}s`);
    setTimeout(() => el.classList.add('revealed'), 200 + i * 180);
  });
});