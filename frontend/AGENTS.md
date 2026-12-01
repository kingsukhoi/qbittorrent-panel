# qbittorrent-panel — Frontend

Multi-server qBittorrent panel. React frontend, Go GraphQL backend.

## Rules

- **No Go code.** Frontend only.
- **Run `pnpm build` after changes — verify no type errors.**
- **Run `pnpm format --write` before reporting done**
- GraphQL requests go through `src/lib/graphqlClient.ts` (small `fetch` wrapper, no client library). Build URLs with `getApiUrl()`.
- All modals use Headless UI `Dialog` — not raw divs.

## Stack

- React 19, Vite
- TanStack Router (routing)
- TanStack Query v5 (data fetching)
- Custom `fetch` GraphQL client (`lib/graphqlClient.ts`)
- Tailwind CSS v4
- Headless UI v2 (modals/dialogs)
- Lucide React (icons)

## Key files

```
src/
  lib/api.ts                   — getApiUrl(), uses VITE_API_BASE_URL || window.location.origin
  lib/graphqlClient.ts         — GraphQL client instance
  lib/queryClient.ts           — TanStack Query client (staleTime: 0, retry: 1)
  hooks/useTorrents.ts         — polls every 2s
  hooks/useCategories.ts       — polls every 5s
  hooks/useTorrentMutations.ts — pause / resume / createCategory mutations
  queries.ts                   — all GraphQL query/mutation strings
  components/
    Toolbar.tsx                — top bar; plus button dropdown (add torrent / add category)
    Sidebar.tsx                — filter panel (category / server / tracker), sticky clear button
    TorrentTable.tsx           — main torrent list
    DetailsPanel.tsx           — torrent details + trackers
    UploadTorrentModal.tsx     — headlessui Dialog
    CreateCategoryModal.tsx    — headlessui Dialog; server dropdown with torrent counts
```

## GraphQL schema

See `../graph/*.graphqls` for queries and mutations.

## Dev workflow

```bash
# From repo root
make dev      # Vite dev server + Go server (VITE_API_BASE_URL=http://localhost:8080)
```

Backend serves frontend from `./frontend/dist`. Production: `VITE_API_BASE_URL` unset — `window.location.origin` used,
requests go to same origin.