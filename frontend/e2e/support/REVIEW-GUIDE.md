# E2E review guide

## Read first

- `frontend/e2e/support/test.ts`: import `test`, `action`, `verify`, `watchAppearance` from here. Its `test` is case-steps' `test` plus the stack lock and the stub reset. Never import from `case-steps.ts` directly.
- `frontend/e2e/support/servers.ts`: the test Servers and the helpers that build preconditions through qBittorrent's API.
- `frontend/e2e/support/panel.ts`: `TorrentsPage`, the page object of the Torrents page and its sidebar filters, and `ServerSettingsPage`, the page object of the Server settings page.

## The stack

`make e2e-up` (repo root) starts two qBittorrent 5.3.1 containers and the panel at http://localhost:18080 (Playwright `baseURL`). The panel manages three Servers:

- `SERVER_ONE` http://localhost:18081 and `SERVER_TWO` http://localhost:18082: real, working.
- `UNAVAILABLE_SERVER_URL` http://localhost:18089: nothing listens there; it is always unavailable.

The stack is shared across tests and runs. Never rely on data already in it. Tests run one at a time (`workers: 1`), because each clears and seeds the same Servers. Separate Playwright runs wait for each other through a lock taken in global setup (`support/stack-lock.ts`).

### The stub panel

Some cases need a Server whose behaviour the test changes. The stack also runs:

