#!/usr/bin/env bash
set -euo pipefail

# agent_runner.sh
# Simple loop controller around any "agent" command.
# - Enforces a maximum number of iterations
# - Exposes iteration counters via env vars
# - Logs each run into markdown files under ./runs/<agent-name>/
#
# Canonical agent names (used for folder names under ./runs/):
#   orchestrator              - coordinates multi-agent workflows
#   planner                   - builds implementation plans
#   frontend-nextjs-expert    - Next.js / frontend tasks
#   backend-scalability-expert- backend / DB scalability work
#   debugger                  - debugging and error diagnosis
#   explore                   - fast codebase exploration
#   shell                     - shell / build / tooling
#   browser-use               - browser automation and UI tests
#   general-purpose           - generic all-around agent
#   fixer                     - catch-all “fix something” agent
#
# Usage:
#   ./agent_runner.sh <agent-name> <max-iterations> -- <agent command...>
#
# Example:
#   ./agent_runner.sh fixer 3 -- npm test
#
# From PowerShell:
#   bash ./agent_runner.sh fixer 3 -- npm test
#
# Optional trigger word gating (case-insensitive):
#   - Environment:
#       AGENT_TRIGGER_WORD     # e.g. "ORCHESTRATE"
#       AGENT_TRIGGER_MESSAGE  # full message text to inspect
#   - If AGENT_TRIGGER_WORD is set and not found inside AGENT_TRIGGER_MESSAGE
#     (ignoring case), the script exits immediately without running the agent.

KNOWN_AGENTS=(
  "orchestrator"
  "planner"
  "frontend-nextjs-expert"
  "backend-scalability-expert"
  "debugger"
  "explore"
  "shell"
  "browser-use"
  "general-purpose"
  "fixer"
)

normalize_agent_name() {
  local raw="$1"
  local lower="${raw,,}"

  # Map common synonyms/variants to canonical agent names.
  case "$lower" in
    orchestrate|orchestrator|orch)
      echo "orchestrator"
      return 0
      ;;
    plan|planner)
      echo "planner"
      return 0
      ;;
  esac

  # Exact match against known agents (case-insensitive).
  for a in "${KNOWN_AGENTS[@]}"; do
    if [ "$lower" = "$a" ]; then
      echo "$a"
      return 0
    fi
  done

  # Fallback: sanitize into a safe folder name.
  # - lower-case
  # - spaces -> dashes
  # - strip characters outside [a-z0-9_-]
  local sanitized
  sanitized="$(echo "$lower" | tr ' ' '-' | tr -cd 'a-z0-9_-')"
  if [ -z "$sanitized" ]; then
    sanitized="agent"
  fi
  echo "$sanitized"
}

if [ "$#" -lt 4 ]; then
  cat <<'EOF'
Usage:
  ./agent_runner.sh <agent-name> <max-iterations> -- <agent command...>

Example:
  ./agent_runner.sh fixer 3 -- npm test

Notes:
  - All logs are written under ./runs/<agent-name>/
  - Environment variables per iteration:
      AGENT_NAME
      AGENT_ITERATION
      AGENT_MAX_ITERATIONS
EOF
  exit 1
fi

AGENT_NAME_RAW="$1"
AGENT_NAME="$(normalize_agent_name "$AGENT_NAME_RAW")"
MAX_ITERATIONS="$2"
shift 2

if ! [[ "$MAX_ITERATIONS" =~ ^[0-9]+$ ]] || [ "$MAX_ITERATIONS" -le 0 ]; then
  echo "max-iterations must be a positive integer" >&2
  exit 1
fi

# Warn if the provided agent name does not match any known canonical agent.
is_known=0
for a in "${KNOWN_AGENTS[@]}"; do
  if [ "${AGENT_NAME,,}" = "$a" ]; then
    is_known=1
    break
  fi
done
if [ "$is_known" -eq 0 ]; then
  echo "WARNING: Unrecognized agent name '$AGENT_NAME_RAW'; using normalized name '$AGENT_NAME'." >&2
  echo "Known agents: ${KNOWN_AGENTS[*]}" >&2
fi

if [ "$1" != "--" ]; then
  echo "Expected '--' after <max-iterations>" >&2
  exit 1
fi
shift 1

if [ "$#" -eq 0 ]; then
  echo "No agent command provided" >&2
  exit 1
fi

AGENT_CMD=( "$@" )

