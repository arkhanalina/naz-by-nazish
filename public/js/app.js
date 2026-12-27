/**
 * naz by nazish — Architecture & Spatial Design
 * Client-Side JavaScript Application
 */

document.addEventListener('DOMContentLoaded', initApp);

function initApp() {
  initNavigation();
  initHeaderScroll();
  initPortfolioMonograph();
  initFAQAccordion();
  initContactForm();
}

if (document.readyState !== 'loading') {
  initApp();
}

/* ==========================================================================
   Navigation & Page Routing System
   ========================================================================== */
function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link, [data-navigate]');
  const pageViews = document.querySelectorAll('.page-view');
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  function navigateTo(pageId) {
    if (!pageId) return;
    
    // Normalize pageId
    pageId = pageId.replace('#', '');

    // Map legacy pricing hash to services if services view is present
    if (pageId === 'pricing' && document.getElementById('services')) {
      pageId = 'services';
    } else if (pageId === 'services' && !document.getElementById('services') && document.getElementById('pricing')) {
      pageId = 'pricing';
    }

    const targetPage = document.getElementById(pageId) || document.getElementById('home');
    if (!targetPage) return;

    // Update active view
    pageViews.forEach(view => {
      view.classList.remove('active');
    });
    targetPage.classList.add('active');

    // Update active nav link
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
      const linkTarget = link.getAttribute('href')?.replace('#', '').replace('.html', '') || link.getAttribute('data-navigate');
      if (linkTarget === pageId || (pageId === 'services' && linkTarget === 'pricing')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Close mobile menu if open
    if (mobileMenu && mobileMenu.classList.contains('open')) {
      mobileMenu.classList.remove('open');
      if (mobileToggle) mobileToggle.classList.remove('active');
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Dynamic Title based on current language
    window.updateI18nTitles = function() {
      const rawHash = window.location.hash.replace('#', '') || 'home';
      const currentHash = (rawHash === 'pricing' && document.getElementById('services')) ? 'services' : rawHash;
      const lang = localStorage.getItem('naz_lang') || 'en';
      
      const titlesMap = {
        en: {
          home: 'naz by nazish — Architecture & Spatial Design | Ar. Alina Nazish',
          services: 'Architectural Services & Practice — naz by nazish',
          pricing: 'Architectural Services & Practice — naz by nazish',
          portfolio: 'Selected Works & Portfolio — naz by nazish',
          faq: 'Practice & FAQ — naz by nazish',
          contact: 'Inquiry — naz by nazish'
        },
        ar: {
          home: 'ناز باي نزيش — العمارة والتصميم المكاني | المهندسة ألينا نزيش',
          services: 'الخدمات والممارسات المعمارية — ناز باي نزيش',
          pricing: 'الخدمات والممارسات المعمارية — ناز باي نزيش',
          portfolio: 'معرض المشاريع المعمارية — ناز باي نزيش',
          faq: 'المنهجية والأسئلة الشائعة — ناز باي نزيش',
          contact: 'الاستفسارات والتواصل — ناز باي نزيش'
        },
        ru: {
          home: 'naz by nazish — Архитектура и пространственный дизайн | Арх. Алина Назиш',
          services: 'Архитектурные услуги и практика — naz by nazish',
          pricing: 'Архитектурные услуги и практика — naz by nazish',
          portfolio: 'Архитектурное портфолио — naz by nazish',
          faq: 'Практика и FAQ — naz by nazish',
          contact: 'Запрос — naz by nazish'
        }
      };

      const langTitles = titlesMap[lang] || titlesMap.en;
      document.title = langTitles[currentHash] || langTitles.home;
    };

    window.updateI18nTitles();

    // Recalculate open FAQ heights when switching to FAQ page
    if (pageId === 'faq') {
      setTimeout(() => {
        document.querySelectorAll('.faq-item.open').forEach(item => {
          const content = item.querySelector('.faq-content');
          if (content) {
            content.style.maxHeight = (content.scrollHeight > 0 ? content.scrollHeight + 30 : 600) + 'px';
          }
        });
      }, 50);
    }

    // Update URL hash without breaking history
    if (history.pushState) {
      history.pushState(null, null, `#${pageId}`);
    } else {
      location.hash = `#${pageId}`;
    }
  }

  // Bind click events to nav links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      const navTarget = link.getAttribute('data-navigate');

      if (href && href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.replace('#', '');
        navigateTo(targetId);
      } else if (navTarget) {
        e.preventDefault();
        navigateTo(navTarget);
      }
    });
  });

  // Mobile menu toggle
  if (mobileToggle && mobileMenu && !mobileToggle.dataset.listenerAttached) {
    mobileToggle.dataset.listenerAttached = 'true';
    mobileToggle.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = mobileMenu.classList.toggle('open');
      mobileToggle.classList.toggle('active', isOpen);
    });

    document.addEventListener('click', (e) => {
      if (mobileMenu.classList.contains('open') && 
          !mobileMenu.contains(e.target) && 
          !mobileToggle.contains(e.target)) {
        mobileMenu.classList.remove('open');
        mobileToggle.classList.remove('active');
      }
    });
  }

  // Handle initial page load hash
  const initialHash = window.location.hash.replace('#', '');
  if (initialHash && document.getElementById(initialHash)) {
    navigateTo(initialHash);
  } else {
    navigateTo('home');
  }

  // Handle popstate hash changes
  window.addEventListener('popstate', () => {
    const hash = window.location.hash.replace('#', '') || 'home';
    navigateTo(hash);
  });
}

