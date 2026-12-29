# Graph Report - qbittorrent-panel (2026-12-29)

## Corpus Check

- 212 files · ~121,954 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 6, .graphqls 5, .http 2)

## Summary

- 2185 nodes · 7283 edges · 127 communities (95 shown, 32 thin omitted)
- Extraction: 83% EXTRACTED · 17% INFERRED · 0% AMBIGUOUS · INFERRED: 1262 edges (avg confidence: 0.85)
- Token cost: 547,653 input · 289,117 output

## Graph Freshness

- Built from commit: `8422bb70`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)

- servers.ts
- ResumeTorrentsArgs
- MutationResolver
- UploadTorrentModal.tsx
- ServerSettingsPage
- qBittorrent HTTP Client
- graphqlServer Main & Imports
- Rebase Workflow
- routes.tsx
- echo.go
- rssMatch.ts
- gqlgen Config
- Container Build Workflow
- Unavailable Servers Cases
- Go HTTP Tests
- DetailsPanel.tsx
- Biome Config
- .unmarshalNString2string
- Frontend README
- serverSettings.ts
- Resolver
- dependencies
- test.ts
- UploadTorrentModal.tsx
- TypeScript Config
- Frontend Rules: Modals & Popovers
- ._RssMatch
- TorrentInfo
- E2E Docker Compose
- ADR & Domain Docs
- Root CLAUDE.md & Agent Skills
- Phone Drawer & Firefox Support
- E2E Review Guide
- github.com/vektah/gqlparser/v2/ast.SelectionSet
- useTorrentMutations.ts
- Stub Server
- Root AGENTS.md Rules
- executionContext
- A setting one Server does not report shows "not supported" and is not counted as a difference
- pnpm Workspace
- PWA Manifest
- E2E Stack Script
- useServerSettings.ts
- panel.ts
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
- useRss.ts
- models_gen.go
- FetchFromEachServer
- DeleteTorrentsArgs
- devDependencies
- Resume in the toolbar on the Server settings page does not start a torrent selected earlier
- A Server that never answers shows as an unavailable column after the wait
- contrastAndTargetSize.spec.ts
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
- config.go
- panel.stubonly.yaml
- panel.three.yaml
- PauseTorrentsArgs
- With three working Servers, only the odd Server out is highlighted
- When every Server is unavailable, the page shows an error with a Retry button that recovers
- UNAVAILABLE_SERVER_URL
- TorrentSyncAPIArgs
- newExecutionContext
- ._CreateCategoryResult_Success
- RecheckTorrentInfo
- package.json
- vite.config.ts
- applyAnnouncements.spec.ts
- replace-needs-assert.sh
- scripts
- stack-lock.ts
- servers.ts
- watchWorkingTorrents
- playwright.config.ts

## God Nodes (most connected - your core abstractions)

1. `executionContext` - 667 edges
2. `ServerSettingsPage` - 69 edges
3. `@playwright/test` - 53 edges
4. `test` - 49 edges
5. `Client` - 48 edges
6. `SERVER_ONE` - 42 edges
7. `action()` - 40 edges
8. `verify()` - 40 edges
9. `SERVER_TWO` - 35 edges
10. `TorrentsPage` - 34 edges

## Surprising Connections (you probably didn't know these)

- `Modals and drawers` --references--> `Modal()`  [INFERRED]
  CODING_STANDARDS.md → frontend/src/components/Modal.tsx
- `GraphQL requests` --references--> `getApiUrl()`  [INFERRED]
  CODING_STANDARDS.md → frontend/src/lib/api.ts
- `Building preconditions` --references--> `uniqueName()`  [INFERRED]
  frontend/e2e/support/REVIEW-GUIDE.md → frontend/e2e/support/servers.ts
- `Read first` --references--> `action()`  [INFERRED]
  frontend/e2e/support/REVIEW-GUIDE.md → frontend/e2e/support/case-steps.ts
- `Read first` --references--> `verify()`  [INFERRED]
  frontend/e2e/support/REVIEW-GUIDE.md → frontend/e2e/support/case-steps.ts

## Import Cycles

- None detected.

## Communities (127 total, 32 thin omitted)

### Community 0 - "servers.ts"

Cohesion: 0.22
Nodes (12): action(), verify(), PHONE, TorrentsPage, addStoppedTorrent(), makeTorrentFile(), removeAllTorrents(),
SERVER_ONE (+4 more)

