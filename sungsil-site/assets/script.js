
document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
  document.querySelector('.nav')?.classList.toggle('open');
});
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      document.querySelector('.nav')?.classList.remove('open');
    }
  });
});
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    const name = form.querySelector('[name="name"]').value.trim();
    const phone = form.querySelector('[name="phone"]').value.trim();
    const msg = form.querySelector('[name="message"]').value.trim();
    if (!name || !phone || !msg) {
      e.preventDefault();
      alert('이름, 연락처, 문의 내용을 입력해주세요.');
    }
  });
}
