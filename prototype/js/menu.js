/* Menu mobile (changement d'état 180 ms en CSS) et état de l'en-tête au défilement. */
(function () {
  var bouton = document.querySelector('.bouton-menu');
  var nav = document.getElementById('nav-principale');
  var entete = document.querySelector('.entete');

  if (bouton && nav) {
    var ouvrir = function (ouvert) {
      bouton.setAttribute('aria-expanded', String(ouvert));
      bouton.querySelector('.bouton-menu__texte').textContent = ouvert ? 'Fermer' : 'Menu';
      nav.classList.toggle('est-ouvert', ouvert);
    };
    bouton.addEventListener('click', function () {
      ouvrir(bouton.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && bouton.getAttribute('aria-expanded') === 'true') { ouvrir(false); bouton.focus(); }
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) ouvrir(false); });
    window.matchMedia('(min-width: 64rem)').addEventListener('change', function (m) { if (m.matches) ouvrir(false); });
  }

  if (entete) {
    var marque = function () { entete.classList.toggle('est-defile', window.scrollY > 8); };
    window.addEventListener('scroll', marque, { passive: true });
    marque();
  }
})();