- a second panel at `STUB_PANEL_URL` (http://localhost:18090). It manages `SERVER_ONE` and the stub Server `STUB_SERVER_URL` (http://localhost:18083), and no closed-port Server;
- the stub Server, which forwards to `SERVER_TWO` (`STUB_BACKEND`). Seed its torrents on `STUB_BACKEND` with the usual helpers.

Switch the stub with `setStubMode(request, mode)`: `"proxy"` (working), `"refuse"` (connection refused), `"hang"` (never answers; the panel gives up on it after 5 s per request), `"files-error"` (works, but each torrent's file list request fails), `"prefs-no-upnp"` (works, but its Server settings leave out `upnp`, so the row "Use UPnP / NAT-PMP port forwarding from my router" reads "not supported" for the stub Server). Every test starts in `"proxy"`. Open the stub panel with `new TorrentsPage(page, STUB_PANEL_URL)`.

## Building preconditions

Call the helpers with Playwright's `request` fixture, before opening the page.

- `removeAllTorrents(request, server)` at the start of each test, for both working Servers. It does not remove categories, so give categories `uniqueName()` names.
- `addStoppedTorrent(request, server, name, { category?, tracker? })`: a stopped one-file torrent with metadata. `tracker` sets its announce URL. Nothing downloads. It resolves with the torrent's info hash (40 lowercase hex characters).
- `makeTorrentFile(name, tracker?)`: the bytes of such a .torrent, e.g. to upload through the panel (write it to `test.info().outputPath(...)` first).
- `addStoppedMagnet(request, server, name)`: a stopped torrent added by magnet link with a random hash and no trackers. Its metadata never arrives, so it has no file list.
- `createCategory(request, server, category)`: create a category before adding torrents to it.
- `uniqueName(prefix)`: names no other test uses.

Each helper resolves only once qBittorrent lists the torrent.

## The page

- `new TorrentsPage(page)`, then `await torrents.open()`: goes to `/torrents` and waits for the first torrents response.
- `torrents.torrent(name)`: the torrent's name in the list.
- `torrents.loadError`: the alert "Failed to load: …" with its Retry button. It shows when no Server answered the request, e.g. after choosing only the unavailable Server: "Failed to load: all servers unavailable: http://localhost:18089: …".
- `torrents.unavailableWarning(url)`: the sidebar warning "server <url> unavailable: …" listed below the Servers filter.
- `await torrents.openFilter("Servers" | "Categories" | "Trackers" | "Tracker status")` returns the open listbox. `torrents.option(list, label)` is one option, matched by its label at the start of its accessible name.
  - Option names: "All 2", "http://localhost:18081 1", and for the unavailable Server "http://localhost:18089 unavailable" (a "—" instead of the count, a warning icon).
  - Click an option to choose it. The URL then carries `?server=…`. Choosing "All" clears it.

The panel polls torrents every 2 s. After a filter change, wait with web-first assertions (`expect(...).toBeVisible()`), not timeouts.

## Other parts of the page

- Torrent details: click a torrent's row; the details panel below the list has tabs "General", "Files (n)" and "Trackers" (`role="tab"`, tab list "Torrent details").
- Adding a torrent: the toolbar button titled "Add torrent" opens a dialog with a file picker, a "Category (Optional)" combobox and an "Upload" button. Errors show inside the dialog.

## Absence checks

For "X is not shown", first wait for a positive sign that the page has the new data (a torrent that should be listed is visible, or `loadError` is visible), then assert the count of X is 0.

## Run one spec

From `frontend/`, with the stack up: `pnpm exec playwright test e2e/specs/review/C1.spec.ts`

## Phone layout (native dialog sheets)

- `test.use(PHONE)` from `support/panel.ts` puts the test on a Pixel 7 screen with touch. Tap with `locator.tap()`.
- `new PhoneSheets(page)`: `row(name)` is a torrent's row in the phone list, `details` the Torrent details sheet, `detailsTabs` its tab list, `filters` the Menu drawer (dialog "Menu": the Views links, then the torrent filters).
- A sheet counts as open when `detailsTabs` is in the viewport (`toBeInViewport()`): the dialog can be open while its sheet is still off screen. It counts as closed when the dialog is hidden (`toBeHidden()`).
- While a sheet's dialog is open the rest of the page is inert: a tap on the list waits forever, so assert the sheet closed first.
- Before tapping inside a drawer or sheet, wait until it has finished sliding in: `sheets.expectDetailsOpen()` / `sheets.expectFiltersOpen()`. A tap during the slide can land on the dim area and close it (the slide is slower in Firefox).
- Specs run in Firefox and Chromium (`playwright.config.ts` projects). `PHONE` turns on `isMobile` only in Chromium; Firefox has no such emulation.
- The add category dialog lists only the servers that have torrents: seed one torrent on each server it should offer.

## Server settings page

Source: `frontend/src/pages/ServerSettingsPage.tsx` (page), `frontend/src/lib/serverSettings.ts` (field list, labels, sections, majority rule).

### Preconditions

- Call `resetConnectionSettings(request)` first in every Server settings test. It sets `CONNECTION_DEFAULTS` on both working Servers. Earlier tests may have left other values.
- After the reset, every Connection section reads "all match" except "Listening port", which reads "1 differ": the containers pick different listen ports ("Port used for incoming connections" is Server-specific). To make that certain, set `listen_port` to 6881 and 6882 on the two Servers.
- Then change what the case needs with `setServerSettings(request, server, { key: value })` (qBittorrent preference keys, e.g. `max_uploads`, `proxy_password`). Do this before `open()`; the page reads the settings once when it opens. qBittorrent stores a connection or upload limit of 0 or less as -1.
- "not supported": `setStubMode(request, "prefs-no-upnp")`, then open `new ServerSettingsPage(page, STUB_PANEL_URL)`. Its columns are `SERVER_ONE` and `STUB_SERVER_URL`; the stub panel has no Unavailable server.

### The page

- `new ServerSettingsPage(page)` then `await settings.open()`: goes to `/torrents`, clicks "Server settings" in the sidebar's Views navigation, waits for the settings response and the `h1` "Server settings". `settings.navLink` is that link.
- Sections, in order: "Listening port", "Connections limits", "I2P", "Proxy server", "IP filtering", under the heading "Connection". Each is a `<details>`: `settings.section(name)`; open when it has the `open` attribute (`toHaveAttribute("open")` / `not.toHaveAttribute("open")`). Click `settings.summary(name)` to open or close it. The summary text reads e.g. "Connections limits4 settings1 differ" or "…all match"; `settings.summaries` lists all of them.
- Sections start open only when they have a difference. Role locators do not see the rows of a closed section: `row()`, `rowHeader()` and `cell()` find them only after `await settings.openSection(name)`, which opens the section if it is closed. Call it before reading rows of any section whose open state the case does not check.
- Rows: `settings.row(label)` by the setting's label (see `CONNECTION_SETTINGS` in `lib/serverSettings.ts`); labels ending in ")" work.
- Cells: `await settings.cell(label, serverUrl)` gives one Server's cell. Columns are sorted by URL: `SERVER_ONE`, `SERVER_TWO`, `UNAVAILABLE_SERVER_URL`. A highlighted cell's text ends in the hidden " (differs from majority)".
- `settings.differsMarker(cell)` has count 1 for a highlighted cell, else 0. With two values on two Servers there is no majority, so both cells are highlighted.
- Values: booleans read "On"/"Off", enums their label (e.g. "TCP and μTP"), limits of 0 or less "unlimited", an empty text "empty", a missing setting "not supported", the proxy password "hidden", every cell of the Unavailable server "—" plus hidden text "unavailable".
- `settings.serverHeader(url)`: a Server's column header; the Unavailable server's says "unavailable" next to its URL. Each section's table has its own header row, so a header is only found while some section is open: with one available Server nothing differs and every section starts closed, so call `openSection("Listening port")` first.
- `settings.serverSpecificMarker(label)`: the "server-specific" marker in a row's header. Server-specific rows: "Port used for incoming connections", I2P "Host" and "Port", "Filter path (.dat, .p2p, .p2b)".
- Label ambiguity: the I2P and Proxy server sections both have rows "Host" and "Port". Scope them with `settings.section(name).getByRole("row", …)`.
- `settings.differencesOnly`: the "Differences only" checkbox. Ticked, rows and sections without differences leave the DOM.
- Sideways scrolling: `settings.scrollArea` (region "Server settings of every Server"); `settings.scrollAreaWidths()` returns its `[scrollWidth, clientWidth]`; `settings.pageScrollsSideways()` is true when the whole page can scroll sideways. At a 900 × 800 viewport the three-Server table is wider than its area.

### More panels for Server settings cases

- `THREE_SERVER_PANEL_URL` (http://localhost:18091): `SERVER_ONE`, `SERVER_TWO` and the stub Server, all working. The stub forwards to `SERVER_TWO`, so its settings always equal `SERVER_TWO`'s. Columns: 18081, 18082, 18083. Change `SERVER_ONE` to make it the odd one out. Open with `new ServerSettingsPage(page, THREE_SERVER_PANEL_URL)`.
- `STUB_ONLY_PANEL_URL` (http://localhost:18092): only the stub Server. With `setStubMode(request, "refuse")` every Server is unavailable: the settings request fails as a whole and the page shows its load error (`page.getByRole("alert")`) instead of the table. `ServerSettingsPage.open()` still works (it waits for the response, whatever it holds).
- Stub mode `"hang"`: the panel gives up on the stub after 5 s, so the page's response arrives after about 5 s. Stub mode `"forbidden"`: every request answers 403, like a wrong API key.

### Torrents and the toolbar

The toolbar (buttons titled "Add torrent", "Resume", "Pause" and the delete button) stays on every page. Select a torrent on the Torrents page by clicking its row (`new TorrentsPage(page).torrent(name)`), then go to Server settings with `settings.navLink.click()`. Read a torrent's state from qBittorrent's API (`GET <server>/api/v2/torrents/info`, header `Authorization: Bearer <apiKey>`): a stopped torrent has state "stoppedDL" or "stoppedUP".

### Absence checks here

The page fetches once on open. After `open()` (which waited for the response) and a positive check on a visible row or summary, absence assertions (`toHaveCount(0)`) are safe.

## Torrent search (filter sidebar)

Source: `frontend/src/components/TorrentSearchField.tsx` (the box), `frontend/src/components/Sidebar.tsx` (where it sits, Clear filters, counts), `frontend/src/components/Toolbar.tsx` (the phone Menu button and its dot), `frontend/src/AppLayout.tsx`.

### Where new tests go

New tests of this feature go in `frontend/e2e/specs/review/`, one file per case, named in camelCase after what the case checks, e.g. `sidebarSearchNarrowsList.spec.ts`. Each test carries its Case Tag `@qure-case:<manualTestId>`.

### The page

- Desktop: the sidebar's `search` region "Torrent filters" starts with a header: the heading "Filters" (`h2`) and, at its right end, a button with the visible text "Clear" and the accessible name "Clear filters". Below it: the search box, then the Categories filter. On a phone the Menu drawer shows the same: its top bar holds only the "Close menu" × button, then the Views links, then the "Filters" heading with Clear, then the search box. The toolbar has no search box on any screen size.
- `torrents.searchBox`: the visible searchbox "Search torrents" (desktop sidebar, or the open phone drawer's). `torrents.anySearchBox`: every visible searchbox on the page; count 1 on desktop, 0 on a phone while the drawer is closed.
- `torrents.searchLabel`: the visible `<label>` text "Search torrents".
- `await torrents.search(text)`: fills the box and waits until the address carries `q=<text>` (compared decoded). The panel takes the text 250 ms after the last keystroke; the list and the counts change only then. After it, absence assertions on the list are safe.
- `torrents.clearFilters`: the Clear button (name "Clear filters"). It is always shown (desktop; on a phone while the drawer is open). With no search and no filter it is grayed out: `aria-disabled="true"` (`toHaveAttribute("aria-disabled", "true")`), still focusable, and a click does nothing. With a search or any filter it has `aria-disabled="false"`. Clicking it then removes `q`, `category`, `server`, `tracker` and `trackerStatus` from the address, empties the search box (also text typed less than 250 ms ago) and on a phone closes the drawer.
- Playwright counts an `aria-disabled="true"` button as not enabled and waits on `click()`. To check that clicking the grayed-out button does nothing, use `click({ force: true })`.
- `torrents.categoriesButton`: the "Show categories" button of the visible Categories filter (`torrents.openFilter("Categories")` opens it and returns the list).
- The search matches a torrent's name, category, hash, Server URL and save path, ignoring letter case.

### Phone

- `torrents.filtersButton`: the toolbar's hamburger button named "Menu" (phone only; hidden on desktop). It opens the Menu drawer.
- `torrents.filtersActiveDot`: its accent dot, count 1 while a search or filter is active, else 0. While active the button's accessible description is "Search or filters active" (`toHaveAccessibleDescription`); otherwise it has none.
- Typing in the drawer's search box does not close the drawer. Choosing a filter option or clicking Clear filters does close it: wait for `sheets.filters` to be hidden before tapping the page.
- Close the drawer with its "Close menu" button (`sheets.filters.getByRole("button", { name: "Close menu" })`).
