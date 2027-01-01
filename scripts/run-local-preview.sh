#!/usr/bin/env bash

set -u

PROJECT_DIR="/home/aayrapetyan/data4ai"
NODE_BIN_DIR="/home/aayrapetyan/.nvm/versions/node/v22.23.2/bin"
LOG_FILE="/tmp/data4ai-preview.log"

trap 'exit 0' INT TERM

cd "$PROJECT_DIR" || exit 1

while true; do
  printf '%s starting Vite\n' "$(date --iso-8601=seconds)" >> "$LOG_FILE"
  PATH="$NODE_BIN_DIR:$PATH" npm run dev -- --host 127.0.0.1 >> "$LOG_FILE" 2>&1
  exit_code=$?
  printf '%s Vite exited with status %s; restarting in 2 seconds\n' "$(date --iso-8601=seconds)" "$exit_code" >> "$LOG_FILE"
  sleep 2
done
