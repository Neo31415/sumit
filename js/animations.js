// Shared viewport and reveal animations. No wedding content is hardcoded here.
export function initViewportHeight() {
  const setVh = () => document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`);
  setVh();
  window.addEventListener('resize', setVh);
  window.addEventListener('orientationchange', setVh);
  window.visualViewport?.addEventListener('resize', setVh);
}

export function initPetals() {
  const layer = document.getElementById('introPetals');
  if (!layer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colors = ['petal-marigold', 'petal-brass', 'petal-rose'];
  const count = window.innerWidth < 640 ? 22 : 32;
  for (let i = 0; i < count; i++) {
    const petal = document.createElement('span');
    const size = 9 + Math.random() * 10;
    const duration = 9 + Math.random() * 8;
    petal.className = `petal ${colors[Math.floor(Math.random() * colors.length)]}`;
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.width = `${size}px`;
    petal.style.height = `${size * 0.85}px`;
    petal.style.animationDuration = `${duration}s`;
    petal.style.animationDelay = `${-(Math.random() * duration)}s`;
    petal.style.setProperty('--drift', `${Math.round((Math.random() - 0.5) * 220)}px`);
    petal.style.setProperty('--spin', `${Math.round(180 + Math.random() * 360)}deg`);
    petal.style.opacity = String(0.6 + Math.random() * 0.35);
    layer.appendChild(petal);
  }
}

export function initScrollReveal() {
  const sections = document.querySelectorAll('.js-parallax-section');
  if (!('IntersectionObserver' in window)) {
    sections.forEach((section) => section.classList.add('in-view'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('in-view');
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -10% 0px' });
  sections.forEach((section) => observer.observe(section));
}