### Community 2 - "ResumeTorrentsArgs"

Cohesion: 0.23
Nodes (5): ResumeTorrentInfo, ResumeTorrentsArgs, ResumeTorrentsResults, UnmarshalResumeTorrentInfo(),
UnmarshalResumeTorrentsArgs()

### Community 5 - "MutationResolver"

Cohesion: 0.17
Nodes (4): MutationResolver, RssRuleInput, mutationResolver, serverClient()

### Community 6 - "UploadTorrentModal.tsx"

Cohesion: 0.07
Nodes (25): Browser support, Coding standards, Combobox inside a modal, Frontend, GraphQL requests, Modals and drawers,
GraphQL schema, Key files (+17 more)

### Community 8 - "ServerSettingsPage"

Cohesion: 0.05
Nodes (6): openSettings(), proxyPortCell(), openLongSection(), SERVERS, escape(), ServerSettingsPage

### Community 9 - "qBittorrent HTTP Client"

Cohesion: 0.07
Nodes (12): flattenRssItems(), Client, ClientRegistry, RssArticle, RssFeed, RssPrefs, RssRule, ServerSettings (+4 more)

### Community 11 - "Rebase Workflow"

Cohesion: 0.05
Nodes (37): cancel-in-progress, group, REPO, jobs, rebase, name, on, push (+29 more)

### Community 12 - "routes.tsx"

Cohesion: 0.08
Nodes (29): @tanstack/react-router@^1.171.0, AppLayout(), FilterCombobox(), FilterOption, Sidebar(), clearFilters(),
filterContent(), torrentFilters() (+21 more)

### Community 13 - "echo.go"

Cohesion: 0.15
Nodes (6): main(), mountFrontend(), NewEchoHandler(), pathExist(), requestLogger(), NewGraphqlHandler()

### Community 14 - "rssMatch.ts"

Cohesion: 0.22
Nodes (13): handleTest(), compileRegex(), EpisodeFilter, escapeRegex(), matchesEpisodeFilter(), matchesWildcard(),
parseEpisodeFilter(), previewRule() (+5 more)

### Community 15 - "gqlgen Config"

Cohesion: 0.06
Nodes (31): autobind, call_argument_directives_with_null, exec, filename, layout, package, Files, Trackers (+23 more)

### Community 16 - "Container Build Workflow"

Cohesion: 0.06
Nodes (30): concurrency, permissions, runs-on, steps, cancel-in-progress, group, jobs, build (+22 more)

### Community 17 - "Unavailable Servers Cases"

Cohesion: 0.12
Nodes (27): Manual case: Torrents of a working server show while another server never answers, Working torrents listed
within 10 seconds despite hanging server, Scenario: server-hangs (localhost:18083 accepts connections but never
answers), Manual case: A failing file list on one server does not empty the torrent list, Scenario: file-list-fails
(server errors on torrent file lists), Manual case: The page follows a server going down and coming back while it is
open, Live warning clear and torrent reappearance on server recovery, Scenario: server-recovers (server stopped then
restarted while page open) (+19 more)

### Community 18 - "Go HTTP Tests"

Cohesion: 0.16
Nodes (23): ReportUnavailableServers(), failingServer(), fakeServer(), gqlContext(), hangingServer(), healthyServer(),
TestCollectCategories_CountsServersWithNoCategories(), TestCollectCategories_SkipsUnavailableServer() (+15 more)

### Community 19 - "DetailsPanel.tsx"

Cohesion: 0.08
Nodes (39): DetailsPanel(), handleTabKeyDown(), panelId(), renderTabBar(), renderTabContent(), tabClass(), tabId(),
formatBytes() (+31 more)

### Community 21 - "Biome Config"

Cohesion: 0.07
Nodes (29): source, assist, actions, files, ignoreUnknown, includes, formatter, enabled (+21 more)

### Community 22 - ".unmarshalNString2string"

Cohesion: 0.15
Nodes (4): ComplexityRoot, ServerSettingsInput, UnmarshalRssRuleInput(), UnmarshalServerSettingsInput()

### Community 24 - "Frontend README"

Cohesion: 0.09
Nodes (22): Adding A Route, Adding Links, Biome Linting And Formatting, Building For Production, Data Fetching, Demo
files, Demo Files Convention, Getting Started (+14 more)

