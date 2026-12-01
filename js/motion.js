/* Motion: smooth scrolling and "reveal on scroll" for page sections.

   - Smooth scrolling uses Lenis (vendor/lenis.min.js, loaded just before this file). Mouse-wheel
     scrolling and same-page #links glide; touch and keyboard scrolling stay native.
   - Reveal: blocks below the fold start hidden (.rv) and fade/slide in once (.rv-in) when they scroll
     into view. The look (distance, speed, stagger) is set in css/style.css under "13. Motion".
   - Nothing here runs for visitors who prefer reduced motion.
   - Content is only hidden after this script runs, so if it fails to load nothing stays hidden.

   To animate a new kind of block, add its selector to REVEAL_SELECTORS. */
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var SCROLL_SMOOTHNESS = 0.1;  // Lenis "lerp": lower = longer, softer glide (0.05 to 0.15 is sensible)
  var MAX_STAGGER = 5;          // siblings entering together are delayed 0..5 steps (step length is in CSS)

  /* ---- 1. smooth scrolling ---- */
  if (window.Lenis) {
    // Prevent the browser's built-in scroll restoration from fighting Lenis's animation on reload.
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    var lenis = new window.Lenis({ autoRaf: true, lerp: SCROLL_SMOOTHNESS });
    window.__lenis = lenis; // handy for debugging in the browser console

    // Same-page #anchor links: stop the browser's instant jump (it fights the glide) and glide instead.
    // Lenis reads CSS scroll-padding-top, so the target lands just below the sticky top bar.
    // The URL hash still updates, and keyboard focus moves to the target like a normal anchor jump.
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var link = e.target.closest && e.target.closest('a[href*="#"]');
      if (!link) return;
      var url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || url.hash.length < 2) return;
      var target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      if (location.hash !== url.hash) history.pushState(null, '', url.hash);
      lenis.scrollTo(target, {
        onComplete: function () {
          if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        }
      });
    });
  }

  /* ---- 2. reveal on scroll ----
     Grids whose divider lines are an ink background showing through gaps (.steps, .ov, .mx, .clips__tabs)
     are revealed as one unit. Fading their cells one by one would flash the ink as dark rows. */
  var REVEAL_SELECTORS = [
    '.label', 'section > h2', '.thesis > *', '.prose > p', '.steps', '.res > *', '.res-list > li',
    '.tbl thead', '.tbl tbody tr', '.tnote', '.fig-block', '.pj figure', '.clips', '.build',
    '.wrow', '.subhead', '.stack h3', '.stack .row', '.sk', '.btns', '.pj-next > a', '.pj-cta', '.home footer'
  ].join(',');

  // the hero at the top of each page has its own entrance animation in CSS, so skip it here
  var candidates = [].slice.call(document.querySelectorAll(REVEAL_SELECTORS))
    .filter(function (el) { return !el.closest('.pj-hero, .hero'); });
  // if a match sits inside another match (a figure inside a results column), animate only the outer one
  var blocks = candidates.filter(function (el) {
    for (var p = el.parentElement; p; p = p.parentElement) { if (candidates.indexOf(p) !== -1) return false; }
    return true;
  });

  // stagger: count how many earlier siblings also reveal, so a row of tiles enters one after another
  blocks.forEach(function (el) {
    var i = 0, sib = el.previousElementSibling;
    while (sib && i < MAX_STAGGER) { if (sib.hasAttribute('data-reveal')) i++; sib = sib.previousElementSibling; }
    el.style.setProperty('--rv-i', i);
    el.setAttribute('data-reveal', '');
  });

  if (!('IntersectionObserver' in window)) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('rv-in');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0 });

  // only hide what is below the screen right now, so nothing visible ever flickers
  var screenBottom = window.innerHeight;
  blocks.forEach(function (el) {
    if (el.getBoundingClientRect().top > screenBottom) { el.classList.add('rv'); observer.observe(el); }
  });

  // safety net: once the visitor reaches the very bottom, show anything still waiting (e.g. a short footer)
  function revealRestAtBottom() {
    if (window.scrollY + window.innerHeight < document.documentElement.scrollHeight - 4) return;
    document.querySelectorAll('.rv:not(.rv-in)').forEach(function (el) { el.classList.add('rv-in'); observer.unobserve(el); });
    window.removeEventListener('scroll', revealRestAtBottom);
  }
  window.addEventListener('scroll', revealRestAtBottom, { passive: true });
})();
