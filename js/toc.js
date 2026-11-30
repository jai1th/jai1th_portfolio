/* Side navigation ("table of contents") on the left of every page.
   - Highlights the link for the section currently being read.
   - Fills the vertical progress line as the page scrolls.
   Each link needs data-target="<id of a section on the page>". */
(function () {
  var items = [].slice.call(document.querySelectorAll('.toc-item'));
  if (!items.length) return;
  var targets = items.map(function (a) { return document.getElementById(a.dataset.target); });
  var fill = document.querySelector('.toc-fill');

  function update() {
    var root = document.documentElement;
    var maxScroll = root.scrollHeight - window.innerHeight;
    // a section counts as "current" once its top passes 30% of the way down the screen
    var line = window.scrollY + window.innerHeight * 0.3;
    var active = 0;
    targets.forEach(function (t, i) { if (t && t.offsetTop <= line) active = i; });
    // short sections at the very bottom can never reach that line, so at the bottom pick the last one
    if (maxScroll > 0 && window.scrollY >= maxScroll - 2) active = items.length - 1;
    items.forEach(function (a, i) { a.classList.toggle('active', i === active); });
    if (fill) fill.style.height = (maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) * 100 : 0) + '%';
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
