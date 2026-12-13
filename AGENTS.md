# qbittorrent-panel

Multi-server qBittorrent panel. React frontend (`frontend/`), Go GraphQL backend (`cmd/`, `graph/`, `pkg/`).

## Rules

- **Go code: ask first.** Editing `.go` files is allowed, but get explicit approval before every Go change (or wait for
  the user to request it).
- **`make e2e-up` and `make e2e-down`: allowed without asking.** They start and remove the e2e Docker stack
  (`frontend/e2e/docker-compose.yml`). This approval covers only those targets with the compose file as it is now: ports
  bound to 127.0.0.1, no extra privileges.
- **Read-only Docker commands: allowed without asking.** Commands that only report and change no container, image,
  volume or network: `docker ps`, `docker logs`, `docker inspect`, `docker images`, `docker version`, `docker info`,
  `docker stats --no-stream`, `docker compose ps`, `docker compose logs`, `docker compose config`. `docker exec` is not
  read-only.
  Any other container command, or a change that adds privileges or host access to that stack, still needs approval.
- Frontend-specific rules live in `frontend/AGENTS.md`.

## GraphQL schema

`graph/*.graphqls` — queries and mutations. Code generated with gqlgen (`gqlgen.yml`).

## Dev workflow

```bash
# From repo root
make dev      # Vite dev server (:3000) + Go server (:8080); Vite proxies /query and /uploadTorrent to :8080
```

Backend serves frontend from `./frontend/dist`. Production: `VITE_API_BASE_URL` unset — `window.location.origin` used,
requests go to same origin.
