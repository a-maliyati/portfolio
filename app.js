/* ---------- theme ---------- */
(function () {
  var root = document.documentElement;
  var toggle = document.getElementById('themeToggle');
  var saved = null;
  try { saved = localStorage.getItem('ae-theme'); } catch (e) {}
  var theme = saved === 'light' || saved === 'dark' ? saved : 'dark';
  root.setAttribute('data-theme', theme);
  toggle.setAttribute('aria-checked', theme === 'dark' ? 'true' : 'false');

  toggle.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    toggle.setAttribute('aria-checked', next === 'dark' ? 'true' : 'false');
    try { localStorage.setItem('ae-theme', next); } catch (e) {}
  });
})();

/* ---------- nav on scroll ---------- */
(function () {
  var nav = document.getElementById('nav');
  function onScroll() {
    if (window.scrollY > 24) nav.classList.add('stuck');
    else nav.classList.remove('stuck');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ---------- reveal on scroll ---------- */
(function () {
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach(function (el) { io.observe(el); });
})();

/* ---------- sentence builder -> mailto ---------- */
(function () {
  var btn = document.getElementById('sendBtn');
  var n = document.getElementById('f-name');
  var a = document.getElementById('f-about');
  var f = document.getElementById('f-for');
  function update() {
    var name = (n.value || 'your name').trim();
    var about = (a.value || 'a website').trim();
    var team = (f.value || 'my team').trim();
    var body = 'Hi Abdallah,\n\nI\'m ' + name + ' and I\'d like to talk about ' + about + ' for ' + team + '.\n\n';
    btn.setAttribute('href', 'mailto:allahabdallahessam@gmail.com?subject=' +
      encodeURIComponent('Project enquiry — ' + name) + '&body=' + encodeURIComponent(body));
  }
  [n, a, f].forEach(function (el) { el.addEventListener('input', update); });
  update();
})();

/* ---------- preloader ---------- */
(function () {
  var pre = document.getElementById('preloader');
  var host = document.getElementById('voxel');
  var fill = document.getElementById('plfill');
  var pct = document.getElementById('plpct');
  var body = document.body;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var seen = false;
  try { seen = sessionStorage.getItem('ae-intro') === '1'; } catch (e) {}

  function finish(instant) {
    body.classList.add('loaded');
    if (pre) {
      pre.classList.add('done');
      window.setTimeout(function () { if (pre && pre.parentNode) pre.parentNode.removeChild(pre); }, instant ? 60 : 750);
    }
    try { sessionStorage.setItem('ae-intro', '1'); } catch (e) {}
  }

  if (!host) { finish(true); return; }
  if (seen || reduced) { finish(true); return; }

  var A = ['01110', '10001', '10001', '11111', '10001', '10001', '10001'];
  var E = ['11111', '10000', '10000', '11110', '10000', '10000', '11111'];

  function build(pattern) {
    var letter = document.createElement('div');
    letter.className = 'voxel-letter';
    for (var r = 0; r < 7; r++) {
      for (var c = 0; c < 5; c++) {
        var cell = document.createElement('div');
        cell.className = 'voxel-cell';
        if (pattern[r][c] === '1') cell.dataset.on = '1';
        letter.appendChild(cell);
      }
    }
    return letter;
  }

  host.appendChild(build(A));
  host.appendChild(build(E));

  var cells = Array.prototype.slice.call(host.querySelectorAll('.voxel-cell[data-on]'));
  for (var i = cells.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = cells[i]; cells[i] = cells[j]; cells[j] = t;
  }

  var total = cells.length;
  var shown = 0;
  var perTick = Math.max(1, Math.ceil(total / 16));

  function tick() {
    for (var k = 0; k < perTick && shown < total; k++) {
      cells[shown].classList.add('on');
      shown++;
    }
    var p = Math.min(100, Math.round((shown / total) * 100));
    fill.style.width = p + '%';
    pct.textContent = p + '%';
    if (shown < total) {
      window.setTimeout(tick, 34);
    } else {
      window.setTimeout(function () { finish(false); }, 320);
    }
  }

  window.setTimeout(tick, 120);
})();
