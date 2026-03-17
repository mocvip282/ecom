const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
const filters = document.querySelectorAll('.filter');
const products = document.querySelectorAll('.product');

menuBtn?.addEventListener('click', () => menu.classList.toggle('open'));

filters.forEach((btn) => {
  btn.addEventListener('click', () => {
    filters.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const type = btn.dataset.filter;
    products.forEach((card) => {
      const show = type === 'all' || card.dataset.type === type;
      card.style.display = show ? 'block' : 'none';
    });
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
