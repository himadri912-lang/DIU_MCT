/* ==========================================================================
   DIU MCT — Main Motion, Counters, Image Fallbacks & Contact Validation
   ========================================================================== */

(function () {
  const FALLBACK_IMG = 'assets/images/fallback.svg';

  // Graceful fallback for any image that fails to load
  function attachImageFallbacks() {
    document.addEventListener('error', (e) => {
      const img = e.target;
      if (img && img.tagName === 'IMG' && !img.dataset.fallbackApplied) {
        img.dataset.fallbackApplied = '1';
        img.src = FALLBACK_IMG;
      }
    }, true);
  }

  // IntersectionObserver scroll reveal + fast-scroll safety fallback
  let revealObserver;
  function revealVisibleNow() {
    const thresholdY = window.innerHeight + 120;
    document.querySelectorAll('[data-reveal]:not(.revealed)').forEach((el) => {
      if (el.getBoundingClientRect().top <= thresholdY) {
        el.classList.add('revealed');
        if (revealObserver) revealObserver.unobserve(el);
      }
    });
  }

  function observeReveals() {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodes = document.querySelectorAll('[data-reveal]:not(.revealed)');
    if (prefersReduced || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('revealed'));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.01, rootMargin: '120px 0px 120px 0px' });
      window.addEventListener('scroll', revealVisibleNow, { passive: true });
    }
    nodes.forEach((n) => revealObserver.observe(n));
    revealVisibleNow();
  }

  // Animated statistics counters
  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animate = (el) => {
      const target = Number(el.getAttribute('data-counter')) || 0;
      const suffix = el.getAttribute('data-suffix') || '';
      if (prefersReduced) {
        el.textContent = target + suffix;
        return;
      }
      const duration = 1200;
      const start = performance.now();
      function frame(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (progress < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    };

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animate);
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });

    counters.forEach((c) => io.observe(c));
  }

  // Subtle GSAP hero entrance if GSAP is loaded
  function initGsapHero() {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof window.gsap === 'undefined') return;
    const heroItems = document.querySelectorAll('.hero-stagger');
    if (heroItems.length) {
      window.gsap.from(heroItems, {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }
  }

  // Contact form validation & success feedback
  function initContactForm() {
    const form = document.getElementById('mct-contact-form');
    if (!form) return;

    const status = document.getElementById('contact-form-status');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const fields = [
        { id: 'c-name', check: (v) => v.trim().length >= 2 },
        { id: 'c-email', check: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
        { id: 'c-subject', check: (v) => v.trim().length >= 3 },
        { id: 'c-message', check: (v) => v.trim().length >= 10 }
      ];

      fields.forEach((f) => {
        const input = document.getElementById(f.id);
        const err = document.getElementById(f.id + '-err');
        const ok = input && f.check(input.value);
        if (err) err.style.display = ok ? 'none' : 'block';
        if (!ok) valid = false;
      });

      if (valid && status) {
        status.style.display = 'block';
        status.innerHTML = '<strong>Message Received (Demo Submission):</strong> Thank you for contacting the Department of Multimedia &amp; Creative Technology. For official inquiries, please also email <a href="mailto:headmct@daffodilvarsity.edu.bd" style="text-decoration:underline;">headmct@daffodilvarsity.edu.bd</a>.';
        form.reset();
      }
    });
  }

  window.MCT_MAIN = { observeReveals };

  attachImageFallbacks();
  document.addEventListener('DOMContentLoaded', () => {
    observeReveals();
    initCounters();
    initGsapHero();
    initContactForm();
  });
})();
