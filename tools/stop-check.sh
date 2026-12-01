#!/usr/bin/env bash
# The Wise Human. Copyright (c) 2026. Source-available; not for reuse. See LICENSE.md.
# The Stop hook's check (pass OA, .claude/settings.json). Claude Code runs a project's Stop hook at the end of every reply and stops a
# command hook at its time limit (600 seconds unless the hook sets one), so ./check.sh, which takes about three and a half hours, never
# finished there, and every reply in a local session waited ten minutes for nothing. In plain terms: when a file under src/, tests/,
# tools/ or docs/ is newer than the last time this check passed in this tree, it runs the three fastest checks a change most often
# breaks (spelling and style, curriculum coverage and the stories test, about three seconds together); when nothing changed it does
# nothing. A failure exits 2 with what the failing test printed on stderr, which Claude Code hands back to Claude as the reason to keep
# working, once: on a reply the hook already kept going (stop_hook_active in the hook's input) it exits 0, so a failure Claude cannot
# fix never loops. ./check.sh still runs whole at a pass's end.
# Since round one's code read of pass OA (its MF5) each test is read to its last line, its summary, as check.sh reads a step. The hook
# had looked only for a count of failures or the word FAIL, and a test that stops with an error prints neither, as every test stops at
# its import when src/logic.mjs or src/stories.mjs does not parse, so such a tree passed and was stamped, and the hook stayed quiet
# until another file changed. Now a test passes only when it exits 0, its last line says "<n> passed, 0 failed" and none of its lines
# starts with FAIL. The stamp is this tree's own, named from its folder (one file in /tmp had served every tree on the machine, so a
# pass in one tree hid an older failing change in another), and the hook reads its input only when that is not a terminal, so run by
# hand it no longer waits for the terminal to close. bash tools/stop-check.sh --selftest runs it on made trees (check.sh step 3l).
set -u

# Why a test failed, for Claude to fix: its FAIL lines, or its last lines when it printed none (a crash's error and where it stopped).
why() { if printf '%s\n' "$1" | grep -q '^FAIL'; then printf '%s\n' "$1" | grep '^FAIL' | head -n 20; else printf '%s\n' "$1" | tail -n 15; fi; }

