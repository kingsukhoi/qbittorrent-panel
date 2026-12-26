# Coding standards

Read at review. Each rule is a judgement call that no lint rule can check. Mechanical rules live in
`frontend/biome.json` and run with `make check`.

## Frontend

### Modals and drawers

- A modal uses `components/Modal.tsx` (native `<dialog>` + `showModal()`), never a raw `div` overlay. Biome already
  blocks a Headless UI `Dialog` import.
- Each modal is named by an `h1` through `labelledBy`.
- Initial focus is marked with `data-autofocus`. React `autoFocus` does not work in a `<dialog>`.
- A slide-in drawer or bottom sheet uses `components/Drawer.tsx` (native `<dialog>` + scroll-snap swipe), not `Modal`.

### Combobox inside a modal

A Headless UI `Combobox` inside a modal does not use `anchor`: that portals the list into `<body>`, behind the modal.
It uses `ref={showAsPopover} popover="manual" modal={false}`, the `.anchored-popover` class, and its own
`anchor-name`/`position-anchor` pair. When the component renders more than once, that pair is `useId()`-based. See
`frontend/src/lib/popover.ts`.

### Browser support

Firefox comes first, then Chrome/Edge. Safari is not a target.

- A UI change is checked in Firefox (Playwright `browserName: "firefox"`).
- A feature that Firefox ships is used without a fallback.
- A Chrome-only feature has a fallback that works in Firefox.

### GraphQL requests

Requests go through `src/lib/graphqlClient.ts` (a small `fetch` wrapper, no client library). URLs are built with
`getApiUrl()`.
