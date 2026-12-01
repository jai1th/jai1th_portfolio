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

  /* ---- contact icons appended below section nav ---- */
  var toc = document.querySelector('.toc');
  if (!toc) return;
  var cDiv = document.createElement('div');
  cDiv.className = 'toc-contact';
  cDiv.innerHTML =
    '<a href="mailto:mjaivanth@outlook.com" class="toc-clink" aria-label="Email">' +
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2,4 12,13 22,4"/></svg>' +
      '<span class="toc-clink-label">email</span>' +
    '</a>' +
    '<a href="https://linkedin.com/in/mjaivanth" class="toc-clink" target="_blank" rel="noopener" aria-label="LinkedIn">' +
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>' +
      '<span class="toc-clink-label">linkedin</span>' +
    '</a>' +
    '<a href="https://github.com/jai1th" class="toc-clink" target="_blank" rel="noopener" aria-label="GitHub">' +
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>' +
      '<span class="toc-clink-label">github</span>' +
    '</a>' +
    '<a href="https://scholar.google.com/citations?user=USm9NKIAAAAJ&hl=en" class="toc-clink" target="_blank" rel="noopener" aria-label="Scholar">' +
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>' +
      '<span class="toc-clink-label">scholar</span>' +
    '</a>';
  toc.appendChild(cDiv);
})();
