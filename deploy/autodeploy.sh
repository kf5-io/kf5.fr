#!/usr/bin/env bash
# Vérifie GitHub à intervalle régulier et déploie la dernière version (lancé par PM2).
set -u
cd "$(dirname "$0")/.."
BRANCH="${DEPLOY_BRANCH:-main}"
INTERVAL="${DEPLOY_INTERVAL:-30}"
log() { echo "[$(date '+%F %T')] $*"; }
log "Surveillance de origin/$BRANCH toutes les ${INTERVAL}s ($(git log -1 --format='%h %s'))"

while true; do
  if git fetch --quiet origin "$BRANCH"; then
    LOCAL=$(git rev-parse HEAD)
    REMOTE=$(git rev-parse "origin/$BRANCH")
    if [ "$LOCAL" != "$REMOTE" ]; then
      log "Nouvelle version : ${LOCAL:0:7} -> ${REMOTE:0:7}"
      CHANGED=$(git diff --name-only "$LOCAL" "$REMOTE")
      git reset --hard --quiet "origin/$BRANCH"
      if bash deploy/build.sh >/dev/null; then log "Site mis à jour"; else log "ERREUR : le build a échoué, l'ancienne version reste en ligne"; fi
      if echo "$CHANGED" | grep -qx 'server.mjs'; then pm2 restart kf5 >/dev/null && log "Serveur redémarré"; fi
      # Script ou config modifiés : on quitte, PM2 relance la nouvelle version.
      if echo "$CHANGED" | grep -qE '^(deploy/|ecosystem\.config\.cjs)'; then exit 0; fi
    fi
  else
    log "ERREUR : git fetch a échoué"
  fi
  sleep "$INTERVAL"
done