# The self-test: this script copied into made trees in a temporary folder, each with a made src/stories.mjs and three made tests where
# the real ones stand, run there as Claude Code runs it (the tree's folder in CLAUDE_PROJECT_DIR, the input on stdin), its stamps kept
# in the temporary folder too (TMPDIR), each case read by its exit code and, where it fails, by what it says. It ends with a summary
# line, "<n> passed, <m> failed", which check.sh reads, and exits 1 when a case failed.
selftest() {
  local root pass=0 fail=0 code err
  root=$(mktemp -d) || { echo "no temporary folder"; return 1; }
  mkdir -p "$root/tmp"
  # A made tree: src/stories.mjs as given, the three tests passing (each writes a line to ran.txt, outside the folders the hook
  # watches, so a run of the tests can be counted), and this script in tools/.
  mktree() { local t; t=$(mktemp -d "$root/tree.XXXXXX") || return 1; mkdir -p "$t/src" "$t/tests" "$t/tools" "$t/docs"; printf '%s\n' "${1:-export const OK = 1;}" > "$t/src/stories.mjs"
    for x in spelling coverage stories; do made "$t" "$x" "console.log('PASS - made'); console.log(''); console.log('3 passed, 0 failed');"; done
    cp "$0" "$t/tools/stop-check.sh"; printf '%s' "$t"; }
  # A made test: it records its run, reads src/stories.mjs as the real stories test does (so a source that does not parse stops it at
  # its import), and then does what the case gives.
  made() { printf "import { appendFileSync } from 'node:fs'; appendFileSync(new URL('../ran.txt', import.meta.url), '%s\\\\n');\n%s\n%s\n" "$2" \
    "$([ "$2" = stories ] && echo "await import('../src/stories.mjs');")" "$3" > "$1/tests/$2.test.mjs"; }
  # The hook run as Claude Code runs it, on a tree, with the input given (none when the second word is -), its exit code in code and
  # its stderr in err.
  hook() { local t=$1; shift; if [ "${1:-}" = - ]; then err=$(TMPDIR="$root/tmp" CLAUDE_PROJECT_DIR="$t" bash "$t/tools/stop-check.sh" 2>&1 >/dev/null < /dev/null); code=$?
    else err=$(printf '%s' "$1" | TMPDIR="$root/tmp" CLAUDE_PROJECT_DIR="$t" bash "$t/tools/stop-check.sh" 2>&1 >/dev/null); code=$?; fi; }
  ok() { if [ "$2" = 0 ]; then pass=$((pass + 1)); echo "PASS - $1"; else fail=$((fail + 1)); echo "FAIL - $1 (exit $code; said: $(printf '%s' "$err" | head -n 4 | tr '\n' ' '))"; fi; }
  ran() { [ -f "$1/ran.txt" ] && wc -l < "$1/ran.txt" | tr -d ' ' || echo 0; }
  local off='{"session_id":"made","hook_event_name":"Stop","stop_hook_active":false}' t a b before
  # 1. The tree as it is passes, runs each test once and leaves its stamp.
  t=$(mktree); hook "$t" "$off"; ok "the tree as it is passes and runs its three tests once" "$([ "$code" = 0 ] && [ "$(ran "$t")" = 3 ] && ls "$root"/tmp/edu_stop_check.*.stamp > /dev/null 2>&1; echo $?)"
  # 2. Nothing changed since its pass: it passes again and runs no test; a change after it runs them again.
  hook "$t" "$off"; ok "with nothing changed since its pass it passes and runs no test" "$([ "$code" = 0 ] && [ "$(ran "$t")" = 3 ]; echo $?)"
  sleep 1; printf '%s\n' 'export const OK = 2;' > "$t/src/stories.mjs"; hook "$t" "$off"
  ok "a file changed after its pass runs the tests again" "$([ "$code" = 0 ] && [ "$(ran "$t")" = 6 ]; echo $?)"
  # 3. A tree whose src/stories.mjs does not parse fails, exit 2, naming the stories test and the error it stopped on (the old hook
  # passed it and stamped it), with no input as with input that says false.
  t=$(mktree 'export const BROKEN = ;'); hook "$t" "$off"
  ok "a tree whose src/stories.mjs does not parse fails, naming the stories test and its SyntaxError" "$([ "$code" = 2 ] && printf '%s' "$err" | grep -q 'tests/stories.test.mjs exited 1' && printf '%s' "$err" | grep -q 'SyntaxError'; echo $?)"
  hook "$t" -; ok "with no input at all it fails the same tree" "$([ "$code" = 2 ]; echo $?)"
  hook "$t" "$off"; ok "a failed tree is not stamped, so it fails again on the next reply, and its runs leave no mark behind" "$([ "$code" = 2 ] && ! ls "$root"/tmp/edu_stop_check.*.stamp.* > /dev/null 2>&1; echo $?)"
  # 4. A reply the hook already kept going passes, whatever the tree, so it never blocks twice in a row; the key in either spacing.
  hook "$t" '{"session_id":"made","stop_hook_active":true}'; ok "stop_hook_active true passes a failing tree (the hook never blocks twice in a row)" "$([ "$code" = 0 ]; echo $?)"
  hook "$t" '{
  "hook_event_name": "Stop",
  "stop_hook_active": true
}'; ok "stop_hook_active true, spaced as the hooks reference prints it, passes too" "$([ "$code" = 0 ]; echo $?)"
  hook "$t" '{"last_assistant_message":"I set \"stop_hook_active\": true in the example.","stop_hook_active":false}'
  ok "the words stop_hook_active true inside Claude's last message do not pass a failing tree" "$([ "$code" = 2 ]; echo $?)"
  # 5. What a test prints, each case on a tree of its own: a FAIL line with its count, a FAIL line under a summary of 0 failed, a
  # summary that is not the last line, nothing at all, and a clean summary with exit code 1.
  t=$(mktree); made "$t" coverage "console.log('FAIL - a planted gap'); console.log(''); console.log('2 passed, 1 failed');"; hook "$t" "$off"
  ok "a test that prints FAIL fails, its FAIL line handed back" "$([ "$code" = 2 ] && printf '%s' "$err" | grep -q '^FAIL - a planted gap'; echo $?)"
  t=$(mktree); made "$t" spelling "console.log('FAIL - a planted slip'); console.log(''); console.log('3 passed, 0 failed');"; hook "$t" "$off"
  ok "a FAIL line fails under a summary that says 0 failed" "$([ "$code" = 2 ]; echo $?)"
  t=$(mktree); made "$t" spelling "console.log('3 passed, 0 failed'); console.log('Error: something after the summary');"; hook "$t" "$off"
  ok "a test whose last line is not its summary fails" "$([ "$code" = 2 ] && printf '%s' "$err" | grep -q 'its last line: Error: something after the summary'; echo $?)"
  t=$(mktree); made "$t" coverage ""; hook "$t" "$off"; ok "a test that prints nothing fails" "$([ "$code" = 2 ]; echo $?)"
  t=$(mktree); made "$t" stories "console.log('3 passed, 0 failed'); process.exitCode = 1;"; hook "$t" "$off"
  ok "a test that exits 1 under a clean summary fails" "$([ "$code" = 2 ] && printf '%s' "$err" | grep -q 'tests/stories.test.mjs exited 1'; echo $?)"
  # 6. Each tree its own stamp: a tree broken before another tree passes still fails (with one stamp for every tree, the second tree's
  # newer stamp hid the first tree's older change).
  b=$(mktree 'export const BROKEN = ;'); sleep 1; a=$(mktree); hook "$a" "$off"; before=$code; hook "$b" "$off"
  ok "a pass in one tree does not hide an older failing change in another" "$([ "$before" = 0 ] && [ "$code" = 2 ]; echo $?)"
  # 7. A file a test changes while it runs is read again next time: the stamp is the mark made before the tests began (a stamp touched
  # after them, as the old hook's was, is newer than such a file, which was then never read again).
  t=$(mktree); made "$t" spelling "import { utimesSync } from 'node:fs'; const now = new Date(); utimesSync(new URL('../src/stories.mjs', import.meta.url), now, now); console.log('3 passed, 0 failed');"
  hook "$t" "$off"; before=$(ran "$t"); hook "$t" "$off"
  ok "a file changed while the tests ran is read again on the next reply" "$([ "$code" = 0 ] && [ "$before" = 3 ] && [ "$(ran "$t")" = 6 ]; echo $?)"
  # 8. Run by hand at a terminal with no input, it does not wait for the terminal: a pseudo-terminal from script, held open by a sleep
  # whose stderr goes nowhere (so it holds no pipe of check.sh's open), under a ten-second limit (the old read waited there until the
  # limit stopped it, where this run takes well under a second). Only where script takes util-linux's -qec, as Linux's does.
  if script -qec true /dev/null > /dev/null 2>&1 < /dev/null; then t=$(mktree)
    TMPDIR="$root/tmp" CLAUDE_PROJECT_DIR="$t" timeout 10 script -qec "bash '$t/tools/stop-check.sh'" /dev/null > /dev/null 2>&1 < <(exec sleep 12 2>/dev/null); code=$?; err=''
    ok "run by hand at a terminal with no input, it does not wait for the terminal" "$([ "$code" = 0 ] && [ "$(ran "$t")" = 3 ]; echo $?)"
  else echo "NOTE - the terminal case needs script with util-linux's -qec, which this machine's script does not take, so it was not run"; fi
  rm -rf "$root"
  echo ""; echo "$pass passed, $fail failed"; [ "$fail" = 0 ]
}
if [ "${1:-}" = --selftest ]; then selftest; exit $?; fi

cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/..}" || exit 0
# The input: Claude Code hands a command hook its input as JSON on stdin (the hooks reference). Run by hand at a terminal there is
# none, and cat would wait for the terminal to close, so stdin is read only when it is not a terminal.
input=''; [ -t 0 ] || input=$(cat 2>/dev/null)
# stop_hook_active is true when Claude Code is already continuing as a result of a stop hook (the hooks reference's Stop input), and
# then this passes, so the hook never blocks twice in a row; a quote inside a string, as in Claude's last message, is written \" in
# JSON, so words there never match.
case "$input" in *'"stop_hook_active":true'*|*'"stop_hook_active": true'*) exit 0 ;; esac
# This tree's stamp: one for each tree on the machine, named from the tree's own folder (its physical path, so two ways to one folder
# share it), in the system's temporary folder, so nothing is written inside the tree.
stamp="${TMPDIR:-/tmp}/edu_stop_check.$(pwd -P | cksum | cut -d' ' -f1).stamp"
if [ -f "$stamp" ] && [ -z "$(find src tests tools docs -newer "$stamp" -type f -print -quit 2>/dev/null)" ]; then exit 0; fi
# The run's mark, made before the tests begin and kept as the stamp only when all three pass, so a file changed while they ran is
# newer than the stamp and is read again on the next reply.
mark=$(mktemp "$stamp.XXXXXX" 2>/dev/null) || mark=''
trap '[ -n "$mark" ] && rm -f "$mark"' EXIT
# Each test run alone and read to its last line, its summary, as check.sh reads a step (a test that stops with an error prints no
# FAIL line): it passes only when it exits 0, its last line says "<n> passed, 0 failed" and none of its lines starts with FAIL.
failures=''
for t in spelling coverage stories; do
  out=$(node "tests/$t.test.mjs" 2>&1); code=$?; last=$(printf '%s\n' "$out" | tail -n 1)
  if [ "$code" = 0 ] && printf '%s\n' "$last" | grep -qE '^[0-9]+ passed, 0 failed$' && ! printf '%s\n' "$out" | grep -q '^FAIL'; then continue; fi
  failures="$failures
tests/$t.test.mjs exited $code; its last line: ${last:-(nothing)}
$(why "$out")"
done
if [ -n "$failures" ]; then printf 'The fast checks failed after this change (each test is read to its last line, its summary):%s\n' "$failures" >&2; exit 2; fi
if [ -n "$mark" ]; then mv -f "$mark" "$stamp" && mark=''; else touch "$stamp"; fi
exit 0
