# Frontend accessibility & modern-web fixes — Plan

Source: modern-web-guidance audit (2026-11-30) of `frontend/src` against guides
`dialog`, `progress`, `sortable-table`, `responsive-table`, `forms`,
`validate-input-after-interaction`, `dark-mode`, `defer-rendering-heavy-content`.

## Constraints

- Frontend only — no `.go` changes.
- No `biome-ignore` suppressions without asking first.
- Keep Headless UI `Dialog` (already accessible); native `<dialog>` migration is out of scope.
- Dark-only theme stays as-is (no light theme).
- Keep `matchMedia` table/card switch in `App.tsx` (no container-query rewrite).

## Verification (after each phase)

```sh
cd frontend
pnpm check        # biome
pnpm build        # vite build && tsc
pnpm test         # vitest
cd .. && graphify update .
```

Manual: keyboard-only pass (Tab / Shift+Tab / Enter / Space / Esc) through touched UI; VoiceOver spot check on dialogs and table headers.

---

## Phase 1 — Dialogs

| # | Task | Files |
|---|------|-------|
| 1.1 | `aria-label="Close"` on X close buttons | `CreateCategoryModal.tsx`, `AddRssFeedModal.tsx`, `UploadTorrentModal.tsx` |
| 1.2 | `aria-label={`Remove ${file.name}`}` on file remove button | `UploadTorrentModal.tsx` |
| 1.3 | `autoFocus` on Cancel in destructive confirms | `ConfirmDialog.tsx`, `DeleteConfirmModal.tsx` |
| 1.4 | try/catch in `handleConfirm`, show error in dialog (`role="alert"`) | `DeleteConfirmModal.tsx` |
| 1.5 | `role="alert"` on existing error divs | `CreateCategoryModal.tsx`, `AddRssFeedModal.tsx`, `UploadTorrentModal.tsx` |
| 1.6 | Move hidden `<input type="file">` out of drop-zone `<button>` (sibling) | `UploadTorrentModal.tsx` |

Done when: every dialog button has an accessible name; Delete dialog opens with focus on Cancel; failed delete shows message and dialog stays open.

## Phase 2 — Torrent table

| # | Task | Files |
|---|------|-------|
| 2.1 | `aria-sort="ascending\|descending"` on sorted `<th>` only; arrows `aria-hidden`; `scope="col"` | `TorrentTable.tsx` |
| 2.2 | Accessible table name (`aria-label="Torrents"` or visually-hidden `<caption>`) | `TorrentTable.tsx` |
| 2.3 | Keyboard row selection on desktop (Name cell as `<button>` calling `onTorrentSelect`, keep row click for mouse) | `TorrentTable.tsx` |
| 2.4 | Mobile select button: `aria-label` + `aria-pressed`, drop nested read-only `<input>` (draw checked state with icon) | `TorrentTable.tsx` |
| 2.5 | Resize slider: `aria-valuemax` = column `maxSize` (800), clamp keyboard delta to [50, 800] | `TorrentTable.tsx` |
| 2.6 | (Optional) `content-visibility: auto` + `contain-intrinsic-size: auto none auto 72px` on mobile cards after first screenful | `TorrentTable.tsx`, `styles.css` |

Done when: can Tab to a row and open details with Enter; screen reader announces "Name, sorted ascending"; no nested interactive elements.

## Phase 3 — Progress bar

| # | Task | Files |
|---|------|-------|
| 3.1 | Remove ignored fallback text inside `<progress>` | `ProgressBar.tsx` |

## Phase 4 — Forms

| # | Task | Files |
|---|------|-------|
| 4.1 | Replace `focus:outline-none` with visible `focus-visible` outline/ring in shared input classes | `RssRuleEditor.tsx`, `AddRssFeedModal.tsx`, `CreateCategoryModal.tsx`, `UploadTorrentModal.tsx` |
| 4.2 | Rule editor inputs ≥16px on mobile (`text-base sm:text-sm`) to stop iOS zoom | `RssRuleEditor.tsx` |
| 4.3 | `autoCorrect="off" autoCapitalize="none" spellCheck={false}` on URL, path, filter, regex fields | `AddRssFeedModal.tsx`, `CreateCategoryModal.tsx`, `RssRuleEditor.tsx` |
| 4.4 | Stop disabling submit for empty fields; rely on `required` + native validation; disable only while pending | `CreateCategoryModal.tsx`, `AddRssFeedModal.tsx` |

Note 4.4: Headless UI `ComboboxInput` for server needs `required` (or manual check with focus + error) since it is not a native select.

## Phase 5 — Details panel tabs (not guide-backed)

| # | Task | Files |
|---|------|-------|
| 5.1 | `role="tablist"` / `role="tab"` / `aria-selected` / `aria-controls`, `role="tabpanel"`; arrow-key navigation (or switch to Headless UI `TabGroup`) | `DetailsPanel.tsx`, possibly `RssPanel.tsx` |

## Out of scope

- Native `<dialog>` migration, light theme, container-query layout, Go/backend.
