/**
 * Chaveiro Cláudio 24 Horas BH - Scripts Clone Chaveiro Atual
 */

document.addEventListener('DOMContentLoaded', () => {
  // Menu Mobile Toggle
  const toggleBtn = document.getElementById('caMobileToggle');
  const menuDropdown = document.getElementById('caMobileMenu');

  if (toggleBtn && menuDropdown) {
    toggleBtn.addEventListener('click', () => {
      menuDropdown.classList.toggle('open');
    });

    menuDropdown.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuDropdown.classList.remove('open');
      });
    });
  }

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth'
          });
        }
      }
    });
  });
});
