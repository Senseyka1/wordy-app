#!/bin/sh
file=$(jq -r '.tool_input.file_path // empty')

case "$file" in
  "$CLAUDE_PROJECT_DIR"/*.ts | "$CLAUDE_PROJECT_DIR"/*.tsx | "$CLAUDE_PROJECT_DIR"/*.js) ;;
  *) exit 0 ;;
esac

cd "$CLAUDE_PROJECT_DIR" || exit 0
[ -f "$file" ] && [ -x node_modules/.bin/eslint ] || exit 0

# Exit code 2 sends the output back to Claude
node_modules/.bin/eslint --no-warn-ignored "$file" >&2 || exit 2
