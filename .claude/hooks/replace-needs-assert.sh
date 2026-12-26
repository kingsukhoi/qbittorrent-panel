#!/bin/sh
# PreToolUse hook (Bash): block a Python replacement script with no assert.
# str.replace changes nothing when the old text does not match, and the
# command still succeeds, so an edit can be lost without any error.
cmd=$(jq -r '.tool_input.command // ""')

case "$cmd" in
*python*) ;;
*) exit 0 ;;
esac

if printf '%s' "$cmd" | grep -q '\.replace(' && ! printf '%s' "$cmd" | grep -q 'assert'; then
	echo "This script calls .replace() with no assert, so a text that does not match changes nothing and no error shows. Use the Edit tool, or put 'assert old in s' before each replace." >&2
	exit 2
fi
exit 0
