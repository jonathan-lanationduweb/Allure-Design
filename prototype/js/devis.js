/* Formulaire de devis — MAQUETTE : aucune donnée n'est envoyée.
   Validation côté client (rappel : la validation serveur reste obligatoire en v3),
   et sélecteur d'états pour présenter succès, erreur et envoi indisponible. */
(function () {
  var form = document.getElementById('form-devis');
  if (!form) return;
  var zone = document.getElementById('devis-retour');
  var gabarits = {
    succes: document.getElementById('modele-succes'),
    erreur: document.getElementById('modele-erreur'),
    indispo: document.getElementById('modele-indispo')
  };

  var messages = {
    nom: 'Indiquez votre nom.',
    email: 'Indiquez une adresse e-mail valide, par exemple nom@domaine.fr.',
    telephone: 'Indiquez un numéro de téléphone à 10 chiffres.',
    commune: 'Indiquez la commune du chantier.',
    projet: 'Décrivez votre projet en quelques mots (20 caractères minimum).',
    consentement: 'Votre accord est nécessaire pour que nous puissions vous recontacter.'
  };

  function erreurDe(champ) {
    var id = champ.id;
    var v = champ.type === 'checkbox' ? champ.checked : champ.value.trim();
    if (champ.required && !v) return messages[id];
    if (id === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return messages.email;
    if (id === 'telephone' && v && v.replace(/[\s.\-]/g, '').replace(/^\+33/, '0').length !== 10) return messages.telephone;
    if (id === 'projet' && v && v.length < 20) return messages.projet;
    return '';
  }

  function afficher(champ, msg) {
    var zoneErr = document.getElementById(champ.id + '-erreur');
    champ.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (zoneErr) zoneErr.textContent = msg;
  }

  form.querySelectorAll('input, textarea, select').forEach(function (c) {
    if (!c.id || !messages[c.id]) return;
    c.addEventListener('blur', function () { if (c.value || c.getAttribute('aria-invalid')) afficher(c, erreurDe(c)); });
    c.addEventListener('input', function () { if (c.getAttribute('aria-invalid') === 'true') afficher(c, erreurDe(c)); });
  });

  function montrer(etat) {
    zone.innerHTML = '';
    if (!etat) return;
    zone.appendChild(gabarits[etat].content.cloneNode(true));
    var titre = zone.querySelector('h2');
    if (titre) { titre.setAttribute('tabindex', '-1'); titre.focus(); }
    form.hidden = etat === 'succes';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var premier = null;
    form.querySelectorAll('input, textarea').forEach(function (c) {
      if (!c.id || !messages[c.id]) return;
      var msg = erreurDe(c);
      afficher(c, msg);
      if (msg && !premier) premier = c;
    });
    var resume = document.getElementById('resume-erreurs');
    if (premier) {
      resume.hidden = false;
      resume.focus();
      return;
    }
    resume.hidden = true;
    var bouton = form.querySelector('[type="submit"]');
    bouton.setAttribute('aria-disabled', 'true');
    bouton.textContent = 'Envoi en cours…';
    setTimeout(function () {
      bouton.removeAttribute('aria-disabled');
      bouton.textContent = 'Envoyer ma demande';
      montrer(etatDemo || 'succes');
    }, 600);
  });

  // Sélecteur d'états (maquette uniquement)
  var etatDemo = null;
  document.querySelectorAll('[data-etat-devis]').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('[data-etat-devis]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true');
      var etat = b.getAttribute('data-etat-devis');
      etatDemo = etat === 'formulaire' ? null : etat;
      form.hidden = false;
      document.getElementById('resume-erreurs').hidden = true;
      if (etat === 'validation') { form.requestSubmit(); return; }
      montrer(etatDemo);
    });
  });

  zone.addEventListener('click', function (e) {
    if (e.target.closest('[data-recommencer]')) { form.hidden = false; form.reset(); montrer(null); document.getElementById('nom').focus(); }
  });
})();
