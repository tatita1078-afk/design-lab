(() => {
  const header = document.querySelector('.site-header');
  const menuButton = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const categoryButtons = [...document.querySelectorAll('.category-link[data-slide]')];
  const heroPhotos = [...document.querySelectorAll('.hero-photo')];
  const progress = document.querySelector('.category-progress');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeSlide = 0;
  let rotation;

  const setSlide = (index) => {
    activeSlide = index;
    categoryButtons.forEach((button, i) => {
      const selected = i === index;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-selected', String(selected));
      heroPhotos[i]?.classList.toggle('is-active', selected);
    });
    const imageLink = document.querySelector('.hero-image');
    const activeCategory = categoryButtons[index]?.textContent.trim();
    if (imageLink && activeCategory) imageLink.setAttribute('aria-label', `Перейти в\u00A0каталог: ${activeCategory}`);
    if (progress) {
      progress.querySelectorAll('i').forEach((segment, i) => segment.classList.toggle('is-active', i === index));
      progress.classList.remove('is-running');
      void progress.offsetWidth;
      progress.classList.add('is-running');
    }
  };

  categoryButtons.forEach((button) => {
    const index = Number(button.dataset.slide);
    button.addEventListener('mouseenter', () => {
      button.classList.add('is-hovered');
      setSlide(index);
      window.clearInterval(rotation);
    });
    button.addEventListener('mouseleave', () => {
      button.classList.remove('is-hovered');
      beginRotation();
    });
    button.addEventListener('focus', () => setSlide(index));
    button.addEventListener('click', () => setSlide(index));
  });

  function beginRotation() {
    window.clearInterval(rotation);
    if (reduceMotion) return;
    rotation = window.setInterval(() => setSlide((activeSlide + 1) % Math.min(heroPhotos.length, 3)), 3000);
  }
  beginRotation();

  const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 18);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  menuButton?.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Открыть меню' : 'Закрыть меню');
    mobileNav?.classList.toggle('is-open', !isOpen);
  });
  mobileNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Открыть меню');
    mobileNav.classList.remove('is-open');
  }));

  const revealNodes = document.querySelectorAll('[data-enter]');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -35px 0px' });
    revealNodes.forEach((node) => revealObserver.observe(node));
  } else revealNodes.forEach((node) => node.classList.add('is-visible'));

  const stepsLayout = document.querySelector('.steps-layout');
  const stepCards = [...document.querySelectorAll('.step-card')];
  if (stepsLayout && stepCards.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      stepsLayout.classList.add('is-static', 'is-complete');
      stepCards.forEach((card) => card.classList.add('is-current'));
    } else {
      const stepObserver = new IntersectionObserver((entries) => {
        const active = entries.filter((entry) => entry.isIntersecting)
          .sort((a, b) => Math.abs(a.boundingClientRect.top + a.boundingClientRect.height / 2 - innerHeight / 2)
            - Math.abs(b.boundingClientRect.top + b.boundingClientRect.height / 2 - innerHeight / 2))[0];
        if (!active) return;
        stepCards.forEach((card) => card.classList.toggle('is-current', card === active.target));
        stepsLayout.classList.toggle('is-complete', active.target === stepCards.at(-1));
      }, { rootMargin: '-40% 0px -40% 0px', threshold: 0 });
      stepCards.forEach((card) => stepObserver.observe(card));
    }
  }

  const productTrack = document.querySelector('.product-track');
  const productArrows = [...document.querySelectorAll('[data-scroll]')];
  const updateProductArrows = () => {
    if (!productTrack) return;
    productArrows.forEach((button) => {
      const direction = Number(button.dataset.scroll);
      button.disabled = direction < 0 ? productTrack.scrollLeft <= 2 : productTrack.scrollLeft + productTrack.clientWidth >= productTrack.scrollWidth - 2;
    });
  };
  productTrack?.addEventListener('scroll', updateProductArrows, { passive: true });
  window.addEventListener('resize', updateProductArrows);
  updateProductArrows();
  document.querySelectorAll('.product-card').forEach((card) => {
    if (!window.matchMedia('(min-width: 1200px)').matches) return;
    card.tabIndex = 0;
    card.addEventListener('click', (event) => {
      if (event.target.closest('a, button')) return;
      window.location.hash = 'contact';
    });
    card.addEventListener('keydown', (event) => {
      if ((event.key === 'Enter' || event.key === ' ') && event.target === card) { event.preventDefault(); window.location.hash = 'contact'; }
    });
  });
  document.querySelectorAll('[data-scroll]').forEach((button) => button.addEventListener('click', () => {
    const track = document.querySelector('.product-track');
    const direction = Number(button.dataset.scroll) || 1;
    track?.scrollBy({ left: direction * Math.min(track.clientWidth * 0.8, 650), behavior: reduceMotion ? 'instant' : 'smooth' });
  }));

  const video = document.querySelector('.banner-video');
  const soundButton = document.querySelector('.sound-toggle');
  soundButton?.addEventListener('click', () => {
    if (!video) return;
    video.muted = !video.muted;
    soundButton.setAttribute('aria-pressed', String(!video.muted));
    soundButton.innerHTML = video.muted ? '<span aria-hidden="true">◖))</span> Включить звук' : '<span aria-hidden="true">◖))</span> Выключить звук';
  });

  const seoSection = document.querySelector('.seo-section');
  const seoButton = document.querySelector('.seo-toggle');
  seoButton?.addEventListener('click', () => {
    const isExpanded = seoSection?.classList.toggle('is-expanded') ?? false;
    seoButton.setAttribute('aria-expanded', String(isExpanded));
    seoButton.firstChild.textContent = isExpanded ? 'Скрыть ' : 'Показать все ';
  });
})();
