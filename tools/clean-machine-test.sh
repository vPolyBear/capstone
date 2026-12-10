#!/usr/bin/env bash
# clean-machine-test.sh — the Week 16 acceptance test harness.
#
# Clones the exact tag you are about to submit into a throwaway directory, times
# the run, and writes a report you paste into docs/test-results.md.
#
# The harness does not run your project — it cannot, because this course is
# stack-agnostic and your project is yours. What it does is enforce the two rules
# that make the test mean anything: a genuinely fresh clone, and a human who is
# only allowed to follow the README.
#
# Usage:  bash clean-machine-test.sh <repo-url> <tag> [tester-name]
# Rule:   the author of the repository does NOT touch the keyboard and does NOT
#         speak. Write down every question the tester asks; each one is a README bug.

set -u

URL="${1:-}"
TAG="${2:-}"
TESTER="${3:-anonymous}"

if [ -z "$URL" ] || [ -z "$TAG" ]; then
  echo "usage: bash clean-machine-test.sh <repo-url> <tag> [tester-name]" >&2
  exit 2
fi

WORK="$(mktemp -d 2>/dev/null || mktemp -d -t cleanmachine)"
REPORT="$PWD/clean-machine-report.md"
START="$(date +%s)"

echo "==> cloning $URL at tag $TAG into $WORK"
if ! git clone --branch "$TAG" --depth 1 "$URL" "$WORK/app" 2>&1; then
  echo "CLONE FAILED. That is the result. A tag a stranger cannot clone is not a release." >&2
  exit 1
fi

CLONE_SECONDS=$(( $(date +%s) - START ))
SHA="$(git -C "$WORK/app" rev-parse HEAD)"
echo "==> cloned in ${CLONE_SECONDS}s at commit $SHA"

if [ ! -f "$WORK/app/README.md" ]; then
  echo "NO README.md AT THE TAG. Stop. There is nothing for the tester to follow." >&2
  exit 1
fi

echo
echo "-------------------------------------------------------------"
echo " Tester: $TESTER"
echo " Open $WORK/app/README.md and follow it. Nothing else."
echo " No hints from the author. No Googling the author's name."
echo " When the software is running — or when you give up — come back here."
echo "-------------------------------------------------------------"
echo
read -r -p "Press Enter when the attempt is over... " _

MINUTES=""; SUCCESS=""; STUCK=""; GUESSED=""
read -r -p "Did it run? (yes/no/partly): " SUCCESS
read -r -p "Minutes from clone to first successful run (or to giving up): " MINUTES
read -r -p "Where did you get stuck? (one line): " STUCK
read -r -p "What did you have to guess that the README did not say? " GUESSED

{
  echo "## Clean-machine acceptance test"
  echo
  echo "- Date: $(date '+%Y-%m-%d %H:%M')"
  echo "- Tester: $TESTER (not the author)"
  echo "- Repository: $URL"
  echo "- Tag: $TAG"
  echo "- Commit: $SHA"
  echo "- Clone time: ${CLONE_SECONDS}s"
  echo "- Ran successfully: $SUCCESS"
  echo "- Minutes to first successful run: $MINUTES"
  echo "- Got stuck at: $STUCK"
  echo "- Had to guess: $GUESSED"
  echo
  echo "Every 'had to guess' above is a README defect. File it, fix it, retest."
} > "$REPORT"

echo
echo "==> report written to $REPORT"
echo "==> throwaway clone left at $WORK — delete it with:  rm -rf \"$WORK\""