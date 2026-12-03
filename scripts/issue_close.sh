#!/usr/bin/env bash
# Usage: issue_close.sh N
set -euo pipefail
[[ ${1:-} =~ ^[0-9]+$ ]] || { echo "Uso: issue_close.sh N" >&2; exit 1; }
source "$(dirname "$0")/lib_project.sh"

gh issue close "$1" >/dev/null
move_card "$1" "Done"
echo "Issue #$1 cerrado y en Done"