# Optional trigger word gating using environment variables.
# If AGENT_TRIGGER_WORD is set and not found (case-insensitive) in
# AGENT_TRIGGER_MESSAGE, skip running the agent entirely.
if [ -n "${AGENT_TRIGGER_WORD:-}" ]; then
  trigger_word_lower="${AGENT_TRIGGER_WORD,,}"
  message_lower="${AGENT_TRIGGER_MESSAGE:-}"
  message_lower="${message_lower,,}"

  if [[ "$message_lower" != *"$trigger_word_lower"* ]]; then
    echo "Trigger word '$AGENT_TRIGGER_WORD' not found in message; skipping run for agent '$AGENT_NAME'." >&2
    exit 0
  fi
fi

ROOT_DIR="$(pwd)"
RUNS_DIR="$ROOT_DIR/runs"
AGENT_DIR="$RUNS_DIR/$AGENT_NAME"
mkdir -p "$AGENT_DIR"

START_TS="$(date -u +"%Y-%m-%dT%H:%M:%SZ")"

iteration=1
LAST_ITERATION_FILE=""
LAST_EXIT_CODE=0

while [ "$iteration" -le "$MAX_ITERATIONS" ]; do
  export AGENT_NAME
  export AGENT_ITERATION="$iteration"
  export AGENT_MAX_ITERATIONS="$MAX_ITERATIONS"

  ITERATION_ID="$(printf '%03d' "$iteration")"
  ITERATION_BASENAME="iteration-${ITERATION_ID}"
  RAW_LOG_FILE="$AGENT_DIR/${ITERATION_BASENAME}.log"
  MD_LOG_FILE="$AGENT_DIR/${ITERATION_BASENAME}.md"

  ITERATION_TS_START="$(date -u +"%Y-%m-%dT%H:%M:%SZ")"

  {
    echo "=== Agent run start ==="
    echo "Agent: $AGENT_NAME"
    echo "Iteration: $iteration / $MAX_ITERATIONS"
    echo "Started: $ITERATION_TS_START"
    echo "Command: ${AGENT_CMD[*]}"
    echo
    "${AGENT_CMD[@]}"
    echo
    echo "=== Agent run end ==="
  } >"$RAW_LOG_FILE" 2>&1 || LAST_EXIT_CODE=$?

  ITERATION_TS_END="$(date -u +"%Y-%m-%dT%H:%M:%SZ")"

  {
    echo "# Agent \`$AGENT_NAME\` - Iteration $iteration"
    echo
    echo "- Iteration: $iteration / $MAX_ITERATIONS"
    echo "- Started: $ITERATION_TS_START"
    echo "- Finished: $ITERATION_TS_END"
    echo "- Exit code: $LAST_EXIT_CODE"
    echo "- Command: \`${AGENT_CMD[*]}\`"
    echo
    echo "## Raw output"
    echo
    echo '```'
    cat "$RAW_LOG_FILE"
    echo '```'
  } >"$MD_LOG_FILE"

  LAST_ITERATION_FILE="$MD_LOG_FILE"

  # Stop early if the agent succeeded and set AGENT_STOP_ON_SUCCESS=1
  if [ "${AGENT_STOP_ON_SUCCESS:-0}" = "1" ] && [ "$LAST_EXIT_CODE" -eq 0 ]; then
    break
  fi

  iteration=$((iteration + 1))
done

END_TS="$(date -u +"%Y-%m-%dT%H:%M:%SZ")"

FINISH_FILE="$AGENT_DIR/Finish.md"

{
  echo "# Agent \`$AGENT_NAME\` - Final Iteration Summary"
  echo
  echo "- Started at: $START_TS"
  echo "- Finished at: $END_TS"
  echo "- Max iterations allowed: $MAX_ITERATIONS"
  echo "- Final iteration run: $((iteration - 1))"
  echo "- Final exit code: $LAST_EXIT_CODE"
  echo "- Last iteration file: \`$(basename "$LAST_ITERATION_FILE")\`"
  echo
  echo "## Final iteration details"
  echo
  if [ -n "$LAST_ITERATION_FILE" ] && [ -f "$LAST_ITERATION_FILE" ]; then
    cat "$LAST_ITERATION_FILE"
  else
    echo "_No iteration logs recorded._"
  fi
} >"$FINISH_FILE"

echo "Agent '$AGENT_NAME' finished. Logs in: $AGENT_DIR"

