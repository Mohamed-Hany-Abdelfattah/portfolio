/**
 * ============================================================================
 * MOHAMED HANY — PORTFOLIO CLIENT JAVASCRIPT
 * Features: Dark/Light Mode, Mobile Navigation, Scroll-Spy, Scroll Reveals,
 * Form Validation, Back-To-Top Controller
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --------------------------------------------------------------------------
  // 0. IMAGE FORMAT: SERVE THE .webp TWINS, KEEP ORIGINALS AS FALLBACK
  // --------------------------------------------------------------------------
  // Static <img> tags pick up their .webp through <picture>. These loaders
  // build the URL in JS instead, so the same swap happens here - and if a
  // .webp ever fails to load we quietly retry the original PNG/JPEG.
  const rasterExt = /\.(?:png|jpe?g)(?=$|[?#])/i;

  const webpSupported = (() => {
    try {
      return document.createElement('canvas')
        .toDataURL('image/webp').indexOf('data:image/webp') === 0;
    } catch (err) {
      return false;
    }
  })();

  const prefersWebp = (src) => (
    webpSupported && rasterExt.test(src)
      ? src.replace(rasterExt, '.webp')
      : src
  );

  // stop retrying once the original has already been attempted
  const retryOriginal = (img, original) => {
    if (img.getAttribute('src') !== original) img.src = original;
  };

  // --------------------------------------------------------------------------
  // 1. THEME TOGGLE CONTROLLER (DEFAULT: DARK MODE)
  // --------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById('themeToggle');
  const rootElement = document.documentElement;

  // Retrieve saved theme or default to 'dark'
  const savedTheme = localStorage.getItem('mh_portfolio_theme') || 'dark';
  applyTheme(savedTheme);

  function applyTheme(theme) {
    rootElement.setAttribute('data-theme', theme);
    localStorage.setItem('mh_portfolio_theme', theme);
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      );
      themeToggleBtn.setAttribute(
        'title',
        theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'
      );
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = rootElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
    });
  }

  // --------------------------------------------------------------------------
  // 2. MOBILE NAVIGATION DRAWER
  // --------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function openMobileMenu() {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileMenuBtn.classList.add('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'true');
    mobileDrawer.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }

  function closeMobileMenu() {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileMenuBtn.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = mobileMenuBtn.classList.contains('open');
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  // Close mobile drawer when clicking any nav link
  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  // Close mobile drawer when clicking outside
  document.addEventListener('click', (event) => {
    if (
      mobileDrawer &&
      mobileDrawer.classList.contains('open') &&
      !mobileDrawer.contains(event.target) &&
      !mobileMenuBtn.contains(event.target)
    ) {
      closeMobileMenu();
    }
  });

  // Close mobile drawer on Escape key
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('open')) {
      closeMobileMenu();
    }
  });

  // --------------------------------------------------------------------------
  // 3. STICKY HEADER SCROLL EFFECT
  // --------------------------------------------------------------------------
  const siteHeader = document.getElementById('siteHeader');

  function handleHeaderScroll() {
    if (!siteHeader) return;
    if (window.scrollY > 20) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // --------------------------------------------------------------------------
  // 4. SCROLL-SPY ACTIVE NAVIGATION STATE
  // --------------------------------------------------------------------------
  const navSections = document.querySelectorAll('section[id]');
  const desktopLinks = document.querySelectorAll('.desktop-nav .nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-nav .mobile-nav-link');

  function updateActiveNavLink() {
    const scrollPosition = window.scrollY + 120; // Header offset buffer

    navSections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        // Desktop links
        desktopLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });

        // Mobile links
        mobileLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });
  updateActiveNavLink();

  // --------------------------------------------------------------------------
  // 5. VIEWPORT SCROLL REVEAL ANIMATION (INTERSECTION OBSERVER)
  // --------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Trigger once
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.12,
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback for older browsers
    revealElements.forEach((el) => el.classList.add('active'));
  }

  // --------------------------------------------------------------------------
  // 6. BACK TO TOP BUTTON
  // --------------------------------------------------------------------------
  const backToTopBtn = document.getElementById('backToTopBtn');

  function handleBackToTopVisibility() {
    if (!backToTopBtn) return;
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', handleBackToTopVisibility, { passive: true });
  handleBackToTopVisibility();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    });
  }

  // --------------------------------------------------------------------------
  // 6.1 HERO TYPEWRITER EFFECT (ROTATING ROLES)
  // --------------------------------------------------------------------------
  const typedRoleEl = document.getElementById('typedRole');

  if (typedRoleEl) {
    const roles = [
      'Data Analyst',
      'Cloud Computing',
      'SQL & Power BI Developer',
      'AWS Cloud Foundations',
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeTick() {
      const currentRole = roles[roleIndex];
      if (!isDeleting) {
        charIndex += 1;
        typedRoleEl.textContent = currentRole.slice(0, charIndex);
        if (charIndex === currentRole.length) {
          isDeleting = true;
          setTimeout(typeTick, 1800);
          return;
        }
        setTimeout(typeTick, 70);
      } else {
        charIndex -= 1;
        typedRoleEl.textContent = currentRole.slice(0, charIndex);
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(typeTick, 350);
          return;
        }
        setTimeout(typeTick, 38);
      }
    }

    typeTick();
  }

  // --------------------------------------------------------------------------
  // 6.2 ANIMATED STAT COUNTERS (FIRST IMPRESSION NUMBERS)
  // --------------------------------------------------------------------------
  // --------------------------------------------------------------------------
  // 7. CLIENT-SIDE CONTACT FORM VALIDATION & HANDLING
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contactForm');
  const nameInput = document.getElementById('userName');
  const emailInput = document.getElementById('userEmail');
  const subjectInput = document.getElementById('userSubject');
  const messageInput = document.getElementById('userMessage');
  const successNotice = document.getElementById('formSuccessNotice');
  const submitBtn = document.getElementById('submitBtn');

  // Error label elements
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const subjectError = document.getElementById('subjectError');
  const messageError = document.getElementById('messageError');

  function isValidEmail(email) {
    // RFC 5322 compatible email regex standard
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  function clearErrors() {
    const inputs = [nameInput, emailInput, subjectInput, messageInput];
    const errors = [nameError, emailError, subjectError, messageError];

    inputs.forEach((input) => {
      if (input) input.classList.remove('input-error');
    });

    errors.forEach((err) => {
      if (err) err.textContent = '';
    });
  }

  if (contactForm) {
    // Real-time input error removal on typing
    [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
      if (input) {
        input.addEventListener('input', () => {
          input.classList.remove('input-error');
          const errorSpan = document.getElementById(
            input.id.replace('user', '').toLowerCase() + 'Error'
          );
          if (errorSpan) errorSpan.textContent = '';
        });
      }
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearErrors();

      let hasError = false;

      // Validate Name
      if (!nameInput.value.trim()) {
        nameInput.classList.add('input-error');
        nameError.textContent = 'Please enter your name.';
        hasError = true;
      }

      // Validate Email
      if (!emailInput.value.trim()) {
        emailInput.classList.add('input-error');
        emailError.textContent = 'Please enter your email address.';
        hasError = true;
      } else if (!isValidEmail(emailInput.value.trim())) {
        emailInput.classList.add('input-error');
        emailError.textContent = 'Please enter a valid email address.';
        hasError = true;
      }

      // Validate Subject
      if (!subjectInput.value.trim()) {
        subjectInput.classList.add('input-error');
        subjectError.textContent = 'Please enter a subject for your inquiry.';
        hasError = true;
      }

      // Validate Message
      if (!messageInput.value.trim()) {
        messageInput.classList.add('input-error');
        messageError.textContent = 'Please enter your message.';
        hasError = true;
      } else if (messageInput.value.trim().length < 10) {
        messageInput.classList.add('input-error');
        messageError.textContent = 'Message must be at least 10 characters long.';
        hasError = true;
      }

      if (hasError) {
        return;
      }

      // Build a prefilled WhatsApp message with the submitted details
      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const subject = subjectInput.value.trim();
      const message = messageInput.value.trim();

      const text = encodeURIComponent(
        'Hi Mohamed Hany,\n\n' +
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n' +
        'Subject: ' + subject + '\n\n' +
        'Message:\n' + message
      );

      const whatsappNumber = '201095342259';
      const whatsappUrl = 'https://wa.me/' + whatsappNumber + '?text=' + text;

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

      contactForm.reset();

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Opening WhatsApp...</span>';
      }

      if (successNotice) {
        successNotice.classList.add('show');
      }

      setTimeout(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<span>Send Message</span>';
        }
        if (successNotice) {
          successNotice.classList.remove('show');
        }
      }, 6000);
    });
  }

  // --------------------------------------------------------------------------
  // 8. CERTIFICATE PREVIEW MODAL
  // --------------------------------------------------------------------------
  const certModal = document.getElementById('certModal');
  const certFallbackSvg =
    '<svg class="cert-modal-fallback" xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="8" r="6"></circle>' +
    '<path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path>' +
    '</svg>';

  let lastFocusedCertTrigger = null;

  /**
   * Resolve the certificate metadata from either a title link or a thumbnail
   * button so both entry points open the same modal.
   */
  function resolveCert(trigger) {
    const card = trigger.closest('.cert-card');
    if (!card) return null;

    const titleLink = card.querySelector('.cert-title a');
    const titleEl = card.querySelector('.cert-title');
    const title = (titleLink || titleEl || trigger).textContent.trim();
    const issuer = (card.querySelector('.cert-issuer') || {}).textContent || '';

    // the thumbnail button carries the image; the title link carries the verify URL
    const img = trigger.getAttribute('data-cert-img') ||
      (titleLink && titleLink.getAttribute('data-cert-img')) ||
      card.querySelector('.cert-media-img').src;
    const verify = (titleLink && titleLink.getAttribute('href')) || trigger.getAttribute('href') || '#';

    return { title, issuer: issuer.trim(), img, verify };
  }

  function openCertModal(trigger) {
    if (!certModal) return;

    const modalTitle = document.getElementById('certModalTitle');
    const modalIssuer = document.getElementById('certModalIssuer');
    const modalVerify = document.getElementById('certModalVerify');
    const modalFigure = document.getElementById('certModalFigure');

    if (!modalTitle || !modalIssuer || !modalVerify || !modalFigure) return;

    const data = resolveCert(trigger);
    if (!data) return;

    lastFocusedCertTrigger = trigger;
    modalTitle.textContent = data.title;
    modalIssuer.textContent = data.issuer;
    modalVerify.href = data.verify;

    modalFigure.innerHTML = certFallbackSvg;

    if (data.img) {
      const img = new Image();
      img.alt = data.title + ' certificate';
      img.addEventListener('load', () => {
        modalFigure.innerHTML = '';
        modalFigure.appendChild(img);
      });
      img.addEventListener('error', () => retryOriginal(img, data.img));
      img.src = prefersWebp(data.img);
    }

    certModal.classList.add('open');
    certModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const closeBtn = certModal.querySelector('.cert-modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeCertModal() {
    if (!certModal) return;
    certModal.classList.remove('open');
    certModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedCertTrigger) {
      lastFocusedCertTrigger.focus();
      lastFocusedCertTrigger = null;
    }
  }

  // both the thumbnail button and the title link open the modal
  document.querySelectorAll('.cert-media, .cert-verify-link').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openCertModal(trigger);
    });
  });

  document.querySelectorAll('[data-cert-modal-close]').forEach((el) => {
    el.addEventListener('click', closeCertModal);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && certModal && certModal.classList.contains('open')) {
      closeCertModal();
    }
  });

  // --------------------------------------------------------------------------
  // 9. PROJECT SCREENSHOT LIGHTBOX
  // --------------------------------------------------------------------------
  const lightbox = document.getElementById('projectLightbox');
  const lightboxFigure = document.getElementById('lightboxFigure');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxLink = document.getElementById('lightboxLink');

  let lbShots = [];
  let lbIndex = 0;
  let lastFocusedLightboxTrigger = null;
  // decoded shots, keyed by src, so stepping back and forth is instant
  const lbCache = new Map();

  function lbSetLoading(isLoading) {
    lightboxFigure.classList.toggle('is-loading', isLoading);
    if (isLoading) {
      lightboxFigure.setAttribute('aria-busy', 'true');
    } else {
      lightboxFigure.removeAttribute('aria-busy');
    }
  }

  function lbShow(img) {
    lbSetLoading(false);
    lightboxFigure.innerHTML = '';
    lightboxFigure.appendChild(img);
  }

  // warm the cache for the neighbouring shot so prev/next feels instant
  function lbPreload(index) {
    const next = lbShots[index];
    if (!next || lbCache.has(next.src)) return;
    const warm = new Image();
    warm.addEventListener('load', () => lbCache.set(next.src, warm));
    warm.src = prefersWebp(next.src);
  }

  function renderLightboxShot() {
    if (!lbShots.length) return;
    const shot = lbShots[lbIndex];

    lightboxCaption.textContent = shot.caption || '';

    const multi = lbShots.length > 1;
    lightboxCounter.textContent = multi ? (lbIndex + 1) + ' / ' + lbShots.length : '';
    lightboxCounter.hidden = !multi;
    lightboxPrev.hidden = !multi;
    lightboxNext.hidden = !multi;
    if (multi) lbPreload((lbIndex + 1) % lbShots.length);

    // only swap in if this is still the current shot (guards fast navigation)
    const isCurrent = () => !!(lbShots[lbIndex] && lbShots[lbIndex].src === shot.src);

    const cached = lbCache.get(shot.src);
    if (cached) {
      lbShow(cached);
      return;
    }

    // show the shimmer rather than an empty frame while the shot downloads
    lbSetLoading(true);
    lightboxFigure.innerHTML = '';

    const img = new Image();
    img.decoding = 'async';
    img.alt = (lbTitle || shot.caption || 'Project screenshot').trim();
    img.addEventListener('load', () => {
      lbCache.set(shot.src, img);
      if (isCurrent()) lbShow(img);
    });
    img.addEventListener('error', () => {
      if (isCurrent()) lbSetLoading(false);
      retryOriginal(img, shot.src);
    });
    img.src = prefersWebp(shot.src);
  }

  let lbTitle = '';

  function openLightbox(trigger) {
    if (!lightbox) return;

    const raw = trigger.getAttribute('data-project-media');
    if (!raw) return;
    try {
      lbShots = JSON.parse(raw);
    } catch (err) {
      lbShots = [];
    }
    if (!Array.isArray(lbShots) || !lbShots.length) return;

    lbTitle = trigger.getAttribute('data-project-title') || '';
    lbIndex = 0;
    lastFocusedLightboxTrigger = trigger;

    lightboxTitle.textContent = lbTitle;

    const repoLink = trigger.closest('.project-card')
      && trigger.closest('.project-card').querySelector('.project-footer a');
    lightboxLink.href = repoLink ? repoLink.href : '#';

    renderLightboxShot();

    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const closeBtn = lightbox.querySelector('.lightbox-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lightboxFigure.innerHTML = '';
    lbSetLoading(false);
    if (lastFocusedLightboxTrigger) {
      lastFocusedLightboxTrigger.focus();
      lastFocusedLightboxTrigger = null;
    }
  }

  function stepLightbox(delta) {
    if (!lbShots.length) return;
    lbIndex = (lbIndex + delta + lbShots.length) % lbShots.length;
    renderLightboxShot();
  }

  document.querySelectorAll('.project-media-btn').forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(btn));
  });

  document.querySelectorAll('[data-lightbox-close]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  if (lightboxPrev) lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => stepLightbox(1));

  document.addEventListener('keydown', (event) => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') {
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      stepLightbox(-1);
    } else if (event.key === 'ArrowRight') {
      stepLightbox(1);
    }
  });

  // --------------------------------------------------------------------------
  // 10. PROJECT TECHNOLOGY FILTERS
  // --------------------------------------------------------------------------
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card[data-category]');
  const filterStatus = document.getElementById('projectsFilterStatus');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      const filter = btn.getAttribute('data-filter');
      let visibleCount = 0;
      projectCards.forEach((card) => {
        const show = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('is-hidden', !show);
        if (show) {
          visibleCount += 1;
          card.classList.add('active'); // ensure reveal state if not yet scrolled into view
        }
      });

      if (filterStatus) {
        filterStatus.textContent = 'Showing ' + visibleCount + ' of ' + projectCards.length + ' projects';
      }
    });
  });

  // --------------------------------------------------------------------------
  // 11. ANIMATED HERO COUNTERS
  // --------------------------------------------------------------------------
  const counters = document.querySelectorAll('[data-count]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    if (Number.isNaN(target)) return;
    if (prefersReducedMotion) {
      el.textContent = target.toLocaleString('en-US');
      return;
    }
    const duration = 1500;
    const startTime = performance.now();
    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased).toLocaleString('en-US');
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if (counters.length && 'IntersectionObserver' in window && !prefersReducedMotion) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((el) => counterObserver.observe(el));
  }
});
