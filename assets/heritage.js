/* Văn hóa các làng hoa — tương tác giao diện (không dùng thư viện) */
(function () {
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function head() {
    var h = document.getElementById('head'); if (!h) return;
    var hero = document.querySelector('.hero');
    function f() { h.classList.toggle('solid', !hero || window.scrollY > hero.offsetHeight - 90); }
    f(); window.addEventListener('scroll', f, { passive: true });
  }

  function menu() {
    var b = document.getElementById('menuBtn'), o = document.getElementById('overlay'), c = document.getElementById('menuClose');
    if (!b || !o || b.__m) return; b.__m = 1;
    var last = null;
    function open() { last = document.activeElement; o.hidden = false; requestAnimationFrame(function () { o.classList.add('open'); }); b.setAttribute('aria-expanded', 'true'); document.documentElement.style.overflow = 'hidden'; (c || o).focus(); }
    function close() { o.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); document.documentElement.style.overflow = ''; setTimeout(function () { o.hidden = true; }, RM ? 0 : 350); if (last) last.focus(); }
    b.addEventListener('click', open);
    if (c) c.addEventListener('click', close);
    o.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', function (e) {
      if (o.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') { var f = o.querySelectorAll('a,button'), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    });
  }

  function reveal() {
    var els = document.querySelectorAll('.reveal, .reveal-img');
    if (RM || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    els.forEach(function (e) { io.observe(e); });
  }

  function timeline() {
    var t = document.getElementById('timeline'); if (!t) return;
    function f() { var r = t.getBoundingClientRect(), vh = window.innerHeight; var p = Math.min(1, Math.max(0, (vh * .75 - r.top) / (r.height || 1))); t.style.setProperty('--prog', (p * 100).toFixed(1) + '%'); }
    f(); window.addEventListener('scroll', f, { passive: true }); window.addEventListener('resize', f);
  }

  function filters() {
    document.querySelectorAll('.filters').forEach(function (g) {
      if (g.__f) return; g.__f = 1;
      var list = g.parentNode.querySelectorAll('[data-cat]');
      g.addEventListener('click', function (e) {
        var c = e.target.closest('.chip'); if (!c) return;
        g.querySelectorAll('.chip').forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
        var f = c.getAttribute('data-filter');
        list.forEach(function (o) { o.hidden = !(f === 'all' || o.getAttribute('data-cat') === f); });
      });
    });
  }

  function listen() {
    document.querySelectorAll('[data-listen]').forEach(function (b) {
      if (b.__l) return; b.__l = 1;
      b.addEventListener('click', function () {
        var bar = document.querySelector('.tour'); if (!bar) { location.href = 'hat-giong.html'; return; }
        var open = bar.querySelector('.tour-open'); if (bar.classList.contains('mini') && open) open.click();
        var p = bar.querySelector('.tour-play'); if (p && !bar.classList.contains('on')) p.click();
      });
    });
  }

  window.heritageInit = function () { head(); menu(); reveal(); timeline(); filters(); listen(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', window.heritageInit); else window.heritageInit();
})();
