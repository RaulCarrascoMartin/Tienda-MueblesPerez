#!/usr/bin/env bash
# Shared lookup of the GitHub Project linked to this repository.
set -euo pipefail

OWNER=$(gh repo view --json owner --jq .owner.login)
PROJECT=$(gh api graphql -F owner='{owner}' -F repo='{repo}' \
  -f query='query($owner:String!,$repo:String!){repository(owner:$owner,name:$repo){projectsV2(first:1){nodes{number}}}}' \
  --jq '.data.repository.projectsV2.nodes[0].number // empty')
[ -n "$PROJECT" ] || { echo "El repositorio no tiene ningún Project vinculado" >&2; exit 1; }

move_card() { # issue number, status name
  local project_id field option card
  project_id=$(gh project view "$PROJECT" --owner "$OWNER" --format json --jq .id)
  field=$(gh project field-list "$PROJECT" --owner "$OWNER" --format json \
    --jq '.fields[] | select(.name=="Status") | .id')
  option=$(gh project field-list "$PROJECT" --owner "$OWNER" --format json \
    --jq ".fields[] | select(.name==\"Status\") | .options[] | select(.name==\"$2\") | .id")
  card=$(gh project item-list "$PROJECT" --owner "$OWNER" --limit 1000 --format json \
    --jq ".items[] | select(.content.number==$1) | .id")
  [ -n "$card" ] || { echo "El issue #$1 no está en el Project" >&2; return 1; }
  gh project item-edit --project-id "$project_id" --id "$card" \
    --field-id "$field" --single-select-option-id "$option" >/dev/null \
    || { echo "No se ha podido mover la tarjeta del issue #$1" >&2; return 1; }
}
