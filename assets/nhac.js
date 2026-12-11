/* Nhạc nền "Sương qua làng hoa": file đã hạ nhỏ sẵn (iPhone bỏ qua chỉnh âm lượng); máy khác hạ thêm khi nghe thuyết minh, iPhone tạm dừng nhạc khi nghe thuyết minh.
   Trình duyệt không cho tự phát nhạc khi chưa chạm, nên nhạc bắt đầu ở lần chạm/nhấn đầu tiên. */
(function () {
  if (window.__nhac) return; window.__nhac = 1;
  var VOL = 0.75, DUCK = 0.2, KEY = 'nhacNen', POS = 'nhacNenPos';
  function get(k, s) { try { return (s ? sessionStorage : localStorage).getItem(k); } catch (e) { return null; } }
  function set(k, v, s) { try { (s ? sessionStorage : localStorage).setItem(k, v); } catch (e) {} }
  var on = get(KEY) !== '0';
  var M = new Audio((location.pathname.indexOf('/en/')>-1?'../':'')+'audio/nhac-nen.mp3?v=2'); M.loop = true; M.preload = 'none'; M.volume = 0.5; var fixedVol = M.volume === 1; M.volume = 0;
  var t0 = parseFloat(get(POS, 1) || '0'); if (t0 > 0) M.addEventListener('loadedmetadata', function () { try { M.currentTime = t0 % (M.duration || 1); } catch (e) {} }, { once: true });

  var b = document.createElement('button');
  b.type = 'button'; b.className = 'nhac-btn'; b.setAttribute('data-keep', '');
  function label() { b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', (document.documentElement.lang==='en' ? (on ? 'Turn off background music' : 'Turn on background music') : (on ? 'Tắt nhạc nền' : 'Bật nhạc nền'))); b.title = b.getAttribute('aria-label'); b.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>' + (on ? '' : '<path d="M3 3l18 18"/>') + '</svg>'; b.classList.toggle('off', !on); }
  label();
  function fade(to) { var from = M.volume, st = performance.now(); (function f(t) { var k = Math.min(1, (t - st) / 600); M.volume = from + (to - from) * k; if (k < 1) requestAnimationFrame(f); })(st); }
  function talking() { var a = window.tourAudio; return !!(a && !a.paused); }
  function target() { return talking() ? DUCK : VOL; }
  function start() { if (!on) return; M.play().then(function () { fade(target()); }).catch(function () {}); }
  function first() { ['pointerdown', 'keydown', 'touchend'].forEach(function (e) { document.removeEventListener(e, first, true); }); start(); }
  ['pointerdown', 'keydown', 'touchend'].forEach(function (e) { document.addEventListener(e, first, true); });
  b.addEventListener('click', function (e) {
    e.stopPropagation(); on = !on; set(KEY, on ? '1' : '0'); label();
    if (on) { M.play().then(function () { fade(target()); }).catch(function () {}); } else { fade(0); setTimeout(function () { if (!on) M.pause(); }, 650); }
  });
  var last = null;
  setInterval(function () {
    if (fixedVol) { if (on && M.played.length) { if (talking() && !M.paused) M.pause(); else if (!talking() && M.paused) M.play().catch(function () {}); } }
    else if (on && !M.paused) { var t = target(); if (t !== last) { last = t; fade(t); } }
    var bar = document.querySelector('.tour');
    var h = bar && !bar.classList.contains('mini') ? bar.getBoundingClientRect().height : 0;
    b.style.bottom = (h ? h + 12 : 16) + 'px';
  }, 400);
  window.addEventListener('pagehide', function () { if (!M.paused) set(POS, String(M.currentTime), 1); });
  function mount() { if (!b.isConnected) document.body.appendChild(b); }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
