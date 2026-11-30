"""Assemble la maquette statique.

Sources : prototype/src/parts/*.html (en-tête, pied, barre de maquette)
          prototype/src/pages/*.html (corps de page + en-tête de métadonnées)
Sortie  : prototype/html/*.html

Même découpage que le futur thème à blocs : parts/ = parties de modèle,
pages/ = gabarits. Python 3.9+ sans dépendance.

Raccourcis disponibles dans les pages :
  {{photo nom=salon-lumineux forme=large alt="…" legende="…" tailles="100vw" principale fixe}}
  {{pilule nom=nuancier}}   petite photo décorative insérée dans un titre
Formes : paysage, portrait, haut, carre, large, bandeau.
"""
import json
import re
import shlex
import time
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent / "prototype"
SRC, SORTIE = RACINE / "src", RACINE / "html"
PHOTOS = RACINE / "assets" / "images" / "photos"
DIMENSIONS = json.loads((PHOTOS / "dimensions.json").read_text(encoding="utf-8"))
SITE = "https://www.allure-design.com"
VERSION = int(time.time())  # contourne le cache navigateur pendant la revue

GABARIT = """<!doctype html>
<html lang="fr" class="sans-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titre}</title>
<meta name="description" content="{description}">
<!-- Maquette : non indexable. La version d'audit SEO retire cette balise. -->
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="{canonical}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400..500&amp;display=swap">
{precharge}
<link rel="stylesheet" href="../css/variables.css?v={v}">
<link rel="stylesheet" href="../css/base.css?v={v}">
<link rel="stylesheet" href="../css/layout.css?v={v}">
<link rel="stylesheet" href="../css/components.css?v={v}">
<link rel="stylesheet" href="../css/pages.css?v={v}">{css_page}
<link rel="icon" href="../assets/logo/logo-ad-vert.svg" type="image/svg+xml">
<script src="../js/etat.js?v={v}"></script>
{scripts}
</head>
<body class="{classe}">
{entete}
<main id="contenu" tabindex="-1">
{corps}
</main>
{pied}
{maquette}
</body>
</html>
"""

SCRIPTS_COMMUNS = ["voile", "menu", "devoile", "maquette"]


def options(arguments):
    jetons = shlex.split(arguments)
    opts = {k: v for k, _, v in (j.partition("=") for j in jetons if "=" in j)}
    drapeaux = {j for j in jetons if "=" not in j}
    return opts, drapeaux


def fichier(nom, largeur):
    return f"../assets/images/photos/{nom}-{largeur}.webp"


def srcset(nom):
    d = DIMENSIONS[nom]
    return ", ".join(f"{fichier(nom, t)} {t}w" for t in d["tailles"]), d


def photo(arguments, precharges):
    opts, drapeaux = options(arguments)
    nom = opts["nom"]
    jeu, d = srcset(nom)
    defaut = d["tailles"][min(1, len(d["tailles"]) - 1)]
    largeur, hauteur = d["tailles"][-1], round(d["h"] * d["tailles"][-1] / d["l"])
    tailles = opts.get("tailles", "(min-width: 64rem) 50vw, 100vw")
    principale = "principale" in drapeaux
    if principale:
        precharges.append(f'<link rel="preload" as="image" imagesrcset="{jeu}" imagesizes="{tailles}" fetchpriority="high">')
    chargement = 'fetchpriority="high"' if principale else 'loading="lazy"'
    attributs = (' data-image-principale' if principale else '') + ('' if "fixe" in drapeaux else ' data-devoile')
    legende = opts.get("legende", "")
    fig_legende = f'\n  <figcaption class="legende">{legende}</figcaption>' if legende else ''
    return (
        f'<figure class="photo photo--{opts.get("forme", "paysage")}">\n'
        f'  <div class="photo__cadre"{attributs}>\n'
        f'    <img src="{fichier(nom, defaut)}" srcset="{jeu}" sizes="{tailles}" alt="{opts.get("alt", "")}" width="{largeur}" height="{hauteur}" decoding="async" {chargement}>\n'
        f'    <span class="photo__credit">Illustration</span>\n'
        f'  </div>{fig_legende}\n</figure>'
    )


def pilule(arguments):
    opts, _ = options(arguments)
    nom = opts["nom"]
    d = DIMENSIONS[nom]
    return f'<img class="titre-photo" src="{fichier(nom, 640)}" alt="" width="640" height="{round(d["h"] * 640 / d["l"])}" decoding="async">'


def lire_meta(texte):
    m = re.match(r"\s*<!--(.*?)-->", texte, re.S)
    meta = {}
    if m:
        for ligne in m.group(1).strip().splitlines():
            cle, _, val = ligne.partition(":")
            meta[cle.strip()] = val.strip()
        texte = texte[m.end():]
    return meta, texte


def main():
    parts = {p.stem: p.read_text(encoding="utf-8") for p in (SRC / "parts").glob("*.html")}
    SORTIE.mkdir(exist_ok=True)
    for page in sorted((SRC / "pages").glob("*.html")):
        meta, corps = lire_meta(page.read_text(encoding="utf-8"))
        precharges = []
        corps = re.sub(r"\{\{photo (.*?)\}\}", lambda m: photo(m.group(1), precharges), corps, flags=re.S)
        corps = re.sub(r"\{\{pilule (.*?)\}\}", lambda m: pilule(m.group(1)), corps)
        entete = parts["entete"]
        nav = meta.get("nav", "")
        if nav:
            entete = entete.replace(f'data-nav="{nav}"', f'data-nav="{nav}" aria-current="page"')
        scripts = SCRIPTS_COMMUNS + [s.strip() for s in meta.get("scripts", "").split(",") if s.strip()]
        html = GABARIT.format(
            v=VERSION,
            titre=meta.get("titre", "Allure Design"),
            description=meta.get("description", ""),
            canonical=SITE + meta.get("url", "/"),
            precharge="\n".join(precharges[:1]),
            scripts="\n".join(f'<script src="../js/{s}.js?v={VERSION}" defer></script>' for s in scripts),
            classe=meta.get("classe", ""),
            entete='' if meta.get('gabarit') == 'nu' else entete.strip(),
            corps=corps.strip(),
            pied='' if meta.get('gabarit') == 'nu' else parts["pied"].strip(),
            css_page=''.join(f'\n<link rel="stylesheet" href="../css/{c.strip()}.css?v={VERSION}">' for c in meta.get('css', '').split(',') if c.strip()),
            maquette=parts["maquette"].strip(),
        )
        (SORTIE / page.name).write_text(html, encoding="utf-8")
        print("-", page.name)


if __name__ == "__main__":
    main()
