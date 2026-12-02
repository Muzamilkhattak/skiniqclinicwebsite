/* ============================================================
   SKIN-IQ SERVICE DETAIL PAGES — SHARED JS
   ============================================================ */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. REVEAL ON SCROLL ---------- */
  function initReveal() {
    const els = document.querySelectorAll('.rv');
    if (!els.length) return;
    if (prefersReducedMotion) {
      els.forEach(el => el.classList.add('visible'));
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.15 });
    els.forEach(el => obs.observe(el));
  }

  /* ---------- 2. COUNT-UP ---------- */
  function animateCountUp(el) {
    const raw = el.dataset.target;
    const suffix = raw.replace(/[\d.]/g, '');
    const target = parseFloat(raw);
    const isFloat = raw.includes('.');
    const duration = 1400;
    const start = performance.now();

    function update(now) {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3); // cubic ease-out
      const val = target * ease;
      el.textContent = (isFloat ? val.toFixed(1) : Math.round(val)) + suffix;
      if (t < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  function initCountUp() {
    const nums = document.querySelectorAll('.sd-stat-num');
    if (!nums.length) return;
    if (prefersReducedMotion) {
      nums.forEach(el => { el.textContent = el.dataset.target; });
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { animateCountUp(e.target); obs.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    nums.forEach(el => obs.observe(el));
  }

  /* ---------- 3. PROCESS TIMELINE ---------- */
  function initTimeline() {
    const line = document.querySelector('.sd-timeline-line');
    const circles = document.querySelectorAll('.sd-step-circle');
    if (!line || !circles.length) return;
    if (prefersReducedMotion) {
      line.classList.add('drawn');
      circles.forEach(c => c.classList.add('filled'));
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          line.classList.add('drawn');
          circles.forEach((c, i) => setTimeout(() => c.classList.add('filled'), 100 + i * 600));
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    obs.observe(line.parentElement);
  }

  /* ---------- 4. BEFORE / AFTER SLIDER ---------- */
  function initCompare() {
    const compare = document.querySelector('.sd-compare');
    if (!compare) return;
    const range = compare.querySelector('input[type="range"]');
    if (!range) return;

    function update(val) {
      compare.style.setProperty('--p', val + '%');
    }
    range.addEventListener('input', () => update(range.value));
    update(range.value);

    // Auto-wiggle on first view
    if (!prefersReducedMotion) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            obs.unobserve(e.target);
            let start = performance.now();
            const dur = 1600;
            function wiggle(now) {
              const t = (now - start) / dur;
              if (t > 1) { update(50); range.value = 50; return; }
              const val = 50 + 25 * Math.sin(t * Math.PI * 2);
              update(val); range.value = val;
              requestAnimationFrame(wiggle);
            }
            requestAnimationFrame(wiggle);
          }
        });
      }, { threshold: 0.4 });
      obs.observe(compare);
    }
  }

  /* ---------- 5. REVIEWS SLIDER ---------- */
  function initReviews() {
    const track = document.querySelector('.sd-track');
    const dots = document.querySelectorAll('.sd-dot');
    const prevBtn = document.querySelector('.sd-rev-prev');
    const nextBtn = document.querySelector('.sd-rev-next');
    if (!track) return;

    const cards = track.querySelectorAll('.sd-review-card');
    let current = 0;
    let autoTimer = null;

    function getStep() {
      if (!cards.length) return 400;
      return cards[0].offsetWidth + 20; // gap
    }

    function goTo(idx) {
      const total = cards.length;
      if (idx < 0) idx = total - 1;
      if (idx >= total) idx = 0;
      current = idx;
      track.scrollTo({ left: current * getStep(), behavior: 'smooth' });
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); restartAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); restartAuto(); });
    dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); restartAuto(); }));

    function startAuto() { autoTimer = setInterval(() => goTo(current + 1), 5000); }
    function stopAuto() { clearInterval(autoTimer); }
    function restartAuto() { stopAuto(); startAuto(); }

    track.addEventListener('mouseenter', stopAuto);
    track.addEventListener('mouseleave', startAuto);
    track.addEventListener('touchstart', stopAuto, { passive: true });
    track.addEventListener('touchend', startAuto, { passive: true });
    track.addEventListener('focusin', stopAuto);
    track.addEventListener('focusout', startAuto);

    // Sync dots on manual scroll
    let scrollTimeout;
    track.addEventListener('scroll', () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        const step = getStep();
        const idx = Math.round(track.scrollLeft / step);
        if (idx !== current && idx >= 0 && idx < cards.length) {
          current = idx;
          dots.forEach((d, i) => d.classList.toggle('active', i === current));
        }
      }, 60);
    }, { passive: true });

    goTo(0);
    startAuto();
  }

  /* ---------- 6. BOOKING FORM VALIDATION ---------- */
  function initBooking() {
    const form = document.querySelector('.sd-booking');
    if (!form) return;
    const btn = form.querySelector('.sd-book-btn');
    const nameInput = form.querySelector('[name="fullname"]');
    const phoneInput = form.querySelector('[name="phone"]');
    if (!btn) return;

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      let valid = true;
      if (nameInput && nameInput.value.trim().length < 2) {
        nameInput.classList.add('error'); valid = false;
      } else if (nameInput) { nameInput.classList.remove('error'); }

      if (phoneInput && phoneInput.value.replace(/\D/g, '').length < 10) {
        phoneInput.classList.add('error'); valid = false;
      } else if (phoneInput) { phoneInput.classList.remove('error'); }

      if (valid) {
        const grid = form.querySelector('.sd-booking-grid');
        const note = form.querySelector('.note');
        if (grid) grid.style.display = 'none';
        if (note) note.style.display = 'none';
        const msg = document.createElement('div');
        msg.className = 'success-msg';
        msg.textContent = 'Request received. We will call you shortly to confirm your slot.';
        form.appendChild(msg);
      }
    });

    // Clear error on input
    [nameInput, phoneInput].forEach(inp => {
      if (inp) inp.addEventListener('input', () => inp.classList.remove('error'));
    });
  }

  /* ---------- 7. SVG CAPTION SYNC ---------- */
  function initSvgCaptions() {
    const captions = document.querySelectorAll('.sd-svg-captions span');
    if (!captions.length || prefersReducedMotion) {
      captions.forEach(c => c.classList.add('lit'));
      return;
    }
    // Sync with SVG animation (10s loop)
    function update() {
      const t = (Date.now() / 1000) % 10;
      captions.forEach((c, i) => {
        const litRanges = [[0, 3.4], [3, 6.6], [5, 8.6]];
        if (litRanges[i] && t >= litRanges[i][0] && t <= litRanges[i][1]) {
          c.classList.add('lit');
        } else { c.classList.remove('lit'); }
      });
      requestAnimationFrame(update);
    }
    update();
  }

  /* ---------- INIT ALL ---------- */
  function init() {
    initReveal();
    initCountUp();
    initTimeline();
    initCompare();
    initReviews();
    initBooking();
    initSvgCaptions();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
