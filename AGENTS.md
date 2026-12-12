# qbittorrent-panel

Multi-server qBittorrent panel. React frontend (`frontend/`), Go GraphQL backend (`cmd/`, `graph/`, `pkg/`).

## Rules

- **Go code: ask first.** Editing `.go` files is allowed, but get explicit approval before every Go change (or wait for
  the user to request it).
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
