# Frontend accessibility & modern-web fixes — Progress

Plan: [PLAN.md](PLAN.md)
Status legend: `[ ]` todo · `[~]` in progress · `[x]` done · `[-]` skipped

## Phase 1 — Dialogs
- [x] 1.1 Close button labels
- [x] 1.2 Remove-file button label
- [x] 1.3 Initial focus on Cancel in destructive confirms (`data-autofocus`, Headless UI v2's hook; avoids biome `noAutofocus`)
- [x] 1.4 DeleteConfirmModal error handling (try/catch, inline `role="alert"`, dialog stays open)
- [x] 1.5 `role="alert"` on error divs (also RssRuleEditor)
- [x] 1.6 File input moved out of drop-zone button

## Phase 2 — Torrent table
- [x] 2.1 `aria-sort` on primary sort `<th>` only, arrows `aria-hidden`, `scope="col"`
- [x] 2.2 Table `aria-label="Torrents"`
- [x] 2.3 Keyboard row selection (Name cell is a `<button>`; click bubbles to row handler)
- [x] 2.4 New `SelectToggle` (aria-pressed + aria-label incl. status) replaces checkbox-in-button on desktop and mobile; select-all checkbox labelled
- [x] 2.5 Resize slider `aria-valuemax=800`, keyboard clamp [50, 800]
- [x] 2.6 `.qbt-deferred-card` (content-visibility + contain-intrinsic-size) on mobile cards index ≥ 15

## Phase 3 — Progress bar
- [x] 3.1 Removed inner fallback text

## Phase 4 — Forms
- [x] 4.1 `focus:outline-none` → `focus-visible:outline-2` accent outline (7 inputs incl. toolbar search)
- [x] 4.2 Rule editor inputs `text-base sm:text-sm` (toolbar search `text-base md:text-sm`)
- [x] 4.3 autocorrect/autocapitalize/spellcheck off: feed URL, category path, must/must-not, episode filter, save path, search
- [x] 4.4 Submit disabled only while pending (Create category, Add feed, Rule editor). Server combobox validated on submit with focus + inline error; blank rule name shows error.

## Phase 5 — Tabs
- [x] 5.1 DetailsPanel: tablist/tab/tabpanel, aria-selected/controls/labelledby, roving tabindex, Arrow/Home/End; per-instance ids (desktop + mobile copies); mobile sheet `aria-label`
- [x] 5.1b RssPanel Feeds/Rules toggle: `aria-pressed` (segmented control, not tabs)

## Verification
- [x] `pnpm check` — clean (only pre-existing biome schema version info)
- [x] `tsc --noEmit` — clean
- [x] `vite build` — clean
- [-] `pnpm test` — no test files exist in repo (pre-existing)
- [ ] Manual keyboard + VoiceOver pass — needs a human in a browser
- [x] `graphify update .`

## Log
- 2026-11-30 — Audit done, plan written.
- 2026-11-30 — All phases implemented. Extras beyond plan: toolbar search label/type, select-all label, RssPanel toggle, DetailsPanel mobile sheet label.
- Lint notes: tabpanel `tabIndex={0}` dropped (biome `noNoninteractiveTabindex`); RssPanel `role="group"` dropped (biome `useSemanticElements`). No suppressions added.
