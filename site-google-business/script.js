const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.info-card, .step, .audience-card, .check-card, .offer-panel, .price-panel, .faq-list details, .earnings-box').forEach((el) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(18px)';
  el.style.transition = 'opacity .55s ease, transform .55s ease';
  observer.observe(el);
});

document.addEventListener('transitionend', () => {}, false);

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.visible').forEach((el) => {
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  });
});

const style = document.createElement('style');
style.textContent = `.visible{opacity:1 !important; transform:translateY(0) !important;}`;
document.head.appendChild(style);
