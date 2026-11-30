/* Clip player (WasteSep page): one video stage plus a strip of clip tabs.
   Markup lives in projects/wastesep.html inside <div class="clips" data-clips>.
   - To add a clip: copy a .clips__tab button and set data-src (video), data-poster (still image) and data-label.
   - Plays muted, only while on screen, and moves to the next clip when one ends (wraps after the last).
   - Click the video or "Pause" to pause; arrow keys move between tabs.
   - No autoplay for visitors who prefer reduced motion. */
(function () {
  var root = document.querySelector('[data-clips]'); if (!root) return;
  var v = root.querySelector('video'), tabs = [].slice.call(root.querySelectorAll('.clips__tab'));
  var tog = root.querySelector('.clips__toggle'), count = root.querySelector('.clips__count'), cap = root.querySelector('[data-clip-cap]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var i = 0, playing = !reduce, visible = false, raf = 0;
  function pad(n){ return (n < 10 ? '0' : '') + n; }
  function fill(){ var b = tabs[i].querySelector('.clips__bar i'); b.style.width = (v.duration ? v.currentTime / v.duration * 100 : 0) + '%'; raf = requestAnimationFrame(fill); }
  function sync(){
    if (playing && visible) { var pr = v.play(); if (pr && pr.catch) pr.catch(function(){}); } else { v.pause(); }
    tog.textContent = playing ? 'Pause' : 'Play'; tog.setAttribute('aria-label', playing ? 'Pause clips' : 'Play clips');
  }
  function show(n, focus){
    i = (n + tabs.length) % tabs.length;
    tabs.forEach(function(t, k){
      t.setAttribute('aria-selected', k === i ? 'true' : 'false'); t.tabIndex = k === i ? 0 : -1;
      t.classList.toggle('done', k < i); t.querySelector('.clips__bar i').style.width = k < i ? '' : '0';
    });
    var t = tabs[i];
    v.poster = t.dataset.poster; v.src = t.dataset.src; v.setAttribute('aria-label', 'Tray-camera recording: ' + t.dataset.label);
    count.textContent = pad(i + 1) + ' / ' + pad(tabs.length); cap.textContent = t.dataset.label;
    if (focus) t.focus();
    sync();
  }
  v.addEventListener('play', function(){ cancelAnimationFrame(raf); raf = requestAnimationFrame(fill); });
  v.addEventListener('pause', function(){ cancelAnimationFrame(raf); });
  v.addEventListener('ended', function(){ show(i + 1); });
  v.addEventListener('click', function(){ playing = !playing; sync(); });
  tog.addEventListener('click', function(){ playing = !playing; sync(); });
  root.querySelector('.clips__nav--prev').addEventListener('click', function(){ show(i - 1); });
  root.querySelector('.clips__nav--next').addEventListener('click', function(){ show(i + 1); });
  tabs.forEach(function(t, k){
    t.addEventListener('click', function(){ show(k); });
    t.addEventListener('keydown', function(e){
      if (e.key === 'ArrowRight') { e.preventDefault(); show(i + 1, true); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); show(i - 1, true); }
    });
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function(es){ visible = es[0].isIntersecting; sync(); }, { threshold: 0.35 }).observe(root);
  } else { visible = true; sync(); }
  sync();
})();
