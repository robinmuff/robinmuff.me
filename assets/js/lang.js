(function () {
  var onDe = window.location.pathname.startsWith('/de');

  // Remember the chosen language; redirect from / to /de if German was chosen before
  if (!onDe && localStorage.getItem('lang') === 'de') {
    window.location.replace('/de');
    return;
  }

  document.querySelectorAll('.lang-toggle a').forEach(function (el) {
    el.addEventListener('click', function () {
      localStorage.setItem('lang', el.getAttribute('data-lang'));
    });
  });

  // Mobile menu
  var btn = document.getElementById('menu-btn');
  var nav = document.getElementById('nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  btn.addEventListener('click', function () {
    setMenu(!nav.classList.contains('open'));
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });

  // Navbar shadow and active section highlighting
  var navbar = document.querySelector('.navbar');
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav > a'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });

  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 8);
    var current = -1;
    sections.forEach(function (s, i) {
      if (s && s.getBoundingClientRect().top < window.innerHeight * 0.4) current = i;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = sections.length - 1;
    links.forEach(function (a, i) { a.classList.toggle('current', i === current); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  }
})();
