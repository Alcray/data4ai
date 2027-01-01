#!/usr/bin/env bash

set -eu

SESSION_NAME="data4ai-preview"
RUNNER="/home/aayrapetyan/data4ai/scripts/run-local-preview.sh"

if /usr/bin/tmux has-session -t "$SESSION_NAME" 2>/dev/null; then
  exit 0
fi

exec /usr/bin/tmux new-session -d -s "$SESSION_NAME" "$RUNNER"
