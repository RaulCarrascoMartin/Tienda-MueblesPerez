#!/usr/bin/env bash
# Usage: issue_in_progress.sh N
set -euo pipefail
[[ ${1:-} =~ ^[0-9]+$ ]] || { echo "Uso: issue_in_progress.sh N" >&2; exit 1; }
source "$(dirname "$0")/lib_project.sh"

move_card "$1" "In Progress"
echo "Issue #$1 en In Progress"
