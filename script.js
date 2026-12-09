(() => {
  'use strict';

  /* ========================================================================
     1. Fallback elegante para imagens e vídeo ausentes em ./assets/
     ======================================================================== */
  function markMediaMissing(mediaEl) {
    const frame = mediaEl.closest('.media-frame');
    if (!frame) return;
    mediaEl.style.display = 'none';
    frame.classList.add('is-missing');
  }

  function markMediaLoaded(mediaEl) {
    const frame = mediaEl.closest('.media-frame');
    if (!frame) return;
    mediaEl.style.display = '';
    frame.classList.remove('is-missing');
  }

  function initMediaFallbacks() {
    const images = document.querySelectorAll('.media-frame img');
    images.forEach((img) => {
      img.addEventListener('load', () => markMediaLoaded(img));
      img.addEventListener('error', () => markMediaMissing(img), { once: true });
    });

    const video = document.getElementById('vida-video');
    if (video) {
      const source = video.querySelector('source');
      const handleVideoFail = () => markMediaMissing(video);
      const handleVideoOk = () => markMediaLoaded(video);

      if (source) {
        source.addEventListener('error', handleVideoFail, { once: true });
      }
      video.addEventListener('error', handleVideoFail, { once: true });
      video.addEventListener('loadedmetadata', handleVideoOk, { once: true });
    }

    window.addEventListener('load', () => {
      images.forEach((img) => {
        if (img.complete && img.naturalWidth === 0) {
          markMediaMissing(img);
        } else if (img.complete && img.naturalWidth > 0) {
          markMediaLoaded(img);
        }
      });

      if (video && video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
        markMediaMissing(video);
      }
    });
  }

  /* ========================================================================
     2. Navbar responsiva e destaque de seção ativa
     ======================================================================== */
  function initNavigation() {
    const toggle = document.querySelector('.nav-toggle');
    const menu = document.getElementById('nav-menu');
    const navLinks = Array.from(document.querySelectorAll('.nav-links a'));

    if (toggle && menu) {
      const closeMenu = () => {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Abrir menu de navegação');
      };

      toggle.addEventListener('click', () => {
        const isOpen = menu.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(isOpen));
        toggle.setAttribute(
          'aria-label',
          isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
        );
      });

      navLinks.forEach((link) => {
        link.addEventListener('click', closeMenu);
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && menu.classList.contains('is-open')) {
          closeMenu();
          toggle.focus();
        }
      });
    }

    const sections = navLinks
      .map((link) => {
        const targetId = link.getAttribute('href');
        return targetId && targetId.startsWith('#')
          ? document.querySelector(targetId)
          : null;
      })
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length > 0) {
      const activeObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          });
        },
        {
          rootMargin: '-35% 0px -55% 0px',
          threshold: 0,
        }
      );

      sections.forEach((section) => activeObserver.observe(section));
    }
  }

  /* ========================================================================
     3. Animação de aparição suave ao rolar (IntersectionObserver)
     ======================================================================== */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (elements.length === 0) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const revealElement = (el) => {
      if (el.classList.contains('is-visible')) return;
      const delay = Number(el.dataset.delay || 0);
      if (delay > 0) {
        el.style.transitionDelay = `${delay}ms`;
      }
      el.classList.add('is-visible');
    };

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          revealElement(entry.target);
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.01,
        rootMargin: '40px 0px 40px 0px',
      }
    );

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 40) {
        revealElement(el);
      } else {
        revealObserver.observe(el);
      }
    });
  }

  /* ========================================================================
     4. Lightbox Modal para fotografias
     ======================================================================== */
  function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const prevBtn = lightbox?.querySelector('.lightbox-prev');
    const nextBtn = lightbox?.querySelector('.lightbox-next');

    if (!lightbox || !lightboxImg || !lightboxCaption) return;

    let currentIndex = -1;
    let lastFocusedElement = null;

    const getAvailableItems = () =>
      Array.from(document.querySelectorAll('.media-frame.is-lightboxable'))
        .filter((frame) => !frame.classList.contains('is-missing'))
        .map((frame) => ({
          frame,
          img: frame.querySelector('img'),
        }))
        .filter((item) => item.img && item.img.naturalWidth > 0);

    const updateNavButtons = (items) => {
      const showNav = items.length > 1;
      if (prevBtn) prevBtn.hidden = !showNav;
      if (nextBtn) nextBtn.hidden = !showNav;
    };

    const showAt = (index) => {
      const items = getAvailableItems();
      if (items.length === 0) return;

      currentIndex = (index + items.length) % items.length;
      const { img } = items[currentIndex];
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt || 'Fotografia ampliada';
      lightboxCaption.textContent = img.dataset.caption || img.alt || '';
      updateNavButtons(items);
    };

    const openLightbox = (targetFrame) => {
      const items = getAvailableItems();
      const index = items.findIndex((item) => item.frame === targetFrame);
      if (index === -1) return;

      lastFocusedElement = document.activeElement;
      showAt(index);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lightbox-open');
      lightbox.querySelector('.lightbox-close')?.focus();
    };

    const closeLightbox = () => {
      if (!lightbox.classList.contains('is-open')) return;
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('lightbox-open');
      lightboxImg.src = '';
      currentIndex = -1;
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    };

    document.querySelectorAll('.media-frame.is-lightboxable').forEach((frame) => {
      frame.addEventListener('click', () => {
        if (frame.classList.contains('is-missing')) return;
        openLightbox(frame);
      });

      const zoomBtn = frame.querySelector('.zoom-badge');
      if (zoomBtn) {
        zoomBtn.addEventListener('click', (event) => {
          event.stopPropagation();
          if (!frame.classList.contains('is-missing')) {
            openLightbox(frame);
          }
        });
      }
    });

    lightbox.querySelectorAll('[data-close-lightbox]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });

    prevBtn?.addEventListener('click', () => showAt(currentIndex - 1));
    nextBtn?.addEventListener('click', () => showAt(currentIndex + 1));

    document.addEventListener('keydown', (event) => {
      if (!lightbox.classList.contains('is-open')) return;

      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showAt(currentIndex - 1);
      } else if (event.key === 'ArrowRight') {
        showAt(currentIndex + 1);
      }
    });
  }

  /* ========================================================================
     5. Copiar endereço de e-mail
     ======================================================================== */
  function initCopyEmail() {
    const copyBtn = document.getElementById('copy-email-btn');
    if (!copyBtn) return;

    const labelEl = copyBtn.querySelector('.copy-label');
    const email = copyBtn.dataset.email || 'maximilian.sabrit@acad.espm.br';
    let resetTimer = null;

    const setCopiedState = () => {
      copyBtn.classList.add('is-copied');
      if (labelEl) labelEl.textContent = 'Copiado!';
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        if (labelEl) labelEl.textContent = 'Copiar';
      }, 2200);
    };

    copyBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const tempInput = document.createElement('input');
          tempInput.value = email;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }
        setCopiedState();
      } catch {
        if (labelEl) labelEl.textContent = 'Erro ao copiar';
      }
    });
  }

  /* ========================================================================
     6. Inicialização
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    initMediaFallbacks();
    initNavigation();
    initScrollReveal();
    initLightbox();
    initCopyEmail();
  });
})();
