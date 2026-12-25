#!/usr/bin/env bash
# Starts or stops the e2e stack: two fresh qBittorrent containers, the panel
# (Go server on :18080 serving frontend/dist, e2e/panel.e2e.yaml), the
# controllable stub Server (:18083, control :18084) and a second panel on
# :18090 that uses it (e2e/panel.stub.yaml), a panel with three working Servers
# on :18091 (e2e/panel.three.yaml) and a panel with only the stub on :18092
# (e2e/panel.stubonly.yaml).
#   stack.sh up    build, start containers, wait, start panel
#   stack.sh down  stop panel and containers, delete all state
set -euo pipefail

E2E_DIR="$(cd "$(dirname "$0")/.." && pwd)"
REPO_DIR="$(cd "$E2E_DIR/../.." && pwd)"
RUN_DIR="$E2E_DIR/.run"
COMPOSE=(docker compose -f "$E2E_DIR/docker-compose.yml")
PIDS_FILE="$RUN_DIR/pids"

declare -A API_KEYS=(
  [qbt1]=qbt_e2eTestKeyServerOne000000000
  [qbt2]=qbt_e2eTestKeyServerTwo000000000
)
declare -A PORTS=([qbt1]=18081 [qbt2]=18082)

wait_for() { # url, curl args...
  local url=$1; shift
  for _ in $(seq 1 60); do
    if curl -fsS -o /dev/null "$@" "$url"; then return 0; fi
    sleep 1
  done
  echo "Timed out waiting for $url" >&2
  return 1
}

up() {
  down
  mkdir -p "$RUN_DIR"
  for svc in qbt1 qbt2; do
    mkdir -p "$RUN_DIR/$svc/qBittorrent/config"
    sed "s/^WebUI\\\\APIKey=.*//" "$E2E_DIR/qbittorrent/qBittorrent.conf" \
      > "$RUN_DIR/$svc/qBittorrent/config/qBittorrent.conf"
    printf 'WebUI\\APIKey=%s\n' "${API_KEYS[$svc]}" \
      >> "$RUN_DIR/$svc/qBittorrent/config/qBittorrent.conf"
  done

  (cd "$REPO_DIR/frontend" && pnpm build)
  (cd "$REPO_DIR" && go build -o "$RUN_DIR/panel" ./cmd/graphqlServer)

  "${COMPOSE[@]}" up -d
  for svc in qbt1 qbt2; do
    wait_for "http://localhost:${PORTS[$svc]}/api/v2/app/version" \
      -H "Authorization: Bearer ${API_KEYS[$svc]}"
  done

  for port in 18080 18083 18084 18090 18091 18092; do
    if curl -s -o /dev/null "http://localhost:$port/"; then
      echo "Something already listens on :$port; stop it first." >&2
      return 1
    fi
  done
  # cd first: "cd && cmd &" would background a subshell and save its PID, not the process's.
  cd "$REPO_DIR"
  nohup node "$E2E_DIR/stub/stub-server.mjs" > "$RUN_DIR/stub.log" 2>&1 &
  echo $! >> "$PIDS_FILE"
  CONFIG_FILE="$E2E_DIR/panel.e2e.yaml" nohup "$RUN_DIR/panel" > "$RUN_DIR/panel.log" 2>&1 &
  echo $! >> "$PIDS_FILE"
  CONFIG_FILE="$E2E_DIR/panel.stub.yaml" nohup "$RUN_DIR/panel" > "$RUN_DIR/panel-stub.log" 2>&1 &
  echo $! >> "$PIDS_FILE"
  CONFIG_FILE="$E2E_DIR/panel.three.yaml" nohup "$RUN_DIR/panel" > "$RUN_DIR/panel-three.log" 2>&1 &
  echo $! >> "$PIDS_FILE"
  CONFIG_FILE="$E2E_DIR/panel.stubonly.yaml" nohup "$RUN_DIR/panel" > "$RUN_DIR/panel-stubonly.log" 2>&1 &
  echo $! >> "$PIDS_FILE"
  cd - > /dev/null
  wait_for "http://localhost:18084/mode"
  wait_for "http://localhost:18080/"
  wait_for "http://localhost:18090/"
  wait_for "http://localhost:18091/"
  wait_for "http://localhost:18092/"
  while read -r pid; do
    if ! kill -0 "$pid" 2>/dev/null; then
      echo "A stack process exited; see $RUN_DIR/*.log" >&2
      return 1
    fi
  done < "$PIDS_FILE"
  echo "e2e stack up: panel http://localhost:18080, stub panel http://localhost:18090, three-Server panel http://localhost:18091, stub-only panel http://localhost:18092"
}

down() {
  if [[ -f "$PIDS_FILE" ]]; then
    local pid
    while read -r pid; do
      kill "$pid" 2>/dev/null || true
      while kill -0 "$pid" 2>/dev/null; do sleep 0.2; done
    done < "$PIDS_FILE"
  fi
  "${COMPOSE[@]}" down --volumes --remove-orphans
  rm -rf "$RUN_DIR"
}

case "${1:-}" in
  up) up ;;
  down) down ;;
  *) echo "usage: $0 up|down" >&2; exit 2 ;;
esac
