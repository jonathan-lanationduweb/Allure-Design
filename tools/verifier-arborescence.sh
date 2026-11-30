#!/usr/bin/env sh
# Refuse toute intégration qui contient un dossier .claude, un secret ou une archive de sauvegarde.
# Usage local : sh tools/verifier-arborescence.sh   (aussi lancé par la CI)
set -eu
echec=0

# 1. Dossiers .claude présents sur le disque (hors node_modules)
trouves=$(find . -type d -name .claude -not -path "./node_modules/*" 2>/dev/null || true)
if [ -n "$trouves" ]; then
  echo "ERREUR : dossier .claude présent :"; echo "$trouves"; echec=1
fi

# 2. Chemins suivis par git
if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  suivis=$(git ls-files | grep -E '(^|/)\.claude(/|$)|(^|/)\.env($|\.)|\.(sql|sql\.gz|wpress|pem|key)$|(^|/)wp-config\.php$' | grep -v '\.env\.example$' || true)
  if [ -n "$suivis" ]; then
    echo "ERREUR : fichiers interdits suivis par git :"; echo "$suivis"; echec=1
  fi
fi

[ "$echec" -eq 0 ] && echo "Arborescence conforme."
exit "$echec"
