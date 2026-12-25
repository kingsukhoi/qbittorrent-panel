# qbittorrent-panel — Frontend

React frontend for the multi-server qBittorrent panel. Repo-wide rules (Go backend, dev workflow): see `../AGENTS.md`.

## Rules

- **Frontend changes: consult the `modern-web-guidance` skill first** for any HTML/CSS/client-side JS work.
- **Run `pnpm build` after changes — verify no type errors.**
- **Run `pnpm format --write` before reporting done**
- GraphQL requests go through `src/lib/graphqlClient.ts` (small `fetch` wrapper, no client library). Build URLs with
  `getApiUrl()`.
- All modals use `components/Modal.tsx` (native `<dialog>` + `showModal()`) — not Headless UI `Dialog` or raw divs.
  Name each with an `h1` via `labelledBy`; mark initial focus with `data-autofocus` (React `autoFocus` won't work).
- Headless UI `Combobox` inside a modal: don't use `anchor` (it portals into `<body>`, behind the modal). Use
  `ref={showAsPopover} popover="manual" modal={false}` plus the `.anchored-popover` class and a unique
  `anchor-name`/`position-anchor` pair (`useId()`-based when the component renders more than once). See
  `lib/popover.ts`.
- Slide-in drawers and bottom sheets use `components/Drawer.tsx` (native `<dialog>` + scroll-snap swipe), not
  `Modal`.
- **Browser support:** Firefox first, then Chrome/Edge; Safari is not a target. Check every UI change in Firefox
  (Playwright: `browserName: "firefox"`). Use a feature without fallback once Firefox ships it; a Chrome-only
  feature needs a fallback that works in Firefox.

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
