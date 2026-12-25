/* ==========================================================================
   Nitesh Nagar — Portfolio Interactions
   Theme (System / Light / Dark), Filtering, Modal, Spotlight, Drawer & Clock
   ========================================================================== */

(function () {
  'use strict';

  const THEME_KEY = 'nitesh-theme';
  const root = document.documentElement;
  const mediaDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  /* ------------------------------------------------------------------------
     Project Case Data (verified from GitHub repos & resume)
     ------------------------------------------------------------------------ */
  const PROJECTS = {
    tasker: {
      eyebrow: 'Mobile App · Dec 2026',
      title: 'Tasker',
      summary:
        'A cross-platform todo application built for Android and iOS using Expo and React Native with TypeScript. Focused on snappy everyday usability with offline-first local persistence and clean modular components.',
      highlights: [
        'Full CRUD task workflow with inline editing, completion toggling, and deletion confirmation',
        'Persistent offline storage via AsyncStorage so tasks stay intact across sessions',
        'Built on Expo 58, React Native 0.88, React 19, and strict TypeScript 6',
        'Includes expo-glass-effect, Reanimated, and Gesture Handler for native polish'
      ],
      tags: ['React Native', 'Expo 58', 'TypeScript', 'AsyncStorage', 'Expo Router'],
      links: [
        { label: 'View on GitHub', url: 'https://github.com/theniteshnagar/tasker', primary: true }
      ]
    },
    resumer: {
      eyebrow: 'Full-Stack MERN · Oct 2026',
      title: 'Resumer',
      summary:
        'A full-stack MERN resume builder with profession-specific layouts tailored for engineers, teachers, doctors, developers, and other professionals — pairing a React 19 + Vite frontend with a hardened Express 5 + MongoDB API.',
      highlights: [
        'JWT register/login authentication with bcryptjs password hashing and rate limiting',
        'Authenticated resume CRUD with strict ownership checks and Mongoose validation',
        'Dynamic layouts covering personal info, summary, experience, education, projects, and skills',
        'Built-in print and PDF preview for fast export straight from the browser'
      ],
      tags: ['React 19', 'Vite', 'Tailwind CSS', 'Express 5', 'MongoDB', 'JWT'],
      links: [
        { label: 'Live Demo', url: 'https://theniteshnagar.github.io/resumer/', primary: true },
        { label: 'Source Code', url: 'https://github.com/theniteshnagar/resumer', primary: false }
      ]
    },
    'tiles-inventory': {
      eyebrow: 'Client ERP · 2026',
      title: 'Tiles Inventory',
      summary:
        'Production inventory management ERP custom-engineered for tiles showrooms and retailers, simplifying high-volume SKU catalogs, vendor purchasing, customer sales orders, and live stock tracking.',
      highlights: [
        'End-to-end product catalog, purchase order, and sales order lifecycle management',
        'Real-time inventory tracking tailored to tiles showroom operations',
        'Detailed reporting powered by server-side pagination and advanced multi-field filtering',
        'Built with Next.js, Node.js, MongoDB, and Prisma ORM'
      ],
      tags: ['Next.js', 'React', 'Node.js', 'MongoDB', 'Prisma', 'ERP'],
      links: []
    },
    'dsr-pro': {
      eyebrow: 'POS Machine ERP · 2026',
      title: 'DSR Pro',
      summary:
        'A production ERP platform built to manage daily sales receipts, payments, POS machine workflows, and structured financial reporting from one fast, reliable web interface.',
      highlights: [
        'Centralized tracking for receipts, payments, and POS machine transactions',
        'Automated financial report generation replacing error-prone manual spreadsheets',
        'Full-stack architecture built with Next.js, MERN stack, and MongoDB with Prisma',
        'Delivered remotely as part of active freelance ERP engineering work'
      ],
      tags: ['Next.js', 'MERN', 'Node.js', 'MongoDB', 'Prisma', 'POS ERP'],
      links: []
    },
    'dsa-mca1': {
      eyebrow: 'Data Structures & Algorithms · Dec 2026',
      title: 'DSA Using C++',
      summary:
        'Structured C++17 implementations for MCA I practical assignments covering foundational searching, sorting, linear data structures, and binary search trees.',
      highlights: [
        'Assignment 1: Linear/binary search, simple sorts, and advanced sorting algorithms',
        'Assignment 2: Linked lists, array & linked-list stacks, and array & linked-list queues',
        'Assignment 3: Binary Search Tree operations and recursive/iterative tree traversals'
      ],
      tags: ['C++17', 'Data Structures', 'Algorithms', 'MCA I'],
      links: [
        { label: 'View on GitHub', url: 'https://github.com/theniteshnagar/dsa-mca1', primary: true }
      ]
    },
    wallpapers: {
      eyebrow: 'Web App · API Integration',
      title: 'Anime Wallpapers',
      summary:
        'Random high-resolution anime wallpaper discovery app powered by the nekos.best API, featuring minimal UI, fast image preloading, and keyboard-first browsing.',
      highlights: [
        'Fetches high-quality wallpapers across curated categories via nekos.best API',
        'Smart image preloading, one-click download, and fullscreen viewing mode',
        'Keyboard shortcuts and responsive layout across mobile and desktop'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'REST API'],
      links: [
        { label: 'Live Demo', url: 'https://theniteshnagar.github.io/wallpapers/', primary: true },
        { label: 'Source Code', url: 'https://github.com/theniteshnagar/wallpapers', primary: false }
      ]
    },
    calculator: {
      eyebrow: 'Web App · Interactive UI',
      title: 'UWU Calculator',
      summary:
        'A playful, minimal browser calculator focused on tactile interaction, saved light/dark theming, and distraction-free fullscreen calculation.',
      highlights: [
        'Light/dark theme toggle persisted via localStorage',
        'Cursor-aware input for editing anywhere mid-expression',
        'Click the result display to reuse the last calculated answer, plus fullscreen & sound cue'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'localStorage'],
      links: [
        { label: 'Live Demo', url: 'https://theniteshnagar.github.io/calculator/', primary: true },
        { label: 'Source Code', url: 'https://github.com/theniteshnagar/calculator', primary: false }
      ]
    },
    dictionary: {
      eyebrow: 'Web App · Utility',
      title: 'English Dictionary',
      summary:
        'A clean, lightweight English dictionary web app built for fast lookups and comfortable reading across mobile and desktop devices.',
      highlights: [
        'Clean typographic presentation with zero visual clutter',
        'Responsive design built with vanilla HTML, CSS, and JavaScript'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript'],
      links: [
        { label: 'Live Demo', url: 'https://theniteshnagar.github.io/dictionary/', primary: true },
        { label: 'Source Code', url: 'https://github.com/theniteshnagar/dictionary', primary: false }
      ]
    },
    'number-guess': {
      eyebrow: 'Browser Game · 2026',
      title: 'Guess Me',
      summary:
        'A sleek, responsive number guessing game where players find a secret number between 1 and 100 within 10 attempts, guided by smart hints.',
      highlights: [
        '10-attempt challenge mode with directional hints and win/loss audio feedback',
        'Built-in dark and light theme toggle for comfortable play',
        'Lightweight vanilla HTML, CSS, and JavaScript implementation'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Game'],
      links: [
        { label: 'Live Demo', url: 'https://theniteshnagar.github.io/guess-the-number-game/', primary: true },
        { label: 'Source Code', url: 'https://github.com/theniteshnagar/number-guess', primary: false }
      ]
    },
    lofi: {
      eyebrow: 'Web App · Minimal',
      title: 'Lofi Clock',
      summary:
        'A simple, minimal digital clock designed around a calm lofi aesthetic — ideal as a clean desk or second-monitor timepiece.',
      highlights: [
        'Zero-distraction digital clock interface',
        'Pure HTML, CSS, and JavaScript with fast instant loading'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript'],
      links: [
        { label: 'Live Demo', url: 'https://theniteshnagar.github.io/lofi/', primary: true },
        { label: 'Source Code', url: 'https://github.com/theniteshnagar/lofi', primary: false }
      ]
    },
    clock: {
      eyebrow: 'Web App · CSS Craft',
      title: 'Analog Clock',
      summary:
        'Real-time analog and digital timepiece pairing pure CSS styling with smooth JavaScript hand rotation and click-anywhere fullscreen viewing.',
      highlights: [
        'Combined analog dial and digital readout synced in real time',
        'Click anywhere to toggle fullscreen mode'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript'],
      links: [
        { label: 'Live Demo', url: 'https://theniteshnagar.github.io/clock/', primary: true },
        { label: 'Source Code', url: 'https://github.com/theniteshnagar/clock', primary: false }
      ]
    },
    drum: {
      eyebrow: 'Web App · Web Audio',
      title: 'Drum Kit',
      summary:
        'An interactive browser drum kit inspired by JavaScript 30 — play sounds by clicking pads or pressing mapped keyboard keys with instant visual feedback.',
      highlights: [
        'Supports mouse/touch clicks and keyboard triggers (A, S, D, F, J, K, L, ;)',
        'Responsive lit pad animations and a playful easter egg on semicolon (;)'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Audio'],
      links: [
        { label: 'Live Demo', url: 'https://theniteshnagar.github.io/drum/', primary: true },
        { label: 'Source Code', url: 'https://github.com/theniteshnagar/drum', primary: false }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     Toast Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  /* ------------------------------------------------------------------------
     1. 3-Way Theme Switcher (System / Light / Dark)
     ------------------------------------------------------------------------ */
  const themeButtons = document.querySelectorAll('.theme-btn');

  function getSavedThemePref() {
    try {
      const value = localStorage.getItem(THEME_KEY);
      if (value === 'light' || value === 'dark' || value === 'system') return value;
    } catch (_) {
      /* ignore storage errors */
    }
    return 'system';
  }

  function applyTheme(pref, notify) {
    const prefersDark = mediaDark ? mediaDark.matches : false;
    const resolved = pref === 'system' ? (prefersDark ? 'dark' : 'light') : pref;

    root.setAttribute('data-theme', resolved);
    root.setAttribute('data-theme-pref', pref);

    themeButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.themeValue === pref));
    });

    try {
      localStorage.setItem(THEME_KEY, pref);
    } catch (_) {
      /* ignore storage errors */
    }

    if (notify) {
      const label =
        pref === 'system' ? `Theme: Auto (${resolved})` : `Theme: ${pref.charAt(0).toUpperCase() + pref.slice(1)}`;
      showToast(label);
    }
  }

  applyTheme(getSavedThemePref(), false);

  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTheme(btn.dataset.themeValue || 'system', true);
    });
  });

  if (mediaDark) {
    const onSystemChange = () => {
      if (getSavedThemePref() === 'system') {
        applyTheme('system', false);
      }
    };
    if (typeof mediaDark.addEventListener === 'function') {
      mediaDark.addEventListener('change', onSystemChange);
    } else if (typeof mediaDark.addListener === 'function') {
      mediaDark.addListener(onSystemChange);
    }
  }

  /* ------------------------------------------------------------------------
     2. Scroll Header Elevation & Progress Hairline
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const progressBar = document.getElementById('scrollProgress');
  let ticking = false;

  function updateScrollUI() {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

    if (header) header.classList.toggle('scrolled', scrollY > 18);
    if (progressBar) progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    ticking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollUI);
      }
    },
    { passive: true }
  );
  updateScrollUI();

  /* ------------------------------------------------------------------------
     3. Active Section Scroll Spy
     ------------------------------------------------------------------------ */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  if ('IntersectionObserver' in window && sections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((sec) => spyObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     4. Mobile Glass Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileDrawer.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('open');
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.addEventListener('click', (e) => {
      if (e.target === mobileDrawer) setDrawerOpen(false);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860 && mobileDrawer.classList.contains('open')) {
        setDrawerOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Project Category Filtering
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const featuredCards = document.querySelectorAll('#featuredGrid .project-card');
  const archiveCards = document.querySelectorAll('#archiveGrid .archive-card');
  const archiveHeader = document.getElementById('archiveHeader');
  const archiveCount = document.getElementById('archiveCount');
  const archiveEmpty = document.getElementById('archiveEmpty');

  function applyFilter(filter) {
    filterBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.filter === filter));
    });

    let visibleFeatured = 0;
    featuredCards.forEach((card) => {
      const cats = (card.dataset.category || '').split(/\s+/);
      const show = filter === 'all' || cats.includes(filter);
      card.classList.toggle('hidden-item', !show);
      if (show) {
        visibleFeatured += 1;
        card.classList.add('is-visible');
      }
    });

    let visibleArchive = 0;
    archiveCards.forEach((card) => {
      const cats = (card.dataset.category || '').split(/\s+/);
      const show = filter === 'all' || cats.includes(filter);
      card.classList.toggle('hidden-item', !show);
      if (show) {
        visibleArchive += 1;
        card.classList.add('is-visible');
      }
    });

    if (archiveHeader) {
      archiveHeader.style.display = visibleArchive > 0 ? 'flex' : 'none';
    }
    if (archiveCount) {
      archiveCount.textContent = `${visibleArchive} ${visibleArchive === 1 ? 'project' : 'projects'}`;
    }
    if (archiveEmpty) {
      archiveEmpty.classList.toggle('visible', visibleFeatured === 0 && visibleArchive === 0);
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter || 'all'));
  });

  /* ------------------------------------------------------------------------
     6. Project Detail Glass Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('projectModal');
  const modalEyebrow = document.getElementById('modalEyebrow');
  const modalTitle = document.getElementById('modalTitle');
  const modalSummary = document.getElementById('modalSummary');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalTags = document.getElementById('modalTags');
  const modalActions = document.getElementById('modalActions');
  const modalClose = document.getElementById('modalClose');
  let lastTrigger = null;

  function openProjectModal(projectId, trigger) {
    const data = PROJECTS[projectId];
    if (!data || !modal) return;
    lastTrigger = trigger || null;

    modalEyebrow.textContent = data.eyebrow;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;

    modalHighlights.innerHTML = '';
    data.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalTags.innerHTML = '';
    data.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modalActions.innerHTML = '';
    if (data.links.length) {
      data.links.forEach((link) => {
        const a = document.createElement('a');
        a.href = link.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.className = link.primary ? 'btn btn-primary btn-sm' : 'btn btn-glass btn-sm';
        a.textContent = `${link.label} ↗`;
        modalActions.appendChild(a);
      });
    } else {
      const note = document.createElement('span');
      note.className = 'inline-link muted';
      note.textContent = 'Private production system built for client operations.';
      modalActions.appendChild(note);
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (modalClose) modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll('[data-project]').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('[data-stop-modal]')) return;
      openProjectModal(card.dataset.project, card);
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target.closest('[data-stop-modal]')) return;
        e.preventDefault();
        openProjectModal(card.dataset.project, card);
      }
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      setDrawerOpen(false);
    }
  });

  /* ------------------------------------------------------------------------
     7. Copy Email Button
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email || 'theniteshnagar@yahoo.com';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const area = document.createElement('textarea');
          area.value = email;
          area.style.position = 'fixed';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.select();
          document.execCommand('copy');
          document.body.removeChild(area);
        }
        showToast(`Copied ${email}`);
      } catch (_) {
        showToast(email);
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Subtle Cursor-Tracked Glass Spotlight (Desktop Fine Pointer Only)
     ------------------------------------------------------------------------ */
  if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.spotlight').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        el.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. Scroll Reveal Observer (with eager reveal on anchor jumps)
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');

  function revealVisibleInViewport() {
    const thresholdY = window.innerHeight * 1.15;
    revealEls.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < thresholdY && rect.bottom > -100) {
        el.classList.add('is-visible');
      }
    });
  }

  function revealSection(id) {
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    target.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', () => {
      const href = anchor.getAttribute('href');
      if (href && href.length > 1) {
        revealSection(href.slice(1));
      }
    });
  });

  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '120px 0px 120px 0px', threshold: 0.01 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    requestAnimationFrame(revealVisibleInViewport);
    window.addEventListener('scroll', revealVisibleInViewport, { passive: true });
    window.addEventListener('hashchange', () => revealSection(window.location.hash.slice(1)));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     10. Footer Year & Live Jodhpur (IST) Clock
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const localTimeEl = document.getElementById('localTime');
  function updateLocalTime() {
    if (!localTimeEl) return;
    try {
      const formatted = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }).format(new Date());
      localTimeEl.textContent = `IST ${formatted.toUpperCase()}`;
    } catch (_) {
      localTimeEl.textContent = 'IST';
    }
  }
  updateLocalTime();
  setInterval(updateLocalTime, 30000);
})();
