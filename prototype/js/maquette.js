/* Barre de navigation de la maquette (absente du site final). */
(function () {
  var barre = document.querySelector('.barre-maquette');
  if (!barre) return;
  var bouton = barre.querySelector('button');
  var panneau = barre.querySelector('.barre-maquette__panneau');
  var basculer = function (ouvert) { bouton.setAttribute('aria-expanded', String(ouvert)); panneau.hidden = !ouvert; };
  bouton.addEventListener('click', function () { basculer(panneau.hidden); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panneau.hidden) { basculer(false); bouton.focus(); } });
  document.addEventListener('click', function (e) { if (!barre.contains(e.target)) basculer(false); });
  var ici = location.pathname.split('/').pop() || 'index.html';
  panneau.querySelectorAll('a').forEach(function (a) { if (a.getAttribute('href') === ici) a.setAttribute('aria-current', 'page'); });
})();