### Community 25 - "serverSettings.ts"

Cohesion: 0.08
Nodes (50): ApplyServerSettingsModal(), apply(), refresh(), setResult(), ApplyServerSettingsModalProps, describeChange
(), ResultLine(), ServerResult (+42 more)

### Community 26 - "Resolver"

Cohesion: 0.12
Nodes (15): schedule, default-days, semver-major-days, semver-minor-days, semver-patch-days, multi-ecosystem-groups,
all-deps, interval (+7 more)

### Community 27 - "dependencies"

Cohesion: 0.12
Nodes (17): dependencies, @headlessui/react@^2.2.10, linkify-react@^4.4.0, linkifyjs@^4.4.0, lucide-react@^1.94.0,
react@^19.3.1, react-dom@^19.3.1, tailwindcss@^4.3.5 (+9 more)

### Community 28 - "test.ts"

Cohesion: 0.39
Nodes (6): viewLink(), setStubMode(), STUB_BACKEND, STUB_PANEL_URL, STUB_SERVER_URL, test

### Community 29 - "UploadTorrentModal.tsx"

Cohesion: 0.11
Nodes (22): AddRssFeedModal(), AddRssFeedModalProps, CopyServerValuesModal(), CopyServerValuesModalProps, TargetPicker
(), CreateCategoryModal(), CreateCategoryModalProps, Modal() (+14 more)

### Community 30 - "TypeScript Config"

Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit,
noFallthroughCasesInSwitch (+10 more)

### Community 31 - "Frontend Rules: Modals & Popovers"

Cohesion: 0.14
Nodes (13): CreateCategoryModal.tsx (server dropdown with torrent counts), DetailsPanel.tsx (torrent details +
trackers), qbittorrent-panel Frontend rules, Frontend stack (React 19, Vite, TanStack Router/Query v5, Tailwind v4,
Headless UI v2, Lucide), Modal.tsx (native <dialog> + showModal()), Toolbar.tsx (add torrent / add category dropdown),
frontend CLAUDE.md (@AGENTS.md include), Deleting a torrent through the delete dialog removes it from the list (+5 more)

### Community 33 - "TorrentInfo"

Cohesion: 0.15
Nodes (11): Globals, ListAbandonedTorrents, ListCmd, SyncCategoriesCmd, MustGetConfig(), printJson(), printTable(),
PrintTorrentInfo() (+3 more)

### Community 34 - "E2E Docker Compose"

Cohesion: 0.13
Nodes (16): QBT_LEGAL_NOTICE, QBT_WEBUI_PORT, name, environment, image, ports, tmpfs, volumes (+8 more)

### Community 36 - "ADR & Domain Docs"

Cohesion: 0.13
Nodes (13): GraphQL schema, Partial result (data + errors with extensions.server), Sequential server fetch with 5s
timeout each, Before exploring, read these, Domain Docs, File structure, Flag ADR conflicts, Use the glossary's
vocabulary (+5 more)

### Community 38 - "Root CLAUDE.md & Agent Skills"

Cohesion: 0.14
Nodes (12): Agent skills, Domain docs, graphify, Issue tracker, Triage labels, Conventions, Issue tracker: Local
Markdown, Issue tracker: Local Markdown (.scratch/) (+4 more)

### Community 39 - "Phone Drawer & Firefox Support"

Cohesion: 0.16
Nodes (11): Drawer.tsx (swipeable <dialog> drawer / bottom sheet), Phone layout testing (PHONE, PhoneSheets), On a phone
the details sheet stays open after a torrent is tapped, Preconditions, Steps, On a phone Close details closes the sheet
and the list can be used again, Preconditions, Steps (+3 more)

### Community 40 - "E2E Review Guide"

Cohesion: 0.14
Nodes (14): Polling hooks (useTorrents 2s, useCategories 5s), Absence checks, Building preconditions, E2E review guide,
E2E stack (two qBittorrent 5.3.1 + panel :18080, unavailable :18089), Other parts of the page, Precondition helpers
(removeAllTorrents, addStoppedTorrent, addStoppedMagnet, createCategory, makeTorrentFile, uniqueName), Run one spec (+6
more)

### Community 42 - "useTorrentMutations.ts"

