#!/usr/bin/env bash
# Compile puis remplace site/ d'un coup : l'ancienne version reste en ligne si le build échoue.
set -euo pipefail
cd "$(dirname "$0")/.."
BUN="${BUN_BIN:-/usr/local/bin/bun}"
"$BUN" install --frozen-lockfile
"$BUN" run build
test -s out/index.html
rm -rf site.old
if [ -d site ]; then mv site site.old; fi
mv out site
rm -rf site.old
