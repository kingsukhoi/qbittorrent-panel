# Graph Report - qbittorrent-panel  (2026-12-26)

## Corpus Check
- 196 files · ~113,147 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: (none) 6, .graphqls 5, .http 2)

## Summary
- 2096 nodes · 7052 edges · 122 communities (90 shown, 32 thin omitted)
- Extraction: 82% EXTRACTED · 18% INFERRED · 0% AMBIGUOUS · INFERRED: 1255 edges (avg confidence: 0.85)
- Token cost: 547,653 input · 289,117 output

## Graph Freshness
- Built from commit: `5e5366a0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- E2E Review Specs (Unavailable Servers)
- ResumeTorrentsArgs
- executionContext
- MutationResolver
- useRss.ts
- RSS Rule Editor
- qBittorrent HTTP Client
- graphqlServer Main & Imports
- Rebase Workflow
- routes.tsx
- echo.go
- RSS Feed & Confirm Modals
- gqlgen Config
- Container Build Workflow
- Unavailable Servers Cases
- Go HTTP Tests
- TorrentTable.tsx
- Biome Config
- ComplexityRoot
- SyncAPIResults
- Frontend README
- serverSettings.ts
- Resolver
- package.json
- DetailsPanel.tsx
- TypeScript Config
- Frontend Rules: Modals & Popovers
- ._RssMatch
- qbtPanel/main.go
- E2E Docker Compose
- ADR & Domain Docs
- devDependencies
- Root CLAUDE.md & Agent Skills
- Phone Drawer & Firefox Support
- E2E Review Guide
- panel.three.yaml
- Stub Server
- Root AGENTS.md Rules
- npm Scripts
- .marshalNBoolean2bool
- A setting one Server does not report shows "not supported" and is not counted as a difference
- pnpm Workspace
- PWA Manifest
- E2E Stack Script
- react
- E2E Panel Config
- Stub Panel Config
- Server Settings Glossary
- Phone Filters Drawer Case
- TanStack Beach Art
- Biome Ignore Rule
- TanStack Wordmark
- React Logo SVG
- Case C10 Hanging Server
- Case C11 File List Error
- Case C12 Server Recovery
- Case C13 No Old Rows
- Case C1 Working Servers
- Case C2 Servers Filter
- Case C3 Servers List
- Case C4 Choose Down Server
- Case C5 Categories
- Case C6 Fetching Metadata
- Case C7 Leave Down Filter
- Case C8 Trackers
- Case C9 Upload Category
- ADR-0001 Partial Errors
- Original Agents Rules
- Initial Load Shell
- PWA Icon 192
- PWA Icon 512
- Health Check
- Go Module
- models_gen.go
- ._PauseTorrentsResults_Success
- DeleteTorrentInfo
- vite.config.ts
- Resume in the toolbar on the Server settings page does not start a torrent selected earlier
- A Server that never answers shows as an unavailable column after the wait
- package.json
- UploadTorrentModal.tsx
- A Server that rejects the panel's sign-in shows as an unavailable column
- The navigation opens the Server settings page with the five Connection sections and readable values
- Two settings changed on one Server make their section read "2 differ" and highlight both Servers' cells
- Matching sections read "all match", start closed and open and close on click
- The Differences only filter hides matching rows and sections, and unticking restores them
- Only the four Server-specific rows carry the server-specific marker
- A proxy password set on a Server is never shown or sent to the page
- Connection and upload limits of 0 or less show as unlimited, and a limit of 1 shows as 1
- The Unavailable server keeps a marked column with empty cells while the others show values
- A narrow window scrolls the table sideways inside its area and never the page
- panel.stubonly.yaml
- panel.three.yaml
- DeleteTorrentsArgs
- With three working Servers, only the odd Server out is highlighted
- When every Server is unavailable, the page shows an error with a Retry button that recovers
- ._RecheckTorrentsResults_Success
- AppLayout.tsx
- CreateCategoryArgs
- qbittorrent-panel — Frontend
- PauseTorrentInfo
- RecheckTorrentInfo
- ResumeTorrentInfo
- vitest

## God Nodes (most connected - your core abstractions)
1. `executionContext` - 667 edges
2. `Client` - 48 edges
3. `ServerSettingsPage` - 47 edges
4. `@playwright/test` - 44 edges
5. `test` - 41 edges
6. `action()` - 40 edges
7. `verify()` - 40 edges
8. `SERVER_ONE` - 35 edges
9. `TorrentsPage` - 32 edges
10. `SERVER_TWO` - 28 edges

## Surprising Connections (you probably didn't know these)
- `Building preconditions` --references--> `uniqueName()`  [INFERRED]
  frontend/e2e/support/REVIEW-GUIDE.md → frontend/e2e/support/servers.ts
- `Rules` --references--> `getApiUrl()`  [INFERRED]
  frontend/AGENTS.original.md → frontend/src/lib/api.ts
- `Rules` --references--> `getApiUrl()`  [INFERRED]
  frontend/AGENTS.md → frontend/src/lib/api.ts
- `Adding a category through the add category dialog creates it on the chosen server` --references--> `E2E stack (two qBittorrent 5.3.1 + panel :18080, unavailable :18089)`  [INFERRED]
  qa/manual/native-dialogs/m6-add-category-dialog.manual.md → frontend/e2e/support/REVIEW-GUIDE.md
- `ADR-0001: Report unavailable servers with partial GraphQL errors` --conceptually_related_to--> `GraphQL schema`  [INFERRED]
  docs/adr/0001-partial-graphql-errors-for-unavailable-servers.md → AGENTS.md

## Import Cycles
- None detected.

## Communities (122 total, 32 thin omitted)

### Community 0 - "E2E Review Specs (Unavailable Servers)"
Cohesion: 0.06
Nodes (48): watchWorkingTorrents(), LIMIT_ROWS, proxyPortCell(), action(), capture(), run(), StuckStep, test (+40 more)

### Community 2 - "ResumeTorrentsArgs"
Cohesion: 0.39
Nodes (3): ResumeTorrentsArgs, ResumeTorrentsResults, UnmarshalResumeTorrentsArgs()

### Community 5 - "MutationResolver"
Cohesion: 0.17
Nodes (4): MutationResolver, RssRuleInput, mutationResolver, serverClient()

### Community 6 - "useRss.ts"
Cohesion: 0.14
Nodes (21): CreateCategoryArgs, DeleteArgs, MutationArgs, TorrentRef, ADD_RSS_FEED, CREATE_CATEGORY, DELETE_TORRENTS, GET_RSS_FEEDS (+13 more)

### Community 8 - "RSS Rule Editor"
Cohesion: 0.12
Nodes (24): emptyRule, RssRuleEditor(), handleTest(), RssRuleEditorProps, toInput(), useRemoveRssRule(), useRssMatchingArticles(), useSetRssRule() (+16 more)

### Community 9 - "qBittorrent HTTP Client"
Cohesion: 0.07
Nodes (12): flattenRssItems(), Client, ClientRegistry, RssArticle, RssFeed, RssPrefs, RssRule, ServerSettings (+4 more)

### Community 11 - "Rebase Workflow"
Cohesion: 0.05
Nodes (37): cancel-in-progress, group, REPO, jobs, rebase, name, on, push (+29 more)

### Community 12 - "routes.tsx"
Cohesion: 0.11
Nodes (16): @tanstack/react-query@^5.108.7, queryClient, rootElement, indexRoute, layoutRoute, optionalString(), rootRoute, router (+8 more)

### Community 13 - "echo.go"
Cohesion: 0.08
Nodes (11): main(), Config, Env, QbLogin, NewExecutableSchema(), Login(), mountFrontend(), NewEchoHandler() (+3 more)

### Community 14 - "RSS Feed & Confirm Modals"
Cohesion: 0.16
Nodes (16): FeedRow(), formatDate(), RssPanel(), Tab, useMarkRssRead(), useRefreshRssFeed(), useRemoveRssFeed(), useRssFeeds() (+8 more)

### Community 15 - "gqlgen Config"
Cohesion: 0.06
Nodes (31): autobind, call_argument_directives_with_null, exec, filename, layout, package, Files, Trackers (+23 more)

### Community 16 - "Container Build Workflow"
Cohesion: 0.06
Nodes (30): concurrency, permissions, runs-on, steps, cancel-in-progress, group, jobs, build (+22 more)

### Community 17 - "Unavailable Servers Cases"
Cohesion: 0.12
Nodes (27): Manual case: Torrents of a working server show while another server never answers, Working torrents listed within 10 seconds despite hanging server, Scenario: server-hangs (localhost:18083 accepts connections but never answers), Manual case: A failing file list on one server does not empty the torrent list, Scenario: file-list-fails (server errors on torrent file lists), Manual case: The page follows a server going down and coming back while it is open, Live warning clear and torrent reappearance on server recovery, Scenario: server-recovers (server stopped then restarted while page open) (+19 more)

### Community 18 - "Go HTTP Tests"
Cohesion: 0.16
Nodes (23): ReportUnavailableServers(), failingServer(), fakeServer(), gqlContext(), hangingServer(), healthyServer(), TestCollectCategories_CountsServersWithNoCategories(), TestCollectCategories_SkipsUnavailableServer() (+15 more)

### Community 19 - "TorrentTable.tsx"
Cohesion: 0.13
Nodes (19): InitialLoadStatus(), InitialLoadStatusProps, ProgressBar(), ProgressBarProps, columnHelper, columns, defaultSorting, features (+11 more)

### Community 21 - "Biome Config"
Cohesion: 0.08
Nodes (23): source, assist, actions, files, ignoreUnknown, includes, formatter, enabled (+15 more)

### Community 22 - "ComplexityRoot"
Cohesion: 0.33
Nodes (4): ComplexityRoot, ServerSettingsInput, UnmarshalRssRuleInput(), UnmarshalServerSettingsInput()

### Community 23 - "SyncAPIResults"
Cohesion: 0.17
Nodes (8): File, ResolverRoot, Torrent, TorrentResolver, Tracker, Resolver, torrentResolver, ReportPartialFieldError()

### Community 24 - "Frontend README"
Cohesion: 0.09
Nodes (22): Adding A Route, Adding Links, Biome Linting And Formatting, Building For Production, Data Fetching, Demo files, Demo Files Convention, Getting Started (+14 more)

### Community 25 - "serverSettings.ts"
Cohesion: 0.06
Nodes (64): ApplyServerSettingsModal(), apply(), refresh(), setResult(), ApplyServerSettingsModalProps, describeChange(), ResultLine(), ServerResult (+56 more)

### Community 26 - "Resolver"
Cohesion: 0.12
Nodes (15): schedule, default-days, semver-major-days, semver-minor-days, semver-patch-days, multi-ecosystem-groups, all-deps, interval (+7 more)

### Community 27 - "package.json"
Cohesion: 0.11
Nodes (18): dependencies, @headlessui/react@^2.2.10, linkify-react@^4.4.0, linkifyjs@^4.4.0, react@^19.3.1, react-dom@^19.3.1, tailwindcss@^4.3.5, @tanstack/react-devtools@^0.10.15 (+10 more)

### Community 29 - "DetailsPanel.tsx"
Cohesion: 0.15
Nodes (20): DetailsPanel(), handleTabKeyDown(), panelId(), renderTabBar(), renderTabContent(), tabClass(), tabId(), formatBytes() (+12 more)

### Community 30 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+10 more)

### Community 31 - "Frontend Rules: Modals & Popovers"
Cohesion: 0.14
Nodes (13): CreateCategoryModal.tsx (server dropdown with torrent counts), DetailsPanel.tsx (torrent details + trackers), qbittorrent-panel Frontend rules, Frontend stack (React 19, Vite, TanStack Router/Query v5, Tailwind v4, Headless UI v2, Lucide), Modal.tsx (native <dialog> + showModal()), Toolbar.tsx (add torrent / add category dropdown), frontend CLAUDE.md (@AGENTS.md include), Deleting a torrent through the delete dialog removes it from the list (+5 more)

### Community 32 - "._RssMatch"
Cohesion: 0.10
Nodes (3): DirectiveRoot, executableSchema, newExecutionContext()

### Community 33 - "qbtPanel/main.go"
Cohesion: 0.16
Nodes (11): Globals, ListAbandonedTorrents, ListCmd, SyncCategoriesCmd, MustGetConfig(), printJson(), printTable(), PrintTorrentInfo() (+3 more)

### Community 34 - "E2E Docker Compose"
Cohesion: 0.13
Nodes (16): QBT_LEGAL_NOTICE, QBT_WEBUI_PORT, name, environment, image, ports, tmpfs, volumes (+8 more)

### Community 36 - "ADR & Domain Docs"
Cohesion: 0.13
Nodes (13): GraphQL schema, Partial result (data + errors with extensions.server), Sequential server fetch with 5s timeout each, Before exploring, read these, Domain Docs, File structure, Flag ADR conflicts, Use the glossary's vocabulary (+5 more)

### Community 37 - "devDependencies"
Cohesion: 0.12
Nodes (16): devDependencies, babel-plugin-react-compiler@^1.0.0, @biomejs/biome@2.6.11, jsdom@^31.3.0, @playwright/test@^1.66.0, @testing-library/dom@^10.4.2, @types/node@^26.6.12, @types/react@^19.3.4 (+8 more)

### Community 38 - "Root CLAUDE.md & Agent Skills"
Cohesion: 0.14
Nodes (12): Agent skills, Domain docs, graphify, Issue tracker, Triage labels, Conventions, Issue tracker: Local Markdown, Issue tracker: Local Markdown (.scratch/) (+4 more)

### Community 39 - "Phone Drawer & Firefox Support"
Cohesion: 0.16
Nodes (11): Drawer.tsx (swipeable <dialog> drawer / bottom sheet), Phone layout testing (PHONE, PhoneSheets), On a phone the details sheet stays open after a torrent is tapped, Preconditions, Steps, On a phone Close details closes the sheet and the list can be used again, Preconditions, Steps (+3 more)

### Community 40 - "E2E Review Guide"
Cohesion: 0.14
Nodes (14): Polling hooks (useTorrents 2s, useCategories 5s), Absence checks, Building preconditions, E2E review guide, E2E stack (two qBittorrent 5.3.1 + panel :18080, unavailable :18089), Other parts of the page, Precondition helpers (removeAllTorrents, addStoppedTorrent, addStoppedMagnet, createCategory, makeTorrentFile, uniqueName), Run one spec (+6 more)

### Community 42 - "panel.three.yaml"
Cohesion: 0.14
Nodes (18): AddRssFeedModal(), AddRssFeedModalProps, ConfirmDialog(), ConfirmDialogProps, DeleteConfirmModal(), handleClose(), handleConfirm(), DeleteConfirmModalProps (+10 more)

### Community 43 - "Stub Server"
Cohesion: 0.21
Nodes (11): CONTROL_PORT, forward(), forwardPrefsWithoutUpnp(), hanging, listen(), MODES, setMode(), stopListening() (+3 more)

### Community 45 - "Root AGENTS.md Rules"
Cohesion: 0.22
Nodes (4): Dev workflow, make dev workflow (Vite :3000 + Go :8080), qbittorrent-panel, Rules

### Community 46 - "npm Scripts"
Cohesion: 0.22
Nodes (9): scripts, build, check, dev, e2e, format, lint, serve (+1 more)

### Community 48 - "A setting one Server does not report shows "not supported" and is not counted as a difference"
Cohesion: 0.50
Nodes (3): A setting one Server does not report shows "not supported" and is not counted as a difference, Preconditions, Steps

### Community 49 - "pnpm Workspace"
Cohesion: 0.25
Nodes (7): minimumReleaseAge, onlyBuiltDependencies, overrides, seroval@>=0.2.0 <=1.4.0, seroval@<=1.4.0, seroval@<1.4.1, yaml@>=2.0.0 <2.8.3

### Community 50 - "PWA Manifest"
Cohesion: 0.25
Nodes (7): background_color, display, icons, name, short_name, start_url, theme_color

### Community 51 - "E2E Stack Script"
Cohesion: 0.48
Nodes (6): API_KEYS, down(), PORTS, stack.sh script, up(), wait_for()

### Community 52 - "react"
Cohesion: 0.19
Nodes (14): lucide-react@^1.91.0, CreateCategoryModal(), CreateCategoryModalProps, FilterCombobox(), FilterOption, Sidebar(), clearFilters(), filterContent() (+6 more)

### Community 54 - "E2E Panel Config"
Cohesion: 0.33
Nodes (5): endpoints, apiKey, path, env, port

### Community 55 - "Stub Panel Config"
Cohesion: 0.33
Nodes (5): endpoints, apiKey, path, env, port

### Community 56 - "Server Settings Glossary"
Cohesion: 0.53
Nodes (6): Apply, Draft, Reported value, Server settings, Server-specific setting, Unapplied change

### Community 57 - "Phone Filters Drawer Case"
Cohesion: 0.40
Nodes (4): Sidebar.tsx (category/server/tracker filter panel), On a phone choosing a category closes the filters drawer and filters the list, Preconditions, Steps

### Community 58 - "TanStack Beach Art"
Cohesion: 0.40
Nodes (5): Striped Beach Chair, TanStack Circle Logo (Tropical Island Mark), Palm Tree, Sunset Gradient Background with Ocean Waves, TanStack Brand

### Community 60 - "TanStack Wordmark"
Cohesion: 0.67
Nodes (4): TanStack Circular Emblem (palm tree / waves), TANSTACK Lettering, TanStack (brand), TanStack Wordmark Logo (White)

### Community 61 - "React Logo SVG"
Cohesion: 0.83
Nodes (4): Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island), logo.svg (React atom logo with center emblem), React Atom Orbits Shape, React Brand Color #61DAFB

### Community 62 - "Case C10 Hanging Server"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, Torrents of a working server show while another server never answers

### Community 63 - "Case C11 File List Error"
Cohesion: 0.50
Nodes (3): A failing file list on one server does not empty the torrent list, Preconditions, Steps

### Community 64 - "Case C12 Server Recovery"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, The page follows a server going down and coming back while it is open

### Community 65 - "Case C13 No Old Rows"
Cohesion: 0.50
Nodes (3): Choosing the unavailable server never shows the working servers' torrents, Preconditions, Steps

### Community 66 - "Case C1 Working Servers"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, Torrents of both working servers stay visible while a third server is unavailable

### Community 67 - "Case C2 Servers Filter"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, The Servers filter names the unavailable server and no working server

### Community 68 - "Case C3 Servers List"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, The Servers list keeps the unavailable server with a warning instead of a count

### Community 69 - "Case C4 Choose Down Server"
Cohesion: 0.50
Nodes (3): Choosing the unavailable server shows a message in the list that it is unavailable, Preconditions, Steps

### Community 70 - "Case C5 Categories"
Cohesion: 0.50
Nodes (3): Categories of the working servers stay available while a third server is unavailable, Preconditions, Steps

### Community 71 - "Case C6 Fetching Metadata"
Cohesion: 0.50
Nodes (3): A torrent still fetching its metadata does not empty the torrent list, Preconditions, Steps

### Community 72 - "Case C7 Leave Down Filter"
Cohesion: 0.50
Nodes (3): Going back to all servers after choosing the unavailable one shows the torrents again, Preconditions, Steps

### Community 73 - "Case C8 Trackers"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, The trackers of a torrent on a working server show while another server is unavailable

### Community 74 - "Case C9 Upload Category"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, Uploading a torrent into a category works while another server is unavailable

### Community 77 - "Initial Load Shell"
Cohesion: 0.67
Nodes (3): index.html app shell, Inline initial-load spinner (progress.loading-spinner), Initial load

### Community 78 - "PWA Icon 192"
Cohesion: 0.67
Nodes (3): PWA / App Icon (192px), React (library brand), React Logo (logo192.png)

### Community 79 - "PWA Icon 512"
Cohesion: 0.67
Nodes (3): PWA / Web App Manifest Icon, React (framework), React Logo (512px)

### Community 87 - "models_gen.go"
Cohesion: 0.06
Nodes (23): Category, Mutation, Query, QueryResolver, RssArticle, RssFeed, RssMatch, RssRule (+15 more)

### Community 89 - "._PauseTorrentsResults_Success"
Cohesion: 0.39
Nodes (3): PauseTorrentsArgs, PauseTorrentsResults, UnmarshalPauseTorrentsArgs()

### Community 91 - "vite.config.ts"
Cohesion: 0.15
Nodes (10): @tailwindcss/vite@^4.3.5, @rolldown/plugin-babel@^0.3.2, @tanstack/devtools-vite@^0.8.7, vite@^8.4.3, @vitejs/plugin-react@^6.3.1, @rolldown/plugin-babel, @tailwindcss/vite, @tanstack/devtools-vite (+2 more)

### Community 92 - "Resume in the toolbar on the Server settings page does not start a torrent selected earlier"
Cohesion: 0.50
Nodes (3): Preconditions, Resume in the toolbar on the Server settings page does not start a torrent selected earlier, Steps

### Community 93 - "A Server that never answers shows as an unavailable column after the wait"
Cohesion: 0.50
Nodes (3): A Server that never answers shows as an unavailable column after the wait, Preconditions, Steps

### Community 94 - "package.json"
Cohesion: 0.18
Nodes (10): @testing-library/react@^16.3.3, @types/react-dom@^19.3.0, engines, node, name, packageManager, private, type (+2 more)

### Community 95 - "UploadTorrentModal.tsx"
Cohesion: 0.08
Nodes (23): GraphQL schema, Key files, qbittorrent-panel — Frontend, Rules, Stack, UploadTorrentModal(), handleSubmit(), UploadTorrentModalProps (+15 more)

### Community 96 - "A Server that rejects the panel's sign-in shows as an unavailable column"
Cohesion: 0.50
Nodes (3): A Server that rejects the panel's sign-in shows as an unavailable column, Preconditions, Steps

### Community 97 - "The navigation opens the Server settings page with the five Connection sections and readable values"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, The navigation opens the Server settings page with the five Connection sections and readable values

### Community 98 - "Two settings changed on one Server make their section read "2 differ" and highlight both Servers' cells"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, Two settings changed on one Server make their section read "2 differ" and highlight both Servers' cells

### Community 99 - "Matching sections read "all match", start closed and open and close on click"
Cohesion: 0.50
Nodes (3): Matching sections read "all match", start closed and open and close on click, Preconditions, Steps

### Community 100 - "The Differences only filter hides matching rows and sections, and unticking restores them"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, The Differences only filter hides matching rows and sections, and unticking restores them

### Community 101 - "Only the four Server-specific rows carry the server-specific marker"
Cohesion: 0.50
Nodes (3): Only the four Server-specific rows carry the server-specific marker, Preconditions, Steps

### Community 102 - "A proxy password set on a Server is never shown or sent to the page"
Cohesion: 0.50
Nodes (3): A proxy password set on a Server is never shown or sent to the page, Preconditions, Steps

### Community 103 - "Connection and upload limits of 0 or less show as unlimited, and a limit of 1 shows as 1"
Cohesion: 0.50
Nodes (3): Connection and upload limits of 0 or less show as unlimited, and a limit of 1 shows as 1, Preconditions, Steps

### Community 104 - "The Unavailable server keeps a marked column with empty cells while the others show values"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, The Unavailable server keeps a marked column with empty cells while the others show values

### Community 105 - "A narrow window scrolls the table sideways inside its area and never the page"
Cohesion: 0.50
Nodes (3): A narrow window scrolls the table sideways inside its area and never the page, Preconditions, Steps

### Community 107 - "panel.stubonly.yaml"
Cohesion: 0.33
Nodes (5): endpoints, apiKey, path, env, port

### Community 108 - "panel.three.yaml"
Cohesion: 0.33
Nodes (5): endpoints, apiKey, path, env, port

### Community 109 - "DeleteTorrentsArgs"
Cohesion: 0.39
Nodes (3): DeleteTorrentsArgs, DeleteTorrentsResults, UnmarshalDeleteTorrentsArgs()

### Community 110 - "With three working Servers, only the odd Server out is highlighted"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, With three working Servers, only the odd Server out is highlighted

### Community 111 - "When every Server is unavailable, the page shows an error with a Retry button that recovers"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, When every Server is unavailable, the page shows an error with a Retry button that recovers

### Community 113 - "._RecheckTorrentsResults_Success"
Cohesion: 0.39
Nodes (3): RecheckTorrentsArgs, RecheckTorrentsResults, UnmarshalRecheckTorrentsArgs()

### Community 114 - "AppLayout.tsx"
Cohesion: 0.18
Nodes (12): AppLayout(), TorrentFilters, DeleteConfirmModal, RecheckConfirmModal, Toolbar(), UploadTorrentModal, usePauseTorrents(), useResumeTorrents() (+4 more)

### Community 116 - "qbittorrent-panel — Frontend"
Cohesion: 0.29
Nodes (6): Dev workflow, GraphQL schema, Key files, qbittorrent-panel — Frontend, Rules, Stack

## Ambiguous Edges - Review These
- `TanStack (brand)` → `TanStack Circular Emblem (palm tree / waves)`  [AMBIGUOUS]
  frontend/public/tanstack-word-logo-white.svg · relation: conceptually_related_to
- `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` → `React Atom Orbits Shape`  [AMBIGUOUS]
  frontend/src/logo.svg · relation: conceptually_related_to

## Knowledge Gaps
- **35 isolated node(s):** `API_KEYS`, `PORTS`, `github.com/kingsukhoi/qbitorrent-panel`, `Working torrents listed within 10 seconds despite hanging server`, `Live warning clear and torrent reappearance on server recovery` (+30 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 521 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **32 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `executionContext` connect `executionContext` to `github.com/99designs/gqlgen/graphql.CollectedField`, `ResumeTorrentsArgs`, `._RssRule`, `._ServerSettings`, `.___Schema`, `ComplexityRoot`, `SyncAPIResults`, `.childFields___Type`, `._RssMatch`, `.___Directive`, `.childFields___InputValue`, `.marshalOString2ᚖstring`, `.marshalNBoolean2bool`, `.___Field`, `github.com/99designs/gqlgen/graphql.Marshaler`, `context.Context`, `.childFields___InputValue`, `github.com/vektah/gqlparser/v2/ast.SelectionSet`, `._PauseTorrentsResults_Success`, `DeleteTorrentInfo`, `.___EnumValue`, `DeleteTorrentsArgs`, `.fieldContext_Mutation_deleteTorrents`, `._RecheckTorrentsResults_Success`, `CreateCategoryArgs`, `PauseTorrentInfo`, `RecheckTorrentInfo`, `ResumeTorrentInfo`, `.marshalNServerSettings2githubᚗcomᚋkingsukhoiᚋqbitorrentᚑpanelᚋpkgᚋgqlGeneratedᚐServerSettings`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **What connects `API_KEYS`, `PORTS`, `github.com/kingsukhoi/qbitorrent-panel` to the rest of the system?**
  _35 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `E2E Review Specs (Unavailable Servers)` be split into smaller, more focused modules?**
  _Cohesion score 0.06254133207368918 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `E2E Review Specs (Unavailable Servers)` to `devDependencies`, `package.json`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `github.com/99designs/gqlgen/graphql.CollectedField` be split into smaller, more focused modules?**
  _Cohesion score 0.07017543859649122 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `TanStack (brand)` and `TanStack Circular Emblem (palm tree / waves)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` and `React Atom Orbits Shape`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._