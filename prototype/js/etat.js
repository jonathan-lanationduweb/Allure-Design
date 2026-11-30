/* Chargé dans <head> sans defer (quelques lignes) : pose l'état avant le premier rendu.
   - remplace .sans-js par .js
   - .js-mouvement seulement si l'utilisateur accepte les animations
   - .voile-actif seulement à la première visite de la session, jamais en mouvement réduit */
(function () {
  var html = document.documentElement;
  html.classList.remove('sans-js');
  html.classList.add('js');

  var reduit = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduit) html.classList.add('js-mouvement');

  var forcer = /[?&]voile=1/.test(location.search); // démo du voile depuis la maquette
  var dejaVu = false;
  try { dejaVu = sessionStorage.getItem('ad-visite') === '1'; sessionStorage.setItem('ad-visite', '1'); } catch (e) { dejaVu = true; }
  if (!reduit && (!dejaVu || forcer)) html.classList.add('voile-actif');
})();
