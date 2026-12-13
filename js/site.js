(function () {
  var root = document.documentElement;

  /* language ------------------------------------------------------------ */
  var saved = localStorage.getItem('lang');
  var lang = saved === 'en' ? 'en' : 'ro';
  setLang(lang);

  function setLang(l) {
    root.dataset.lang = l;
    root.lang = l;
    localStorage.setItem('lang', l);
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.set === l));
    });
  }
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.set); });
  });

  /* sticky bar hairline -------------------------------------------------- */
  var bar = document.getElementById('bar');
  var onScroll = function () { bar.classList.toggle('stuck', window.scrollY > 8); };
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  /* reveal --------------------------------------------------------------- */
  var items = document.querySelectorAll('.rise, .uncover, .stamp');
  if (!('IntersectionObserver' in window) ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  document.getElementById('yr').textContent = new Date().getFullYear();
})();
