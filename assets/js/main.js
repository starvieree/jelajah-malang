/* Jelajah Malang — main.js (vanilla, tanpa dependensi eksternal) */
document.addEventListener('DOMContentLoaded', function () {

  /* ---------- header shadow + mobile nav ---------- */
  var header = document.getElementById('header');
  var toggle = document.querySelector('.mobile-toggle');
  var navmenu = document.getElementById('navmenu');

  window.addEventListener('scroll', function () {
    if (header) header.style.boxShadow = window.scrollY > 10 ? '0 8px 24px -16px rgba(0,0,0,.25)' : 'none';
    var st = document.querySelector('.scroll-top');
    if (st) st.classList.toggle('show', window.scrollY > 500);
  });

  if (toggle && navmenu) {
    toggle.addEventListener('click', function () {
      navmenu.classList.toggle('open');
      toggle.innerHTML = navmenu.classList.contains('open') ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-list"></i>';
    });
    navmenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navmenu.classList.remove('open');
        toggle.innerHTML = '<i class="bi bi-list"></i>';
      });
    });
  }

  /* ---------- scroll reveal ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- FAQ tabs + accordion ---------- */
  document.querySelectorAll('.faq-tabs').forEach(function (tabs) {
    var wrap = tabs.closest('.faq-wrap') || document;
    tabs.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        tabs.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        wrap.querySelectorAll('.faq-panel').forEach(function (p) { p.classList.remove('active'); });
        var target = wrap.querySelector('#' + btn.dataset.tab);
        if (target) target.classList.add('active');
      });
    });
  });
  document.querySelectorAll('.faq-item .faq-q').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.closest('.faq-item');
      var wasOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item').forEach(function (i) { i.classList.remove('open'); });
      if (!wasOpen) item.classList.add('open');
    });
  });

  /* ---------- destination / gallery filter ---------- */
  document.querySelectorAll('.dest-toolbar').forEach(function (bar) {
    bar.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        bar.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var filter = btn.dataset.filter;
        var grid = document.querySelector(bar.dataset.target);
        grid.querySelectorAll('[data-cat]').forEach(function (card) {
          var show = filter === 'semua' || card.dataset.cat === filter;
          card.style.display = show ? '' : 'none';
        });
      });
    });
  });

  /* ---------- testimonial slider ---------- */
  document.querySelectorAll('.testi-wrap').forEach(function (wrap) {
    var slides = wrap.querySelectorAll('.testi-slide');
    var dots = wrap.querySelectorAll('.testi-dots button');
    var idx = 0, timer;
    function show(i) {
      idx = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) { s.classList.toggle('active', n === idx); });
      dots.forEach(function (d, n) { d.classList.toggle('active', n === idx); });
    }
    dots.forEach(function (d, n) { d.addEventListener('click', function () { show(n); restart(); }); });
    var prev = wrap.querySelector('.testi-prev'), next = wrap.querySelector('.testi-next');
    if (prev) prev.addEventListener('click', function () { show(idx - 1); restart(); });
    if (next) next.addEventListener('click', function () { show(idx + 1); restart(); });
    function restart() { clearInterval(timer); timer = setInterval(function () { show(idx + 1); }, 6000); }
    if (slides.length) { show(0); restart(); }
  });

  /* ---------- lightbox ---------- */
  var lb = document.getElementById('lightbox');
  if (lb) {
    var lbImg = lb.querySelector('img');
    var lbCap = lb.querySelector('.lb-cap');
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
    var cur = 0;
    function openLb(i) {
      cur = i;
      var el = items[cur];
      lbImg.src = el.dataset.full || el.querySelector('img').src;
      lbCap.textContent = el.dataset.caption || '';
      lb.classList.add('open');
    }
    items.forEach(function (el, i) { el.addEventListener('click', function () { openLb(i); }); });
    var close = lb.querySelector('.lb-close');
    if (close) close.addEventListener('click', function () { lb.classList.remove('open'); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.classList.remove('open'); });
    var lp = lb.querySelector('.lb-prev'), ln = lb.querySelector('.lb-next');
    if (lp) lp.addEventListener('click', function () { openLb((cur - 1 + items.length) % items.length); });
    if (ln) ln.addEventListener('click', function () { openLb((cur + 1) % items.length); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') lb.classList.remove('open');
      if (e.key === 'ArrowRight' && ln) ln.click();
      if (e.key === 'ArrowLeft' && lp) lp.click();
    });
  }

  /* ---------- counters ---------- */
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var end = parseInt(el.dataset.count, 10);
        var start = 0, dur = 1400, t0 = performance.now();
        function step(t) {
          var p = Math.min((t - t0) / dur, 1);
          el.textContent = Math.floor(start + (end - start) * p).toLocaleString('id-ID');
          if (p < 1) requestAnimationFrame(step); else el.textContent = end.toLocaleString('id-ID');
        }
        requestAnimationFrame(step);
        cio.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { cio.observe(c); });
  }

  /* ---------- forms (statis, tanpa backend) ---------- */
  document.querySelectorAll('form[data-static-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = form.querySelector('.form-msg');
      if (msg) { msg.classList.add('ok'); msg.textContent = form.dataset.successMsg || 'Terima kasih! Pesan Anda telah terkirim.'; }
      form.reset();
    });
  });

  /* ---------- scroll top click ---------- */
  var st = document.querySelector('.scroll-top');
  if (st) st.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });

});
