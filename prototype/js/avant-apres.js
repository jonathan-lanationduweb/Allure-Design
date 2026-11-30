/* Comparateur avant/après : un <input type="range"> natif porte l'accessibilité
   (flèches clavier, lecteurs d'écran) ; le CSS lit la variable --position. */
(function () {
  document.querySelectorAll('.avant-apres').forEach(function (bloc) {
    var curseur = bloc.querySelector('input[type="range"]');
    if (!curseur) return;
    var maj = function () {
      var v = Number(curseur.value);
      bloc.style.setProperty('--position', v + '%');
      curseur.setAttribute('aria-valuetext', v + ' % de la vue « avant » affichée');
    };
    curseur.addEventListener('input', maj);
    maj();
  });
})();
