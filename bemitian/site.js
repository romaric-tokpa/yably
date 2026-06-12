/* BEMITIAN SA — site vitrine · interactions */
(function () {
  // year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // header solidify on scroll
  var hdr = document.getElementById('hdr');
  var brandsym = document.getElementById('brandsym');
  function onScroll() {
    var solid = window.scrollY > 40;
    hdr.classList.toggle('solid', solid);
    // swap brand symbol to color variant when header is light
    if (brandsym && window.bemSym) {
      var want = solid ? 'color' : 'rev';
      if (brandsym.getAttribute('data-cur') !== want) {
        brandsym.innerHTML = window.bemSym(want, 40);
        brandsym.setAttribute('data-cur', want);
      }
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('load', onScroll);

  // mobile drawer
  var burger = document.getElementById('burger');
  var mnav = document.getElementById('mnav');
  var mclose = document.getElementById('mclose');
  function closeNav() { mnav.classList.remove('open'); document.body.style.overflow = ''; }
  if (burger) burger.addEventListener('click', function () { mnav.classList.add('open'); document.body.style.overflow = 'hidden'; });
  if (mclose) mclose.addEventListener('click', closeNav);
  if (mnav) mnav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeNav); });

  // scroll reveal — robuste (déclenché à chaque scroll + au chargement)
  function animateCount(b) {
    if (b.getAttribute('data-counted')) return;
    b.setAttribute('data-counted', '1');
    var target = parseFloat(b.getAttribute('data-count'));
    if (isNaN(target)) return;
    var suffix = b.getAttribute('data-suffix') || '';
    var dur = 1200, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var val = Math.round(target * (1 - Math.pow(1 - p, 3)));
      b.textContent = val + suffix;
      if (p < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }

  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var ticking = false;
  function revealInView() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    for (var i = revealEls.length - 1; i >= 0; i--) {
      var el = revealEls[i];
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) {
        el.classList.add('in');
        var cbs = el.querySelectorAll('b[data-count]');
        for (var k = 0; k < cbs.length; k++) animateCount(cbs[k]);
        revealEls.splice(i, 1);
      }
    }
    ticking = false;
  }
  function onReveal() { if (!ticking) { ticking = true; window.requestAnimationFrame(revealInView); } }
  window.addEventListener('scroll', onReveal, { passive: true });
  window.addEventListener('resize', onReveal, { passive: true });
  window.addEventListener('load', revealInView);
  revealInView();

  // réalisations filter
  var filters = document.getElementById('workFilters');
  var grid = document.getElementById('workGrid');
  if (filters && grid) {
    filters.addEventListener('click', function (e) {
      var btn = e.target.closest('button'); if (!btn) return;
      filters.querySelectorAll('button').forEach(function (b) { b.classList.remove('on'); });
      btn.classList.add('on');
      var f = btn.getAttribute('data-f');
      grid.querySelectorAll('.work__card').forEach(function (card) {
        var show = (f === 'all' || card.getAttribute('data-cat') === f);
        card.style.display = show ? '' : 'none';
      });
    });
  }

  // form validation + fake submit
  var form = document.getElementById('form');
  if (form) {
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      [['nom', function (v) { return v.trim().length > 1; }],
       ['email', function (v) { return emailRe.test(v.trim()); }],
       ['msg', function (v) { return v.trim().length > 4; }]].forEach(function (pair) {
        var input = document.getElementById(pair[0]);
        var field = input.closest('.field');
        var valid = pair[1](input.value);
        field.classList.toggle('err', !valid);
        if (!valid) ok = false;
      });
      if (ok) { form.classList.add('sent'); }
    });
    form.querySelectorAll('input,textarea,select').forEach(function (el) {
      el.addEventListener('input', function () { el.closest('.field').classList.remove('err'); });
    });
  }
})();
