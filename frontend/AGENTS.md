# qbittorrent-panel — Frontend

React frontend for the multi-server qBittorrent panel. Repo-wide rules (Go backend, dev workflow): see `../AGENTS.md`.

## Rules

- **Frontend changes: consult the `modern-web-guidance` skill first** for any HTML/CSS/client-side JS work.
- **Run `make check` (repo root) before reporting done.** `pnpm check --write` fixes lint and format problems.
- **Modal, drawer, combobox, GraphQL request or a browser feature new to the panel: read `../CODING_STANDARDS.md`
  first.** It holds the panel's rules and gotchas for each.

## Stack

- React 19, Vite
- TanStack Router (routing)
- TanStack Query v5 (data fetching)
- Custom `fetch` GraphQL client (`lib/graphqlClient.ts`)
- Tailwind CSS v4
- Native `<dialog>` for modals; Headless UI v2 for comboboxes/menus
- Lucide React (icons)

## Key files

```
src/
  lib/api.ts                   — getApiUrl(), uses VITE_API_BASE_URL || window.location.origin
  lib/graphqlClient.ts         — GraphQL client instance
  lib/queryClient.ts           — TanStack Query client (staleTime: 0, retry: 1)
  hooks/useTorrents.ts         — polls every 2s
  hooks/useCategories.ts       — polls every 5s
  hooks/useTorrentMutations.ts — pause / resume / recheck / delete / createCategory mutations
  queries.ts                   — all GraphQL query/mutation strings
  components/
    Toolbar.tsx                — top bar; plus button dropdown (add torrent / add category)
    Sidebar.tsx                — filter panel (category / server / tracker), sticky clear button
    TorrentTable.tsx           — main torrent list
    DetailsPanel.tsx           — torrent details + trackers
    Modal.tsx                  — shared native <dialog> wrapper
    Drawer.tsx                 — swipeable <dialog> drawer (left) / bottom sheet (bottom)
    UploadTorrentModal.tsx     — upload .torrent files
    CreateCategoryModal.tsx    — server dropdown with torrent counts
```

## GraphQL schema

See `../graph/*.graphqls` for queries and mutations.
