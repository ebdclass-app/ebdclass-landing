/* EBD Class — páginas internas. Só o menu do celular e o índice: aqui não há
 * estatística, Pixel nem aviso de cookies (isso é do landing.js, na página principal). */
(function () {
  'use strict';
  var doc = document;
  var nav = doc.querySelector('.nav');
  var burger = doc.querySelector('.burger');
  var menu = doc.getElementById('menu');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.classList.toggle('open', open);
  }
  burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Índice do documento: aberto no computador; no celular abre no toque e fecha ao escolher.
  var indice = doc.querySelector('.indice');
  if (indice) {
    var largo = window.matchMedia('(min-width:1000px)');
    var ajustar = function () { indice.open = largo.matches; };
    ajustar();
    largo.addEventListener('change', ajustar);
    indice.addEventListener('click', function (e) { if (e.target.closest('a') && !largo.matches) indice.open = false; });
  }

  // Quem chega por um link direto (privacidade.html#cookies) parava fora do lugar: a fonte
  // carrega depois e muda a altura do texto. Acerta uma vez, se a pessoa ainda não rolou.
  var alvo = location.hash.length > 1 && doc.getElementById(location.hash.slice(1));
  if (alvo) {
    var mexeu = false;
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (ev) {
      window.addEventListener(ev, function () { mexeu = true; }, { passive: true, once: true });
    });
    window.addEventListener('load', function () {
      doc.fonts.ready.then(function () { if (!mexeu) alvo.scrollIntoView({ behavior: 'instant', block: 'start' }); });
    });
  }
})();
