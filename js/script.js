// Vanilla JS for interactivity & animations
document.addEventListener('DOMContentLoaded', () => {
  const year = new Date().getFullYear();
  const yearElements = document.querySelectorAll('#year, #year2');
  yearElements.forEach(el => el.textContent = year);

  const todayElement = document.getElementById('today');
  if (todayElement) {
    todayElement.textContent = new Date().toLocaleDateString('en-GB');
  }

  // Smooth scroll for contact link
  const contactLink = document.querySelector('a[href="#contact"]');
  if (contactLink) {
    contactLink.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById('contact');
      if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    });
  }

  // Intersection Observer for fade-in animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  const animatedElements = document.querySelectorAll('.section, .hero > div, .contact-card');
  animatedElements.forEach(el => {
    el.classList.add('fade-in-section');
    observer.observe(el);
  });
});
