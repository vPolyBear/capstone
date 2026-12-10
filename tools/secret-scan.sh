#!/usr/bin/env bash
# secret-scan.sh — sweep a capstone repository, working tree AND history, for the
# obvious shapes of credentials before you hand out the link or make it public.
#
# Usage:  bash secret-scan.sh [path-to-repo]
# Exit:   0 = nothing matched   1 = review every hit before you publish   2 = usage error
#
# This is a smoke test, not a guarantee. It catches the common shapes and the lazy
# variable names; it will also produce false positives (a line that reads
# `password = process.env.DB_PASSWORD` is fine). Read every hit. Dedicated scanners
# exist — gitleaks and trufflehog are the usual ones — and if you have one installed,
# run it too and check its own current documentation for the right subcommand.
#
# The rule that matters more than this script: if a real credential was ever committed,
# ROTATE IT. Rewriting history does not un-leak a key that has already been pushed.

set -u

REPO="${1:-.}"
cd "$REPO" 2>/dev/null || { echo "no such directory: $REPO" >&2; exit 2; }

if ! git rev-parse --git-dir >/dev/null 2>&1; then
  echo "not a git repository: $REPO" >&2
  exit 2
fi

# Well-known credential prefixes, private-key headers, and the assignment shapes
# people use when they mean to come back and fix it later.
PATTERNS='AKIA[0-9A-Z]{16}'
PATTERNS="$PATTERNS|ASIA[0-9A-Z]{16}"
PATTERNS="$PATTERNS|ghp_[A-Za-z0-9]{20,}"
PATTERNS="$PATTERNS|github_pat_[A-Za-z0-9_]{20,}"
PATTERNS="$PATTERNS|xox[abprs]-[A-Za-z0-9-]{10,}"
PATTERNS="$PATTERNS|sk_live_[A-Za-z0-9]{16,}"
PATTERNS="$PATTERNS|AIza[0-9A-Za-z_-]{30,}"
PATTERNS="$PATTERNS|-----BEGIN [A-Z ]*PRIVATE KEY-----"
PATTERNS="$PATTERNS|(api[_-]?key|apikey|access[_-]?key|private[_-]?key|client[_-]?secret)[[:space:]]*[:=][[:space:]]*[^[:space:]]{8,}"
PATTERNS="$PATTERNS|(secret|passwd|password|token|bearer)[[:space:]]*[:=][[:space:]]*[^[:space:]]{8,}"

FILENAMES='(^|/)\.env($|\.)|\.pem$|\.p12$|\.pfx$|(^|/)id_rsa$|(^|/)credentials$|\.keystore$|\.jks$'

hits=0

echo "== 1. Files that should never be tracked =========================="
tracked="$(git ls-files | grep -Ei "$FILENAMES" || true)"
if [ -n "$tracked" ]; then
  echo "$tracked"
  echo "   ^ tracked. Remove it, add it to .gitignore, and rotate what is inside."
  hits=1
else
  echo "   clean"
fi
echo

echo "== 2. Working tree ================================================"
tree_hits="$(git grep -nIE "$PATTERNS" -- . 2>/dev/null || true)"
if [ -n "$tree_hits" ]; then
  echo "$tree_hits" | head -n 40
  hits=1
else
  echo "   clean"
fi
echo

echo "== 3. Full history (this can take a minute) ======================="
# Note: the revisions must come AFTER the pattern and BEFORE any `--`, so there is
# no pathspec here on purpose. Putting `-- .` at the end makes git read the SHAs as
# paths and silently find nothing — a bug worth recognizing, because a scanner that
# always says "clean" is worse than no scanner at all.
hist_hits="$(git rev-list --all | xargs -n 40 git grep -nIE "$PATTERNS" 2>/dev/null || true)"
if [ -n "$hist_hits" ]; then
  echo "$hist_hits" | head -n 40
  echo "   ... (showing at most 40; rerun without head to see all)"
  hits=1
else
  echo "   clean"
fi
echo

if [ "$hits" -eq 0 ]; then
  echo "RESULT: nothing matched. Still eyeball your .gitignore before you publish."
  exit 0
fi

echo "RESULT: review every hit above. For each one, answer two questions:"
echo "  1. Is this a real credential, or a placeholder / an environment lookup?"
echo "  2. If real: has it been rotated? Publishing is not undoable."
exit 1