#!/bin/sh
set -eu
npm run build
npm run check
git diff --exit-code HEAD -- docs || { echo 'Сначала сохраните изменения docs в main'; exit 1; }
test -z "$(git ls-files --others --exclude-standard docs)"
git fetch origin gh-pages
rev=$(git commit-tree HEAD:docs -p FETCH_HEAD -m "Сборка $(git rev-parse --short HEAD)")
git push origin "$rev:refs/heads/gh-pages"
