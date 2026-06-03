(() => {
  document.body.classList.add('is-loading');
  window.addEventListener('load', () => {
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-ready');
  });

  const header = document.querySelector('[data-header]');
  const navLinks = [...document.querySelectorAll('.top-nav a, .site-footer nav a')];
  const quickActions = document.querySelector('.quick-actions');
  let lastScrollY = window.scrollY;

  const setHeader = () => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 18);
    if (quickActions) quickActions.classList.toggle('is-visible', y > window.innerHeight * 0.55);
    lastScrollY = y;
  };
  setHeader();
  window.addEventListener('scroll', setHeader, { passive: true });

  const revealItems = document.querySelectorAll('.reveal, .reveal-stagger');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.10, rootMargin: '0px 0px -70px 0px' });
  revealItems.forEach((el) => revealObserver.observe(el));

  const sections = [...document.querySelectorAll('section[id]')];
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute('id');
      document.querySelectorAll('.top-nav a').forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
      });
    });
  }, { threshold: 0.38, rootMargin: '-90px 0px -45% 0px' });
  sections.forEach((section) => sectionObserver.observe(section));

  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href') || '';
      if (!href.startsWith('#')) return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const tabs = document.querySelectorAll('.menu-tab');
  const panels = document.querySelectorAll('.menu-panel');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const id = tab.dataset.tab;
      tabs.forEach((button) => button.classList.toggle('is-active', button === tab));
      panels.forEach((panel) => {
        const isActive = panel.id === id;
        panel.classList.toggle('is-active', isActive);
        if (isActive) {
          panel.querySelectorAll('.dish').forEach((dish, index) => {
            dish.style.transitionDelay = `${Math.min(index * 0.035, 0.34)}s`;
          });
        }
      });
    });
  });

  document.querySelectorAll('.menu-panel.is-active .dish').forEach((dish, index) => {
    dish.style.transitionDelay = `${Math.min(index * 0.035, 0.34)}s`;
  });

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox?.querySelector('img');
  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  document.querySelectorAll('[data-img]').forEach((item) => {
    item.addEventListener('click', () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = item.dataset.img;
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });
  lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox || event.target.classList.contains('lightbox-close')) closeLightbox();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
  });

  const bookingForm = document.getElementById('bookingForm');
  bookingForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(bookingForm);
    const message = [
      'Ciao Mariù, vorrei prenotare un tavolo.',
      `Nome: ${data.get('nome') || ''}`,
      `Telefono: ${data.get('telefono') || ''}`,
      `Data: ${data.get('data') || ''}`,
      `Orario: ${data.get('orario') || ''}`,
      `Persone: ${data.get('persone') || ''}`,
      `Note: ${data.get('note') || 'Nessuna'}`,
    ].join('\n');
    const url = `https://wa.me/393762715119?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
})();
