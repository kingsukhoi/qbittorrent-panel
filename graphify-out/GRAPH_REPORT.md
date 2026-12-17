# Graph Report - qbittorrent-panel  (2026-12-17)

## Corpus Check
- 152 files · ~72,028 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .graphqls 4, .http 2)

## Summary
- 1628 nodes · 4907 edges · 91 communities (70 shown, 21 thin omitted)
- Extraction: 84% EXTRACTED · 16% INFERRED · 0% AMBIGUOUS · INFERRED: 798 edges (avg confidence: 0.85)
- Token cost: 547,653 input · 289,117 output

## Graph Freshness
- Built from commit: `5a063a3a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- E2E Review Specs (Unavailable Servers)
- context.Context
- QueryResolver
- MutationResolver
- executionContext
- RSS Rule Editor
- qBittorrent HTTP Client
- graphqlServer Main & Imports
- Rebase Workflow
- App Layout & Routing
- echo.go
- RSS Feed & Confirm Modals
- gqlgen Config
- Container Build Workflow
- Unavailable Servers Cases
- Go HTTP Tests
- TorrentTable.tsx
- types.ts
- Biome Config
- useTorrentMutations.ts
- Frontend README
- Dependabot Config
- dependencies
- types.ts
- TypeScript Config
- Frontend Rules: Modals & Popovers
- ComplexityRoot
- qbtPanel CLI Commands
- E2E Docker Compose
- ADR & Domain Docs
- devDependencies
- Root CLAUDE.md & Agent Skills
- Phone Drawer & Firefox Support
- E2E Review Guide
- Torrent
- models_gen.go
- Stub Server
- Root AGENTS.md Rules
- npm Scripts
- Executable Schema
- config.go
- pnpm Workspace
- PWA Manifest
- E2E Stack Script
- Sidebar.tsx
- PauseTorrentsArgs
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
- ResumeTorrentsArgs
- vite.config.ts
- serverFetch.go
- package.json
- CreateCategoryArgs

## God Nodes (most connected - your core abstractions)
1. `executionContext` - 436 edges
2. `Client` - 44 edges
3. `TorrentsPage` - 29 edges
4. `@playwright/test` - 27 edges
5. `action()` - 25 edges
6. `verify()` - 25 edges
7. `test` - 24 edges
8. `addStoppedTorrent()` - 23 edges
9. `removeAllTorrents()` - 22 edges
10. `uniqueName()` - 21 edges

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

## Hyperedges (group relationships)
- **native-dialogs phone-details-sheet scenario cases** — qa_manual_native_dialogs_m1_phone_details_sheet_stays_open_manual_on_a_phone_the_details_sheet_stays_open_after_a_torrent_is_tapped, qa_manual_native_dialogs_m2_phone_close_details_manual_on_a_phone_close_details_closes_the_sheet_and_the_list_can_be_used_again, qa_manual_native_dialogs_m3_phone_second_torrent_details_manual_on_a_phone_a_second_torrent_opens_its_details_sheet_after_the_first_was_closed [EXTRACTED 1.00]
- **Cases asserting no page-level failure on partial server failure** — qa_manual_unavailable_servers_c1_torrents_of_working_servers_visible_manual_case, qa_manual_unavailable_servers_c6_torrent_fetching_metadata_manual_case, qa_manual_unavailable_servers_c10_hanging_server_manual_case, qa_manual_unavailable_servers_c11_file_list_error_on_one_server_manual_case [EXTRACTED 1.00]
- **Server settings Apply lifecycle** — glossary_draft, glossary_apply, glossary_reported_value, glossary_unapplied_change, glossary_server_settings [EXTRACTED 1.00]
- **One-server-down manual cases** — qa_manual_unavailable_servers_c1_torrents_of_working_servers_visible_manual_case, qa_manual_unavailable_servers_c2_servers_filter_names_unavailable_server_manual_case, qa_manual_unavailable_servers_c3_servers_list_marks_unavailable_server_manual_case, qa_manual_unavailable_servers_c4_choosing_unavailable_server_manual_case, qa_manual_unavailable_servers_c5_categories_of_working_servers_manual_case, qa_manual_unavailable_servers_c7_leaving_unavailable_server_filter_manual_case, qa_manual_unavailable_servers_c8_torrent_details_while_server_down_manual_case, qa_manual_unavailable_servers_c9_upload_into_category_while_server_down_manual_case, qa_manual_unavailable_servers_c13_no_old_rows_after_choosing_down_server_manual_case [EXTRACTED 1.00]
- **native-dialogs desktop-dialogs scenario cases (Modal.tsx)** — qa_manual_native_dialogs_m5_delete_dialog_removes_torrent_manual_deleting_a_torrent_through_the_delete_dialog_removes_it_from_the_list, qa_manual_native_dialogs_m6_add_category_dialog_manual_adding_a_category_through_the_add_category_dialog_creates_it_on_the_chosen_server, frontend_agents_modal_component [INFERRED 0.85]
- **Phone Drawer.tsx sheet/drawer manual cases** — frontend_agents_drawer_component, qa_manual_native_dialogs_m1_phone_details_sheet_stays_open_manual_on_a_phone_the_details_sheet_stays_open_after_a_torrent_is_tapped, qa_manual_native_dialogs_m2_phone_close_details_manual_on_a_phone_close_details_closes_the_sheet_and_the_list_can_be_used_again, qa_manual_native_dialogs_m3_phone_second_torrent_details_manual_on_a_phone_a_second_torrent_opens_its_details_sheet_after_the_first_was_closed, qa_manual_native_dialogs_m4_phone_filters_drawer_closes_manual_on_a_phone_choosing_a_category_closes_the_filters_drawer_and_filters_the_list [INFERRED 0.85]
- **Unavailable server handling across backend, client and e2e** — glossary_unavailable_server, docs_adr_0001_partial_graphql_errors_for_unavailable_servers_adr, docs_adr_0001_partial_graphql_errors_for_unavailable_servers_partial_result, frontend_agents_graphqlclient, frontend_e2e_support_review_guide_stub_panel [INFERRED 0.85]
- **UI signals naming an unavailable server** — qa_manual_unavailable_servers_c2_servers_filter_names_unavailable_server_manual_servers_filter_unavailable_warning, qa_manual_unavailable_servers_c3_servers_list_marks_unavailable_server_manual_servers_list_unavailable_marker, qa_manual_unavailable_servers_c4_choosing_unavailable_server_manual_torrent_list_unavailable_message [INFERRED 0.85]

## Communities (91 total, 21 thin omitted)

### Community 0 - "E2E Review Specs (Unavailable Servers)"
Cohesion: 0.10
Nodes (39): watchWorkingTorrents(), action(), capture(), run(), StuckStep, test, verify(), watchAppearance() (+31 more)

### Community 3 - "context.Context"
Cohesion: 0.07
Nodes (6): CreateCategoryResult, DeleteTorrentInfo, DeleteTorrentsResults, ResumeTorrentInfo, UnmarshalDeleteTorrentInfo(), UnmarshalResumeTorrentInfo()

### Community 4 - "QueryResolver"
Cohesion: 0.12
Nodes (7): Category, QueryResolver, RssMatch, RssRule, RssSettings, queryResolver, rssClients()

### Community 5 - "MutationResolver"
Cohesion: 0.17
Nodes (4): MutationResolver, RssRuleInput, mutationResolver, rssClient()

### Community 6 - "executionContext"
Cohesion: 0.07
Nodes (3): executionContext, PauseTorrentsResults, ResumeTorrentsResults

### Community 8 - "RSS Rule Editor"
Cohesion: 0.09
Nodes (34): emptyRule, RssRuleEditor(), handleTest(), RssRuleEditorProps, toInput(), useRemoveRssRule(), useRssMatchingArticles(), useSetRssRule() (+26 more)

### Community 9 - "qBittorrent HTTP Client"
Cohesion: 0.08
Nodes (10): flattenRssItems(), Client, ClientRegistry, RssArticle, RssFeed, RssPrefs, RssRule, TorrentFile (+2 more)

### Community 11 - "Rebase Workflow"
Cohesion: 0.05
Nodes (37): cancel-in-progress, group, REPO, jobs, rebase, name, on, push (+29 more)

### Community 12 - "App Layout & Routing"
Cohesion: 0.08
Nodes (28): @tanstack/react-query@^5.108.4, @tanstack/react-router@^1.170.46, AppLayout(), InitialLoadStatus(), InitialLoadStatusProps, useIsMobile(), LayoutContext, LayoutContextValue (+20 more)

### Community 13 - "echo.go"
Cohesion: 0.15
Nodes (6): main(), mountFrontend(), NewEchoHandler(), pathExist(), requestLogger(), NewGraphqlHandler()

### Community 14 - "RSS Feed & Confirm Modals"
Cohesion: 0.13
Nodes (19): AddRssFeedModal(), AddRssFeedModalProps, ConfirmDialog(), ConfirmDialogProps, Modal(), ModalProps, FeedRow(), RssPanel() (+11 more)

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
Cohesion: 0.18
Nodes (20): ReportUnavailableServers(), failingServer(), fakeServer(), gqlContext(), hangingServer(), healthyServer(), TestCollectCategories_CountsServersWithNoCategories(), TestCollectCategories_SkipsUnavailableServer() (+12 more)

### Community 19 - "TorrentTable.tsx"
Cohesion: 0.17
Nodes (15): ProgressBar(), ProgressBarProps, formatDate(), columnHelper, columns, defaultSorting, features, formatBytes() (+7 more)

### Community 20 - "types.ts"
Cohesion: 0.07
Nodes (28): GraphQL schema, Key files, Dev workflow, GraphQL schema, Key files, qbittorrent-panel — Frontend, Rules, Stack (+20 more)

### Community 21 - "Biome Config"
Cohesion: 0.08
Nodes (23): source, assist, actions, files, ignoreUnknown, includes, formatter, enabled (+15 more)

### Community 22 - "useTorrentMutations.ts"
Cohesion: 0.13
Nodes (18): DeleteConfirmModal(), handleClose(), handleConfirm(), DeleteConfirmModalProps, DeleteConfirmModal, Toolbar(), UploadTorrentModal, CreateCategoryArgs (+10 more)

### Community 24 - "Frontend README"
Cohesion: 0.09
Nodes (22): Adding A Route, Adding Links, Biome Linting And Formatting, Building For Production, Data Fetching, Demo files, Demo Files Convention, Getting Started (+14 more)

### Community 26 - "Dependabot Config"
Cohesion: 0.09
Nodes (21): default-days, semver-major-days, semver-minor-days, semver-patch-days, applies-to, patterns, applies-to, patterns (+13 more)

### Community 27 - "dependencies"
Cohesion: 0.12
Nodes (17): dependencies, linkify-react@^4.4.0, linkifyjs@^4.4.0, lucide-react@^1.87.0, react@^19.3.1, react-dom@^19.3.1, tailwindcss@^4.3.5, @tanstack/react-devtools@^0.10.15 (+9 more)

### Community 29 - "types.ts"
Cohesion: 0.13
Nodes (23): DetailsPanel(), handleTabKeyDown(), panelId(), renderTabBar(), renderTabContent(), tabClass(), tabId(), formatBytes() (+15 more)

### Community 30 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+10 more)

### Community 31 - "Frontend Rules: Modals & Popovers"
Cohesion: 0.14
Nodes (13): CreateCategoryModal.tsx (server dropdown with torrent counts), DetailsPanel.tsx (torrent details + trackers), qbittorrent-panel Frontend rules, Frontend stack (React 19, Vite, TanStack Router/Query v5, Tailwind v4, Headless UI v2, Lucide), Modal.tsx (native <dialog> + showModal()), Toolbar.tsx (add torrent / add category dropdown), frontend CLAUDE.md (@AGENTS.md include), Deleting a torrent through the delete dialog removes it from the list (+5 more)

### Community 32 - "ComplexityRoot"
Cohesion: 0.33
Nodes (4): ComplexityRoot, DeleteTorrentsArgs, UnmarshalDeleteTorrentsArgs(), UnmarshalRssRuleInput()

### Community 33 - "qbtPanel CLI Commands"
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
Nodes (16): devDependencies, babel-plugin-react-compiler@^1.0.0, @biomejs/biome@2.6.10, jsdom@^31.0.1, @playwright/test@^1.66.0, @testing-library/dom@^10.4.2, @testing-library/react@^16.3.3, @types/react@^19.3.3 (+8 more)

### Community 38 - "Root CLAUDE.md & Agent Skills"
Cohesion: 0.14
Nodes (12): Agent skills, Domain docs, graphify, Issue tracker, Triage labels, Conventions, Issue tracker: Local Markdown, Issue tracker: Local Markdown (.scratch/) (+4 more)

### Community 39 - "Phone Drawer & Firefox Support"
Cohesion: 0.16
Nodes (11): Drawer.tsx (swipeable <dialog> drawer / bottom sheet), Phone layout testing (PHONE, PhoneSheets), On a phone the details sheet stays open after a torrent is tapped, Preconditions, Steps, On a phone Close details closes the sheet and the list can be used again, Preconditions, Steps (+3 more)

### Community 40 - "E2E Review Guide"
Cohesion: 0.14
Nodes (14): Polling hooks (useTorrents 2s, useCategories 5s), Absence checks, Building preconditions, E2E review guide, E2E stack (two qBittorrent 5.3.1 + panel :18080, unavailable :18089), Other parts of the page, Precondition helpers (removeAllTorrents, addStoppedTorrent, addStoppedMagnet, createCategory, makeTorrentFile, uniqueName), Run one spec (+6 more)

### Community 41 - "Torrent"
Cohesion: 0.19
Nodes (8): File, ResolverRoot, Torrent, TorrentResolver, Tracker, Resolver, torrentResolver, ReportPartialFieldError()

### Community 42 - "models_gen.go"
Cohesion: 0.23
Nodes (7): Mutation, Query, RssArticle, RssFeed, SyncAPIResults, TorrentSyncAPIArgs, UnmarshalTorrentSyncApiArgs()

### Community 43 - "Stub Server"
Cohesion: 0.21
Nodes (10): CONTROL_PORT, forward(), hanging, listen(), MODES, setMode(), stopListening(), stub (+2 more)

### Community 45 - "Root AGENTS.md Rules"
Cohesion: 0.22
Nodes (4): Dev workflow, make dev workflow (Vite :3000 + Go :8080), qbittorrent-panel, Rules

### Community 46 - "npm Scripts"
Cohesion: 0.22
Nodes (9): scripts, build, check, dev, e2e, format, lint, serve (+1 more)

### Community 48 - "config.go"
Cohesion: 0.13
Nodes (5): Config, Env, QbLogin, NewExecutableSchema(), Login()

### Community 49 - "pnpm Workspace"
Cohesion: 0.25
Nodes (7): minimumReleaseAge, onlyBuiltDependencies, overrides, seroval@>=0.2.0 <=1.4.0, seroval@<=1.4.0, seroval@<1.4.1, yaml@>=2.0.0 <2.8.3

### Community 50 - "PWA Manifest"
Cohesion: 0.25
Nodes (7): background_color, display, icons, name, short_name, start_url, theme_color

### Community 51 - "E2E Stack Script"
Cohesion: 0.48
Nodes (6): API_KEYS, down(), PORTS, stack.sh script, up(), wait_for()

### Community 52 - "Sidebar.tsx"
Cohesion: 0.11
Nodes (20): @headlessui/react@^2.2.10, CreateCategoryModal(), CreateCategoryModalProps, FilterCombobox(), FilterOption, Sidebar(), clearFilters(), filterContent() (+12 more)

### Community 53 - "PauseTorrentsArgs"
Cohesion: 0.31
Nodes (4): PauseTorrentInfo, PauseTorrentsArgs, UnmarshalPauseTorrentInfo(), UnmarshalPauseTorrentsArgs()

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

### Community 86 - "vite.config.ts"
Cohesion: 0.15
Nodes (10): @tailwindcss/vite@^4.3.5, @rolldown/plugin-babel@^0.3.2, @tanstack/devtools-vite@^0.8.7, vite@^8.4.1, @vitejs/plugin-react@^6.3.1, @rolldown/plugin-babel, @tailwindcss/vite, @tanstack/devtools-vite (+2 more)

### Community 87 - "serverFetch.go"
Cohesion: 0.23
Nodes (8): ServerFailure, ServerResult, GetAllCategories(), CollectCategories(), FetchFromEachServer(), fetchWithTimeout(), TorrentUpload(), Category

### Community 89 - "package.json"
Cohesion: 0.18
Nodes (10): @types/node@^26.6.11, @types/react-dom@^19.3.0, engines, node, name, packageManager, private, type (+2 more)

## Ambiguous Edges - Review These
- `TanStack (brand)` → `TanStack Circular Emblem (palm tree / waves)`  [AMBIGUOUS]
  frontend/public/tanstack-word-logo-white.svg · relation: conceptually_related_to
- `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` → `React Atom Orbits Shape`  [AMBIGUOUS]
  frontend/src/logo.svg · relation: conceptually_related_to

## Knowledge Gaps
- **35 isolated node(s):** `API_KEYS`, `PORTS`, `github.com/kingsukhoi/qbitorrent-panel`, `Working torrents listed within 10 seconds despite hanging server`, `Live warning clear and torrent reappearance on server recovery` (+30 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 434 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `executionContext` connect `executionContext` to `ComplexityRoot`, `github.com/99designs/gqlgen/graphql.CollectedField`, `github.com/99designs/gqlgen/graphql.Marshaler`, `context.Context`, `Introspection Schema & Types`, `Torrent`, `graphqlServer Main & Imports`, `._RssFeed`, `Executable Schema`, `.___Directive`, `PauseTorrentsArgs`, `GraphQL File Type`, `._RssSettings`, `.___Field`, `CreateCategoryArgs`, `.marshalOString2ᚖstring`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **What connects `API_KEYS`, `PORTS`, `github.com/kingsukhoi/qbitorrent-panel` to the rest of the system?**
  _35 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `E2E Review Specs (Unavailable Servers)` be split into smaller, more focused modules?**
  _Cohesion score 0.10266457680250783 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `E2E Review Specs (Unavailable Servers)` to `package.json`, `devDependencies`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `github.com/99designs/gqlgen/graphql.CollectedField` be split into smaller, more focused modules?**
  _Cohesion score 0.057777777777777775 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `TanStack (brand)` and `TanStack Circular Emblem (palm tree / waves)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` and `React Atom Orbits Shape`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._