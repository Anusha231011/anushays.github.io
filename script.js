// Toggle navbar on mobile
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Smooth page transition effect
const links = document.querySelectorAll('a');
for (let link of links) {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (!href.startsWith('http') && !href.startsWith('#')) {
      e.preventDefault();
      document.body.classList.add('fade-out');
      setTimeout(() => {
        window.location.href = href;
      }, 300);
    }
  });
}

// Contact form alert
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thanks for reaching out! Your message has been received 💌');
    form.reset();
  });
}
