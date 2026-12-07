(function () {
  'use strict';

  var doc = document.documentElement;
  doc.classList.add('js');

  // Links de WhatsApp: mensagem inicial definida em data-wa.
  var WA_NUMBER = '5531996984661';
  document.querySelectorAll('[data-wa]').forEach(function (link) {
    link.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(link.dataset.wa);
    link.target = '_blank';
    link.rel = 'noopener';
  });

  // Menu móvel.
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('menu-principal');
  var toggleLabel = toggle.querySelector('.sr-only');

  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggleLabel.textContent = open ? 'Fechar menu' : 'Abrir menu';
  }

  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });

  // Cabeçalho e botão flutuante conforme a rolagem.
  var header = document.querySelector('.site-header');
  var waFloat = document.querySelector('.wa-float');
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 8);
    waFloat.classList.toggle('is-visible', y > window.innerHeight * 0.6);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Entrada suave dos blocos ao rolar.
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (item) { observer.observe(item); });
  } else {
    items.forEach(function (item) { item.classList.add('is-in'); });
  }

  // Vídeos do YouTube: o player só é carregado no clique.
  document.querySelectorAll('[data-yt]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      var frame = document.createElement('iframe');
      frame.className = 'yt-frame ' + (link.dataset.ytShape === 'vertical' ? 'is-vertical' : 'is-wide');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + link.dataset.yt + '?autoplay=1&rel=0';
      frame.title = link.dataset.ytTitle;
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      link.replaceWith(frame);
      frame.focus();
    });
  });

  document.getElementById('ano').textContent = new Date().getFullYear();
})();