/* ==========================================================================
   Header Scroll State
   ========================================================================== */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* ==========================================================================
   Portfolio Monograph Viewer (PDF Rendered as Seamless Editorial Plates)
   ========================================================================== */
function initPortfolioMonograph() {
  const shell = document.getElementById('portfolioMonograph');
  if (!shell || shell.dataset.initialized === 'true') return;
  shell.dataset.initialized = 'true';

  const totalPages = Math.max(1, parseInt(shell.getAttribute('data-total-pages') || '42', 10));
  const pagesBase = (shell.getAttribute('data-pages-base') || 'public/assets/portfolio').replace(/\/+$/, '');

  const modeBtns = shell.querySelectorAll('[data-mono-mode]');
  const currentPageEl = document.getElementById('monoCurrentPage');
  const totalPagesEl = document.getElementById('monoTotalPages');
  const progressFill = document.getElementById('monoProgressFill');

  const indexToggle = document.getElementById('monoIndexToggle');
  const indexPanel = document.getElementById('monoIndexPanel');
  const indexClose = document.getElementById('monoIndexClose');
  const indexGrid = document.getElementById('monoIndexGrid');
  const expandCurrentBtn = document.getElementById('monoExpandCurrent');

  const scrollFeed = document.getElementById('monoScrollFeed');

  const deckImage = document.getElementById('monoDeckImage');
  const deckFrame = document.getElementById('monoDeckFrame');
  const deckLabel = document.getElementById('monoDeckLabel');
  const deckZoomBtn = document.getElementById('monoDeckZoomBtn');
  const deckPrev = document.getElementById('monoDeckPrev');
  const deckNext = document.getElementById('monoDeckNext');
  const scrubber = document.getElementById('monoScrubber');
  const filmstrip = document.getElementById('monoFilmstrip');

  const lightbox = document.getElementById('monographLightbox');
  const lightboxImg = document.getElementById('monoLightboxImg');
  const lightboxCounter = document.getElementById('monoLightboxCounter');
  const lightboxViewport = document.getElementById('monoLightboxViewport');
  const lightboxZoomBtn = document.getElementById('monoLightboxZoom');
  const lightboxZoomLabel = document.getElementById('monoLightboxZoomLabel');
  const lightboxClose = document.getElementById('monoLightboxClose');
  const lightboxPrev = document.getElementById('monoLightboxPrev');
  const lightboxNext = document.getElementById('monoLightboxNext');

  let currentPage = 1;
  let currentMode = shell.getAttribute('data-mode') || 'scroll';
  let lightboxPage = 1;
  let isZoomed = false;

  const pad = (n) => String(n).padStart(2, '0');
  const pageSrc = (n) => `${pagesBase}/page-${pad(n)}.webp`;
  const thumbSrc = (n) => `${pagesBase}/thumbs/page-${pad(n)}.webp`;

  const getDict = () => {
    const lang = localStorage.getItem('naz_lang') || 'en';
    return (window.translations && window.translations[lang]) || {};
  };

  const sheetWord = () => getDict().mono_sheet || 'Sheet';
  const inspectWord = () => getDict().mono_expand || 'Inspect';
  const formatSheetLabel = (n) => `${sheetWord()} ${pad(n)} / ${pad(totalPages)}`;

  if (totalPagesEl) totalPagesEl.textContent = pad(totalPages);
  if (scrubber) {
    scrubber.max = String(totalPages);
    scrubber.value = '1';
  }

  // Sync sticky toolbar offset directly below the site header
  const syncHeaderHeight = () => {
    const header = document.querySelector('.site-header');
    if (header) {
      const h = Math.round(header.getBoundingClientRect().height);
      if (h > 0) shell.style.setProperty('--site-header-height', `${h}px`);
    }
  };
  syncHeaderHeight();
  window.addEventListener('resize', syncHeaderHeight);

  // Build Continuous Lookbook Feed
  const sheetElements = [];
  if (scrollFeed) {
    const frag = document.createDocumentFragment();
    for (let i = 1; i <= totalPages; i++) {
      const article = document.createElement('article');
      article.className = 'monograph-sheet';
      article.id = `mono-sheet-${i}`;
      article.dataset.page = String(i);

      const frame = document.createElement('div');
      frame.className = 'monograph-sheet-frame loading';
      frame.setAttribute('role', 'button');
      frame.setAttribute('tabindex', '0');
      frame.setAttribute('aria-label', `Open sheet ${i} of ${totalPages} in full view`);

      const img = document.createElement('img');
      img.src = pageSrc(i);
      img.width = 1800;
      img.height = 1273;
      img.alt = `naz by nazish architectural portfolio — sheet ${i} of ${totalPages}`;
      img.loading = i <= 2 ? 'eager' : 'lazy';
      img.decoding = 'async';
      if (i === 1) img.fetchPriority = 'high';
      img.addEventListener('load', () => frame.classList.remove('loading'));
      img.addEventListener('error', () => frame.classList.remove('loading'));

      frame.appendChild(img);

      const meta = document.createElement('div');
      meta.className = 'monograph-sheet-meta';

      const label = document.createElement('span');
      label.className = 'monograph-sheet-label';
      label.dataset.sheetLabel = String(i);
      label.textContent = formatSheetLabel(i);

      const expandBtn = document.createElement('button');
      expandBtn.type = 'button';
      expandBtn.className = 'monograph-expand-btn';
      expandBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg><span data-i18n="mono_expand">${inspectWord()}</span>`;

      const openSheet = () => openLightbox(i);
      frame.addEventListener('click', openSheet);
      frame.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openSheet();
        }
      });
      expandBtn.addEventListener('click', openSheet);

      meta.appendChild(label);
      meta.appendChild(expandBtn);
      article.appendChild(frame);
      article.appendChild(meta);
      frag.appendChild(article);
      sheetElements.push(article);
    }
    scrollFeed.appendChild(frag);
  }

  // Helper to build thumbnail buttons (used by Index Grid & Deck Filmstrip)
  const buildThumbButtons = (container, onPick) => {
    if (!container) return [];
    const btns = [];
    const frag = document.createDocumentFragment();
    for (let i = 1; i <= totalPages; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `monograph-thumb-btn${i === 1 ? ' active' : ''}`;
      btn.dataset.page = String(i);
      btn.setAttribute('aria-label', `Go to sheet ${i}`);

      const img = document.createElement('img');
      img.src = thumbSrc(i);
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = `Sheet ${i} thumbnail`;

      const num = document.createElement('span');
      num.textContent = pad(i);

      btn.appendChild(img);
      btn.appendChild(num);
      btn.addEventListener('click', () => onPick(i));
      frag.appendChild(btn);
      btns.push(btn);
    }
    container.appendChild(frag);
    return btns;
  };

  const indexThumbBtns = buildThumbButtons(indexGrid, (page) => {
    goToPage(page, { scroll: currentMode === 'scroll' });
    setIndexOpen(false);
  });

  const filmstripBtns = buildThumbButtons(filmstrip, (page) => {
    goToPage(page, { scroll: false });
  });

  // Update active UI indicators
  const syncActiveIndicators = (page) => {
    currentPage = Math.min(totalPages, Math.max(1, page));
    if (currentPageEl) currentPageEl.textContent = pad(currentPage);
    if (progressFill) {
      progressFill.style.width = `${((currentPage / totalPages) * 100).toFixed(2)}%`;
    }
    if (scrubber && Number(scrubber.value) !== currentPage) {
      scrubber.value = String(currentPage);
    }
    if (deckPrev) deckPrev.disabled = currentPage <= 1;
    if (deckNext) deckNext.disabled = currentPage >= totalPages;

    indexThumbBtns.forEach((b) => b.classList.toggle('active', Number(b.dataset.page) === currentPage));
    filmstripBtns.forEach((b) => {
      const active = Number(b.dataset.page) === currentPage;
      b.classList.toggle('active', active);
      if (active && currentMode === 'deck' && filmstrip) {
        const left = b.offsetLeft - filmstrip.clientWidth / 2 + b.offsetWidth / 2;
        filmstrip.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
      }
    });
  };

  // Preload adjacent pages for instantaneous Slide Deck & Lightbox navigation
  const preloadPage = (n) => {
    if (n < 1 || n > totalPages) return;
    const img = new Image();
    img.src = pageSrc(n);
  };

  const renderDeckPage = (page) => {
    const p = Math.min(totalPages, Math.max(1, page));
    if (deckImage) {
      deckImage.src = pageSrc(p);
      deckImage.alt = `naz by nazish architectural portfolio — sheet ${p} of ${totalPages}`;
    }
    if (deckLabel) deckLabel.textContent = formatSheetLabel(p);
    preloadPage(p + 1);
    preloadPage(p - 1);
  };

  const goToPage = (page, { scroll = false } = {}) => {
    const p = Math.min(totalPages, Math.max(1, page));
    syncActiveIndicators(p);
    renderDeckPage(p);
    if (scroll && currentMode === 'scroll') {
      const target = document.getElementById(`mono-sheet-${p}`);
      if (target) {
        const headerOffset = parseInt(shell.style.getPropertyValue('--site-header-height') || '90', 10) + 84;
        const y = target.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }
  };

  const setMode = (mode) => {
    currentMode = mode === 'deck' ? 'deck' : 'scroll';
    shell.setAttribute('data-mode', currentMode);
    modeBtns.forEach((btn) => {
      const active = btn.getAttribute('data-mono-mode') === currentMode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (currentMode === 'deck') {
      renderDeckPage(currentPage);
      syncActiveIndicators(currentPage);
    } else {
      const target = document.getElementById(`mono-sheet-${currentPage}`);
      if (target) {
        setTimeout(() => {
          const headerOffset = parseInt(shell.style.getPropertyValue('--site-header-height') || '90', 10) + 84;
          const y = target.getBoundingClientRect().top + window.scrollY - headerOffset;
          window.scrollTo({ top: Math.max(0, y), behavior: 'auto' });
        }, 20);
      }
    }
  };

  const setIndexOpen = (open) => {
    if (!indexPanel || !indexToggle) return;
    indexPanel.classList.toggle('open', open);
    indexToggle.classList.toggle('active', open);
    indexToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  };

  // Mode toggle listeners
  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.getAttribute('data-mono-mode')));
  });

  // Index drawer listeners
  if (indexToggle) {
    indexToggle.addEventListener('click', () => {
      setIndexOpen(!indexPanel.classList.contains('open'));
    });
  }
  if (indexClose) {
    indexClose.addEventListener('click', () => setIndexOpen(false));
  }
  if (expandCurrentBtn) {
    expandCurrentBtn.addEventListener('click', () => openLightbox(currentPage));
  }

  // Deck controls listeners
  if (deckPrev) deckPrev.addEventListener('click', () => goToPage(currentPage - 1));
  if (deckNext) deckNext.addEventListener('click', () => goToPage(currentPage + 1));
  if (scrubber) {
    scrubber.addEventListener('input', (e) => {
      const p = parseInt(e.target.value, 10);
      if (!Number.isNaN(p)) goToPage(p);
    });
  }
  if (deckFrame) {
    deckFrame.addEventListener('click', () => openLightbox(currentPage));
    deckFrame.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(currentPage);
      }
    });
  }
  if (deckZoomBtn) {
    deckZoomBtn.addEventListener('click', () => openLightbox(currentPage));
  }

  // Track current sheet while scrolling Lookbook
  if ('IntersectionObserver' in window && sheetElements.length) {
    const visibleRatios = new Map();
    const observer = new IntersectionObserver((entries) => {
      if (currentMode !== 'scroll') return;
      entries.forEach((entry) => {
        const p = Number(entry.target.dataset.page);
        if (entry.isIntersecting) {
          visibleRatios.set(p, entry.intersectionRatio);
        } else {
          visibleRatios.delete(p);
        }
      });
      if (visibleRatios.size > 0) {
        let bestPage = currentPage;
        let bestRatio = -1;
        visibleRatios.forEach((ratio, p) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestPage = p;
          }
        });
        if (bestPage !== currentPage) syncActiveIndicators(bestPage);
      }
    }, {
      threshold: [0.15, 0.35, 0.6, 0.85],
      rootMargin: '-120px 0px -15% 0px'
    });

    sheetElements.forEach((el) => observer.observe(el));
  }

  // Lightbox Zoom Viewer
  const setZoom = (zoomed) => {
    isZoomed = zoomed;
    if (lightboxViewport) {
      lightboxViewport.classList.toggle('zoomed', isZoomed);
      if (!isZoomed) {
        lightboxViewport.scrollTo({ top: 0, left: 0 });
      }
    }
    if (lightboxZoomLabel) {
      const dict = getDict();
      lightboxZoomLabel.textContent = isZoomed ? (dict.mono_zoom_out || 'Reset') : (dict.mono_zoom_in || 'Zoom');
    }
  };

  const renderLightboxPage = (page) => {
    lightboxPage = Math.min(totalPages, Math.max(1, page));
    if (lightboxImg) {
      lightboxImg.src = pageSrc(lightboxPage);
      lightboxImg.alt = `naz by nazish architectural portfolio — sheet ${lightboxPage} of ${totalPages}`;
    }
    if (lightboxCounter) lightboxCounter.textContent = formatSheetLabel(lightboxPage);
    if (lightboxPrev) lightboxPrev.disabled = lightboxPage <= 1;
    if (lightboxNext) lightboxNext.disabled = lightboxPage >= totalPages;
    setZoom(false);
    preloadPage(lightboxPage + 1);
    preloadPage(lightboxPage - 1);
    syncActiveIndicators(lightboxPage);
    renderDeckPage(lightboxPage);
  };

  const openLightbox = (page) => {
    if (!lightbox) return;
    renderLightboxPage(page);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    setZoom(false);
    document.body.style.overflow = '';
  };

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxZoomBtn) lightboxZoomBtn.addEventListener('click', () => setZoom(!isZoomed));
  if (lightboxImg) lightboxImg.addEventListener('click', () => setZoom(!isZoomed));
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => renderLightboxPage(lightboxPage - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => renderLightboxPage(lightboxPage + 1));
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target === lightboxViewport) closeLightbox();
    });
  }

  // Keyboard navigation (RTL-aware)
  const isPortfolioVisible = () => {
    const pageView = document.getElementById('portfolio');
    if (pageView && pageView.classList.contains('page-view')) {
      return pageView.classList.contains('active');
    }
    return true;
  };

  document.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) {
      return;
    }
    const isLightboxOpen = lightbox && lightbox.classList.contains('open');
    const rtl = document.documentElement.getAttribute('dir') === 'rtl';

    if (isLightboxOpen) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowRight') renderLightboxPage(lightboxPage + (rtl ? -1 : 1));
      else if (e.key === 'ArrowLeft') renderLightboxPage(lightboxPage + (rtl ? 1 : -1));
      else if (e.key === '+' || e.key === '=') setZoom(true);
      else if (e.key === '-') setZoom(false);
      return;
    }

    if (isPortfolioVisible() && currentMode === 'deck') {
      if (e.key === 'ArrowRight') goToPage(currentPage + (rtl ? -1 : 1));
      else if (e.key === 'ArrowLeft') goToPage(currentPage + (rtl ? 1 : -1));
    }
  });

  // Touch swipe navigation on Deck and Lightbox
  const attachSwipe = (el, onPrev, onNext) => {
    if (!el) return;
    let startX = 0;
    let startY = 0;
    el.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    el.addEventListener('touchend', (e) => {
      if (isZoomed && el === lightboxViewport) return;
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      const rtl = document.documentElement.getAttribute('dir') === 'rtl';
      if (dx < 0) (rtl ? onPrev : onNext)();
      else (rtl ? onNext : onPrev)();
    }, { passive: true });
  };

  attachSwipe(deckFrame, () => goToPage(currentPage - 1), () => goToPage(currentPage + 1));
  attachSwipe(lightboxViewport, () => renderLightboxPage(lightboxPage - 1), () => renderLightboxPage(lightboxPage + 1));

  // Keep dynamically generated labels synced with i18n language switches
  window.updateMonographLang = () => {
    shell.querySelectorAll('[data-sheet-label]').forEach((el) => {
      const n = Number(el.dataset.sheetLabel);
      el.textContent = formatSheetLabel(n);
    });
    if (deckLabel) deckLabel.textContent = formatSheetLabel(currentPage);
    if (lightboxCounter) lightboxCounter.textContent = formatSheetLabel(lightboxPage);
    if (lightboxZoomLabel) {
      const dict = getDict();
      lightboxZoomLabel.textContent = isZoomed ? (dict.mono_zoom_out || 'Reset') : (dict.mono_zoom_in || 'Zoom');
    }
    syncHeaderHeight();
  };

  // Initialize state
  syncActiveIndicators(1);
}

/* ==========================================================================
   FAQ Accordion Logic
   ========================================================================== */
function initFAQAccordion() {
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.faq-trigger');
    if (!trigger) return;

    e.preventDefault();
    e.stopPropagation();

    const faqItem = trigger.closest('.faq-item');
    if (!faqItem) return;

    const isOpen = faqItem.classList.contains('open');
    const parentList = faqItem.closest('.faq-list') || document;

    // Close all other items in the same list
    parentList.querySelectorAll('.faq-item').forEach(item => {
      if (item !== faqItem) {
        item.classList.remove('open');
        const otherTrigger = item.querySelector('.faq-trigger');
        if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
        const content = item.querySelector('.faq-content');
        if (content) content.style.maxHeight = null;
      }
    });

    // Toggle selected item
    if (isOpen) {
      faqItem.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
      const content = faqItem.querySelector('.faq-content');
      if (content) content.style.maxHeight = null;
    } else {
      faqItem.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
      const content = faqItem.querySelector('.faq-content');
      if (content) {
        requestAnimationFrame(() => {
          const height = content.scrollHeight;
          content.style.maxHeight = (height > 0 ? height + 30 : 600) + 'px';
        });
      }
    }
  });

  // Calculate height for initially open FAQ items on load
  document.querySelectorAll('.faq-item.open').forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    if (trigger) trigger.setAttribute('aria-expanded', 'true');
    const content = item.querySelector('.faq-content');
    if (content) {
      content.style.maxHeight = (content.scrollHeight > 0 ? content.scrollHeight + 30 : 600) + 'px';
    }
  });
}

/* ==========================================================================
   Architectural Inquiry Form Handler
   ========================================================================== */
function initContactForm() {
  const contactForm = document.getElementById('consultationForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('formName')?.value.trim() || 'Client';
    const phone = document.getElementById('formPhone')?.value.trim() || 'Not specified';
    const userRole = document.getElementById('formUserRole')?.value || 'Private Homeowner';
    const location = document.getElementById('formLocation')?.value || 'Dubai';
    const propType = document.getElementById('formPropType')?.value || 'Residential Architecture';
    const planTier = document.getElementById('formPlanTier')?.value || 'Full Architecture & Spatial Design';
    const notes = document.getElementById('formNotes')?.value.trim() || 'No additional project brief provided.';

    const subject = `Architectural Inquiry: ${name} (${propType})`;
    const body = `Hello Ar. Alina Nazish,

I would like to initiate an inquiry for naz by nazish.

Client Name: ${name}
Client Role: ${userRole}
Phone / WhatsApp: ${phone}
Project Location: ${location}
Project Typology: ${propType}
Services Required: ${planTier}

Project Brief & Details:
${notes}`;

    // Display inline confirmation banner
    let alertBanner = document.getElementById('consultationSuccessBanner');
    if (!alertBanner) {
      alertBanner = document.createElement('div');
      alertBanner.id = 'consultationSuccessBanner';
      alertBanner.style.cssText = 'background: rgba(184, 151, 106, 0.15); border: 1px solid var(--gold-dark); border-radius: 8px; padding: 1.25rem; margin-bottom: 1.5rem; text-align: center; color: var(--text-primary); font-size: 0.95rem; line-height: 1.5;';
      contactForm.parentNode.insertBefore(alertBanner, contactForm);
    }
    const currentLang = localStorage.getItem('naz_lang') || 'en';
    const successMessages = {
      en: 'Thank you for your inquiry! Ar. Alina Nazish will review your project brief and contact you shortly.',
      ar: 'شكراً لاستفسارك! ستقوم المهندسة ألينا نزيش بمراجعة تفاصيل طلبك والتواصل معك قريباً.',
      ru: 'Благодарим за ваш запрос! Арх. Алина Назиш ознакомится с описанием проекта и свяжется с вами в ближайшее время.'
    };
    alertBanner.innerHTML = `<strong>${successMessages[currentLang] || successMessages.en}</strong>`;
    alertBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Launch email client with pre-filled inquiry details
    const mailtoUrl = `mailto:ar.khan.alina@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;

    contactForm.reset();
  });
}
