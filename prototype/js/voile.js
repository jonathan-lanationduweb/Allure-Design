/* Voile de chargement : disparaît dès que le premier écran est prêt (DOM + image principale),
   plafond 450 ms, aucun délai minimum. Ne capture ni clics ni clavier (pointer-events: none,
   aucun piège de focus). Filet de sécurité CSS : animation de sortie à 450 ms si ce script échoue. */
(function () {
  var html = document.documentElement;
  if (!html.classList.contains('voile-actif')) return;
  var voile = document.querySelector('.voile');
  if (!voile) return;

  var parti = false;
  function retirer() {
    if (parti) return;
    parti = true;
    voile.classList.add('est-parti');
    setTimeout(function () { html.classList.remove('voile-actif'); }, 300);
  }

  setTimeout(retirer, 450);

  var principale = document.querySelector('[data-image-principale] img');
  if (!principale || principale.complete) { retirer(); return; }
  principale.addEventListener('load', retirer, { once: true });
  principale.addEventListener('error', retirer, { once: true });
})();