Cohesion: 0.10
Nodes (25): DeleteConfirmModal(), handleClose(), handleConfirm(), DeleteConfirmModalProps, RecheckConfirmModal(),
handleClose(), handleConfirm(), RecheckConfirmModalProps (+17 more)

### Community 43 - "Stub Server"

Cohesion: 0.21
Nodes (11): CONTROL_PORT, forward(), forwardPrefsWithoutUpnp(), hanging, listen(), MODES, setMode(), stopListening() (+3
more)

### Community 45 - "Root AGENTS.md Rules"

Cohesion: 0.22
Nodes (4): Dev workflow, make dev workflow (Vite :3000 + Go :8080), qbittorrent-panel, Rules

### Community 48 - "A setting one Server does not report shows "not supported" and is not counted as a difference"

Cohesion: 0.50
Nodes (3): A setting one Server does not report shows "not supported" and is not counted as a difference, Preconditions,
Steps

### Community 49 - "pnpm Workspace"

Cohesion: 0.25
Nodes (7): minimumReleaseAge, onlyBuiltDependencies, overrides, seroval@>=0.2.0 <=1.4.0, seroval@<=1.4.0, seroval@<
1.4.1, yaml@>=2.0.0 <2.8.3

### Community 50 - "PWA Manifest"

Cohesion: 0.25
Nodes (7): background_color, display, icons, name, short_name, start_url, theme_color

### Community 51 - "E2E Stack Script"

Cohesion: 0.48
Nodes (6): API_KEYS, down(), PORTS, stack.sh script, up(), wait_for()

### Community 52 - "useServerSettings.ts"

Cohesion: 0.09
Nodes (29): @tanstack/react-query@^5.108.8, QUERY_KEY, readServerSettings(), ServerSettingsEntry, ServerWrite,
useApplyServerSettings(), useServerSettings(), TorrentsVariables (+21 more)

### Community 53 - "panel.ts"

Cohesion: 0.18
Nodes (3): NO_DRAFTS, PhoneSheets, settled()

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
Nodes (4): Sidebar.tsx (category/server/tracker filter panel), On a phone choosing a category closes the filters drawer
and filters the list, Preconditions, Steps

### Community 58 - "TanStack Beach Art"

Cohesion: 0.40
Nodes (5): Striped Beach Chair, TanStack Circle Logo (Tropical Island Mark), Palm Tree, Sunset Gradient Background with
Ocean Waves, TanStack Brand

### Community 60 - "TanStack Wordmark"

Cohesion: 0.67
Nodes (4): TanStack Circular Emblem (palm tree / waves), TANSTACK Lettering, TanStack (brand), TanStack Wordmark Logo
(White)

### Community 61 - "React Logo SVG"

Cohesion: 0.83
Nodes (4): Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island), logo.svg (React atom logo with
center emblem), React Atom Orbits Shape, React Brand Color #61DAFB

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

### Community 86 - "useRss.ts"

Cohesion: 0.07
Nodes (44): ConfirmDialog(), ConfirmDialogProps, InitialLoadStatus(), InitialLoadStatusProps, LeaveWithDraftsGuard(),
FeedRow(), formatDate(), RssPanel() (+36 more)

### Community 87 - "models_gen.go"

Cohesion: 0.07
Nodes (20): Category, File, Mutation, Query, QueryResolver, ResolverRoot, RssArticle, RssFeed (+12 more)

### Community 89 - "FetchFromEachServer"

Cohesion: 0.28
Nodes (8): ServerFailure, ServerResult, GetAllCategories(), CollectCategories(), FetchFromEachServer(), fetchWithTimeout
(), TorrentUpload(), Category

### Community 90 - "DeleteTorrentsArgs"

Cohesion: 0.23
Nodes (5): DeleteTorrentInfo, DeleteTorrentsArgs, DeleteTorrentsResults, UnmarshalDeleteTorrentInfo(),
UnmarshalDeleteTorrentsArgs()

### Community 91 - "devDependencies"

Cohesion: 0.12
Nodes (16): devDependencies, babel-plugin-react-compiler@^1.0.0, @biomejs/biome@2.6.11, jsdom@^31.3.0, @playwright/test
@^1.66.1, @types/node@^26.6.12, @types/react@^19.3.4, @types/react-dom@^19.3.0 (+8 more)

