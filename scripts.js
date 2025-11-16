const faqButtons = document.querySelectorAll('[data-faq]');

faqButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    const icon = btn.querySelector('.icon');
    icon.textContent = btn.classList.contains('open') ? '−' : '+';
  });
});
