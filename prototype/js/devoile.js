/* Dévoilement des cadres photo (500 ms) à l'entrée dans l'écran.
   Inactif si .js-mouvement est absent (mouvement réduit) : les cadres restent visibles. */
(function () {
  var html = document.documentElement;
  var cadres = document.querySelectorAll('[data-devoile]');
  if (!cadres.length) return;
  if (!html.classList.contains('js-mouvement') || !('IntersectionObserver' in window)) {
    cadres.forEach(function (c) { c.classList.add('est-visible'); });
    return;
  }
  // Les cadres déjà dans le premier écran sont dévoilés tout de suite (pas d'attente de l'observateur)
  var hauteur = window.innerHeight;
  var restants = [];
  cadres.forEach(function (c) {
    var r = c.getBoundingClientRect();
    if (r.top < hauteur && r.bottom > 0) {
      void c.offsetWidth; // l'état masqué est calculé : la transition de 500 ms se joue
      c.classList.add('est-visible');
    } else restants.push(c);
  });
  cadres = restants;
  // Filet de sécurité : rien ne reste masqué si l'observateur ne se déclenche pas
  window.addEventListener('load', function () {
    setTimeout(function () {
      cadres.forEach(function (c) {
        var r = c.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) c.classList.add('est-visible');
      });
    }, 300);
  });
  var obs = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('est-visible'); obs.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  cadres.forEach(function (c) { obs.observe(c); });

  // Rejouer depuis le guide visuel
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-rejouer]');
    if (!b) return;
    var cible = document.getElementById(b.getAttribute('data-rejouer'));
    if (!cible) return;
    cible.classList.remove('est-visible');
    void cible.offsetWidth;
    requestAnimationFrame(function () { cible.classList.add('est-visible'); });
  });
})();