### Community 92 - "Resume in the toolbar on the Server settings page does not start a torrent selected earlier"

Cohesion: 0.50
Nodes (3): Preconditions, Resume in the toolbar on the Server settings page does not start a torrent selected earlier,
Steps

### Community 93 - "A Server that never answers shows as an unavailable column after the wait"

Cohesion: 0.50
Nodes (3): A Server that never answers shows as an unavailable column after the wait, Preconditions, Steps

### Community 94 - "contrastAndTargetSize.spec.ts"

Cohesion: 0.43
Nodes (6): boxOf(), expectAccentButton(), expectContrast(), expectTarget(), Contrast, contrast()

### Community 96 - "A Server that rejects the panel's sign-in shows as an unavailable column"

Cohesion: 0.50
Nodes (3): A Server that rejects the panel's sign-in shows as an unavailable column, Preconditions, Steps

### Community 97 - "The navigation opens the Server settings page with the five Connection sections and readable values"

Cohesion: 0.50
Nodes (3): Preconditions, Steps, The navigation opens the Server settings page with the five Connection sections and
readable values

### Community 98 - "Two settings changed on one Server make their section read "2 differ" and highlight both Servers' cells"

Cohesion: 0.50
Nodes (3): Preconditions, Steps, Two settings changed on one Server make their section read "2 differ" and highlight
both Servers' cells

### Community 99 - "Matching sections read "all match", start closed and open and close on click"

Cohesion: 0.50
Nodes (3): Matching sections read "all match", start closed and open and close on click, Preconditions, Steps

### Community 100 - "The Differences only filter hides matching rows and sections, and unticking restores them"

Cohesion: 0.50
Nodes (3): Preconditions, Steps, The Differences only filter hides matching rows and sections, and unticking restores
them

### Community 101 - "Only the four Server-specific rows carry the server-specific marker"

Cohesion: 0.50
Nodes (3): On the Connection tab, only the four Server-specific rows carry the server-specific marker, Preconditions,
Steps

### Community 102 - "A proxy password set on a Server is never shown or sent to the page"

Cohesion: 0.50
Nodes (3): A proxy password set on a Server is never shown or sent to the page, Preconditions, Steps

### Community 103 - "Connection and upload limits of 0 or less show as unlimited, and a limit of 1 shows as 1"

Cohesion: 0.50
Nodes (3): Connection and upload limits of 0 or less show as their stored -1, and a limit of 1 shows as 1,
Preconditions, Steps

### Community 104 - "The Unavailable server keeps a marked column with empty cells while the others show values"

Cohesion: 0.50
Nodes (3): Preconditions, Steps, The Unavailable server keeps a marked column with empty cells while the others show
values

### Community 105 - "A narrow window scrolls the table sideways inside its area and never the page"

Cohesion: 0.50
Nodes (3): A narrow window scrolls the table sideways inside its area and never the page, Preconditions, Steps

### Community 106 - "config.go"

Cohesion: 0.15
Nodes (4): Config, Env, QbLogin, Login()

### Community 107 - "panel.stubonly.yaml"

Cohesion: 0.33
Nodes (5): endpoints, apiKey, path, env, port

### Community 108 - "panel.three.yaml"

Cohesion: 0.33
Nodes (5): endpoints, apiKey, path, env, port

### Community 109 - "PauseTorrentsArgs"

Cohesion: 0.23
Nodes (5): PauseTorrentInfo, PauseTorrentsArgs, PauseTorrentsResults, UnmarshalPauseTorrentInfo(),
UnmarshalPauseTorrentsArgs()

### Community 110 - "With three working Servers, only the odd Server out is highlighted"

Cohesion: 0.50
Nodes (3): Preconditions, Steps, With three working Servers, only the odd Server out is highlighted

### Community 111 - "When every Server is unavailable, the page shows an error with a Retry button that recovers"

Cohesion: 0.50
Nodes (3): Preconditions, Steps, When every Server is unavailable, the page shows an error with a Retry button that
recovers

### Community 112 - "UNAVAILABLE_SERVER_URL"

Cohesion: 0.14
Nodes (7): capture(), run(), StuckStep, test, watchAppearance(), Read first, UNAVAILABLE_SERVER_URL

### Community 115 - "._CreateCategoryResult_Success"

