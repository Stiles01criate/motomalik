document.querySelectorAll('.btn-shopee').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const card = this.closest('.card');
    const badge = card.querySelector('.badge').textContent;
    console.log('Produto clicado:', badge);
  });
});

const cards = document.querySelectorAll('.card');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

cards.forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
  card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(card);
});
