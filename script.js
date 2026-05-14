const nav = document.getElementById('site-nav');
const toggle = document.querySelector('.menu-toggle');
const themeBtn = document.getElementById('themeBtn');
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

themeBtn?.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeBtn.textContent = document.body.classList.contains('dark')
    ? 'Light Mode'
    : 'Toggle Dark Mode';
});

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    formMsg.textContent = 'Please fill out all fields before submitting.';
    formMsg.style.color = '#dc2626';
    return;
  }

  formMsg.textContent = 'Thanks! Your message has been sent successfully.';
  formMsg.style.color = '#16a34a';
  form.reset();
});