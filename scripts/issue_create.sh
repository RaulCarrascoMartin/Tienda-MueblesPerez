#!/usr/bin/env bash
# Usage: issue_create.sh "title" "description" [feature|bug]
set -euo pipefail
[ $# -ge 2 ] || { echo 'Uso: issue_create.sh "título" "descripción" [feature|bug]' >&2; exit 1; }
label=${3:-feature}
case $label in feature|bug) ;; *) echo "Etiqueta no válida: $label" >&2; exit 1 ;; esac
source "$(dirname "$0")/lib_project.sh"

url=$(gh issue create --title "$1" --body "$2" --label "$label")
number=${url##*/}
# The Project workflow may have added it already.
gh project item-add "$PROJECT" --owner "$OWNER" --url "$url" >/dev/null 2>&1 || true
move_card "$number" "Todo"
echo "Issue #$number creado. En el tablero, en Todo"
