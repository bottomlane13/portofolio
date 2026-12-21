/* SIDIQP13 WEBSITE SETTINGS
   1) Replace CONTACT_EMAIL with the email address you want to receive inquiries at.
   2) Update SOCIAL_LINKS if your public profile URLs change.
*/
const SITE_SETTINGS = {
  CONTACT_EMAIL: "YOUR_EMAIL@example.com",
  INSTAGRAM_URL: "https://www.instagram.com/sidiqprasetyo.13/"
};

document.addEventListener('DOMContentLoaded', () => {
  // Current year in sidebar and footer.
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  // Mobile navigation.
  const menuToggle = document.querySelector('.menu-toggle');
  const sidebar = document.querySelector('.sidebar');
  const navLinks = [...document.querySelectorAll('.nav-link')];

  const closeMenu = () => {
    sidebar?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation');
    document.body.classList.remove('menu-open');
  };

  menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    sidebar?.classList.toggle('open', !isOpen);
    document.body.classList.toggle('menu-open', !isOpen);
  });

  navLinks.forEach((link) => link.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => {
    if (window.innerWidth > 820) closeMenu();
  });

  // Highlight the navigation link for the section currently in view.
  const sections = [...document.querySelectorAll('main section[id]')];
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: '-38% 0px -52% 0px', threshold: 0 });
    sections.forEach((section) => navObserver.observe(section));
  }

  // Portfolio category filters.
  const filterButtons = [...document.querySelectorAll('.filter-button')];
  const workCards = [...document.querySelectorAll('.work-card')];
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((item) => item.classList.toggle('active', item === button));
      workCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.hidden = !show;
      });
    });
  });

  // Scroll reveal for section content.
  const revealTargets = document.querySelectorAll('.section-heading, .about-grid, .services-intro, .service-item, .portfolio-top, .work-card, .premade-intro, .premade-card, .process-heading, .process-grid article, .contact-grid');
  revealTargets.forEach((element) => element.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealTargets.forEach((element) => revealObserver.observe(element));
  } else {
    revealTargets.forEach((element) => element.classList.add('visible'));
  }

  // Commission form: create a pre-filled email. No server or third-party form service is required.
  const form = document.getElementById('commission-form');
  const formNote = document.getElementById('form-note');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    if (!SITE_SETTINGS.CONTACT_EMAIL || SITE_SETTINGS.CONTACT_EMAIL.includes('YOUR_EMAIL')) {
      if (formNote) {
        formNote.textContent = 'Before using the form, open assets/js/main.js and replace YOUR_EMAIL@example.com with your real contact email address.';
        formNote.classList.add('warning');
      }
      return;
    }

    const data = new FormData(form);
    const value = (key) => String(data.get(key) || '').trim();
    const subject = `Project inquiry — ${value('band') || value('name') || 'New project'}`;
    const body = [
      `Name: ${value('name')}`,
      `Email: ${value('email')}`,
      `Band / Artist / Label: ${value('band') || 'Not specified'}`,
      `Project type: ${value('project')}`,
      `Album / Project title: ${value('title') || 'Not specified'}`,
      `Music / Project link: ${value('link') || 'Not provided'}`,
      '',
      'Project details:',
      value('details')
    ].join('\n');

    const mailto = `mailto:${SITE_SETTINGS.CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    if (formNote) {
      formNote.textContent = 'Your email app should open with the brief filled in. Review it and press Send to submit your inquiry.';
      formNote.classList.remove('warning');
    }
  });
});

// Clickable pre-made art cards using data-href (skips nested links/buttons).
document.addEventListener('click', (event) => {
  const card = event.target.closest('.premade-card[data-href]');
  if (!card || event.target.closest('a, button')) return;
  window.location.href = card.dataset.href;
});
