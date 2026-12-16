/* Số hoá hiện vật: lọc theo nhóm, tìm kiếm, xem chi tiết từng hiện vật */
(function () {
  var grid = document.getElementById('hvGrid'); if (!grid) return;
  var cards = [].slice.call(grid.querySelectorAll('.hv'));
  var q = document.getElementById('hvQ'), nOut = document.getElementById('hvN'), empty = document.getElementById('hvEmpty');
  var chips = [].slice.call(document.querySelectorAll('.hv-chips .chip'));
  var g = 'all';
  function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd'); }
  cards.forEach(function (c) { c._q = norm(c.id + ' ' + c.querySelector('h3').textContent + ' ' + c.querySelector('.hv-meta').textContent + ' ' + c.querySelector('.hv-desc').textContent); });
  function visible() { return cards.filter(function (c) { return !c.hidden; }); }
  function apply() {
    var t = norm(q.value.trim()).split(/\s+/).filter(Boolean), n = 0;
    cards.forEach(function (c) {
      var ok = (g === 'all' || c.dataset.g === g) && t.every(function (w) { return c._q.indexOf(w) > -1; });
      c.hidden = !ok; if (ok) n++;
    });
    nOut.textContent = n; empty.hidden = n > 0;
  }
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      g = c.dataset.g; chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); }); apply();
    });
  });
  q.addEventListener('input', apply);

  var dlg = document.getElementById('hvDlg'), cur = null, opener = null;
  var DI = document.getElementById('hvDI'), DC = document.getElementById('hvDC'), DT = document.getElementById('hvDT'),
      DM = document.getElementById('hvDM'), DD = document.getElementById('hvDD'), DS = document.getElementById('hvDS');
  function show(c) {
    cur = c;
    var img = c.querySelector('img'), pic = c.querySelector('.hv-pic');
    DI.src = img.getAttribute('src'); DI.alt = img.alt;
    var big = new Image(); big.onload = function () { if (cur === c) DI.src = big.src; }; big.src = pic.dataset.full;
    DC.textContent = c.id; DT.innerHTML = c.querySelector('h3').innerHTML;
    DM.textContent = c.querySelector('.hv-meta').textContent;
    DD.innerHTML = c.querySelector('.hv-desc').innerHTML;
    DS.href = c.querySelector('.hv-src').getAttribute('href');
    dlg.classList.toggle('fit', c.classList.contains('fit'));
    try { history.replaceState(null, '', '#' + c.id); } catch (e) {}
  }
  function open(c) { opener = c.querySelector('.hv-pic'); show(c); if (!dlg.open) { dlg.showModal ? dlg.showModal() : dlg.setAttribute('open', ''); } document.body.classList.add('hv-lock'); }
  function close() {
    if (dlg.open) { dlg.close ? dlg.close() : dlg.removeAttribute('open'); }
  }
  dlg.addEventListener('close', function () {
    document.body.classList.remove('hv-lock');
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    if (opener) opener.focus();
  });
  function step(d) {
    var v = visible(); if (!v.length) return;
    var i = v.indexOf(cur); show(v[(i + d + v.length) % v.length]);
  }
  grid.addEventListener('click', function (e) {
    var b = e.target.closest('.hv-pic, h3'); if (!b) return;
    open(b.closest('.hv'));
  });
  document.getElementById('hvX').addEventListener('click', close);
  document.getElementById('hvPrev').addEventListener('click', function () { step(-1); });
  document.getElementById('hvNext').addEventListener('click', function () { step(1); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1);
  });
  var sx = null;
  dlg.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1); sx = null; });

  if (location.hash) { var c = document.getElementById(location.hash.slice(1)); if (c && c.classList.contains('hv')) { c.scrollIntoView({ block: 'center' }); open(c); } }
})();
