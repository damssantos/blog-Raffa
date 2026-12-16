#!/bin/zsh
cd "$(dirname "$0")"
if ! lsof -i :8080 >/dev/null 2>&1; then
  nohup python3 -m http.server 8080 >/dev/null 2>&1 &
  sleep 1
fi
open "http://localhost:8080"