Cohesion: 0.25
Nodes (3): CreateCategoryArgs, CreateCategoryResult, UnmarshalCreateCategoryArgs()

### Community 118 - "RecheckTorrentInfo"

Cohesion: 0.21
Nodes (5): RecheckTorrentInfo, RecheckTorrentsArgs, RecheckTorrentsResults, UnmarshalRecheckTorrentInfo(),
UnmarshalRecheckTorrentsArgs()

### Community 119 - "package.json"

Cohesion: 0.15
Nodes (12): @testing-library/dom@^10.4.2, @testing-library/react@^16.3.3, vitest@^5.1.2, engines, node, name,
packageManager, private (+4 more)

### Community 120 - "vite.config.ts"

Cohesion: 0.15
Nodes (10): @tailwindcss/vite@^4.3.5, @rolldown/plugin-babel@^0.3.2, @tanstack/devtools-vite@^0.8.8,
vite@^8.4.4, @vitejs/plugin-react@^6.3.1, @rolldown/plugin-babel, @tailwindcss/vite, @tanstack/devtools-vite (+2 more)

### Community 124 - "scripts"

Cohesion: 0.22
Nodes (9): scripts, build, check, dev, e2e, format, lint, serve (+1 more)

### Community 126 - "stack-lock.ts"

Cohesion: 0.36
Nodes (5): acquireStackLock(), release(), alive(), LOCK_DIR, ownerPid()

### Community 128 - "servers.ts"

Cohesion: 0.19
Nodes (12): LIMIT_ROWS, addStoppedMagnet(), auth(), CONNECTION_DEFAULTS, createCategory(), getServerSettings(),
resetConnectionSettings(), setServerSettings() (+4 more)

## Ambiguous Edges - Review These

- `TanStack (brand)` → `TanStack Circular Emblem (palm tree / waves)`  [AMBIGUOUS]
  frontend/public/tanstack-word-logo-white.svg · relation: conceptually_related_to
- `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` → `React Atom Orbits Shape`  [AMBIGUOUS]
  frontend/src/logo.svg · relation: conceptually_related_to

## Knowledge Gaps

- **35 isolated node(s):** `API_KEYS`, `PORTS`, `github.com/kingsukhoi/qbitorrent-panel`,
  `Working torrents listed within 10 seconds despite hanging server`,
  `Live warning clear and torrent reappearance on server recovery` (+30 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 557 node(s) total
  have ≤1 connection when file, concept and rationale nodes are included.)
- **32 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions

_Questions this graph is uniquely positioned to answer:_

- **Why does `executionContext` connect `executionContext` to `.marshalNString2string`, `ResumeTorrentsArgs`, `._File`,
  `.marshalOString2ᚖstring`, `github.com/99designs/gqlgen/graphql.Marshaler`, `._RssArticle`,
  `.unmarshalNString2string`, `._RssFeed`, `._RssMatch`, `.childFields_Tracker`, `context.Context`,
  `github.com/vektah/gqlparser/v2/ast.SelectionSet`, `.___InputValue`, `.___Field`, `._RssSettings`,
  `github.com/99designs/gqlgen/graphql.CollectedField`, `models_gen.go`, `.___Type`, `DeleteTorrentsArgs`,
  `.___Directive`, `PauseTorrentsArgs`, `TorrentSyncAPIArgs`, `newExecutionContext`, `._CreateCategoryResult_Success`,
  `RecheckTorrentInfo`, `._Query`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **What connects `API_KEYS`, `PORTS`, `github.com/kingsukhoi/qbitorrent-panel` to the rest of the system?**
  _35 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `.marshalNString2string` be split into smaller, more focused modules?**
  _Cohesion score 0.10128205128205128 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `servers.ts` to `servers.ts`, `playwright.config.ts`, `ServerSettingsPage`,
  `UNAVAILABLE_SERVER_URL`, `panel.ts`, `package.json`, `applyAnnouncements.spec.ts`, `devDependencies`, `test.ts`,
  `contrastAndTargetSize.spec.ts`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `._File` be split into smaller, more focused modules?**
  _Cohesion score 0.14855072463768115 - nodes in this community are weakly interconnected._

### Low-confidence Hints

_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `TanStack (brand)` and `TanStack Circular Emblem (palm tree / waves)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` and
  `React Atom Orbits Shape`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._