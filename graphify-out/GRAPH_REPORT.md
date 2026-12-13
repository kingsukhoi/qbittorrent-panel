# Graph Report - qbittorrent-panel  (2026-12-13)

## Corpus Check
- 91 files · ~66,509 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1556 nodes · 4613 edges · 99 communities (66 shown, 33 thin omitted)
- Extraction: 83% EXTRACTED · 17% INFERRED · 0% AMBIGUOUS · INFERRED: 773 edges (avg confidence: 0.85)
- Token cost: 119,965 input · 0 output

## Community Hubs (Navigation)
- E2E Review Specs
- GraphQL Mutation Execution
- Frontend Dependencies
- qBittorrent HTTP Client
- Rebase Workflow
- GraphQL Server Entry
- gqlgen Config
- Container Build Workflow
- Unavailable Servers QA Cases
- Frontend Tooling Docs
- Modals And Load Status
- Server Fetch Helpers Tests
- RSS Rule Editor
- App Layout
- Torrent Details Panel
- Generated Marshalers
- Biome Config
- Delete And Toolbar
- RSS Mutation Resolvers
- CLI Commands
- Torrent Table
- Generated Go Imports
- RSS Hooks
- Dependabot Config
- Partial GraphQL Client
- TypeScript Config
- HTTP Router Setup
- E2E Docker Compose
- Repo Agent Rules
- GraphQL Model Types
- Resume Torrents Mutation
- E2E Stub Server
- Upload Torrent Modal
- Router Tests
- Resolver Root
- Query Resolvers
- Issue Tracker Docs
- E2E Review Guide
- Torrent Query Resolvers
- ADR And Domain Docs
- Upload Handler Batch
- Package Scripts
- Executable Schema
- Delete Torrents Mutation
- Create Category Mutation
- pnpm Workspace
- PWA Manifest
- TanStack Logo Assets
- Pause Torrents Mutation
- Glossary And E2E Rules
- Frontend Agent Rules
- Original Frontend Rules
- E2E Stack Script
- E2E Panel Config
- Stub Panel Config
- Server Settings Terms
- Delete Torrent Input
- Pause Torrent Input
- Biome Ignore Policy
- React Logo SVG
- JSON Time Type
- Case C10 Hanging Server
- Case C11 File List Error
- Case C12 Server Recovery
- Case C13 No Old Rows
- Case C1 Working Servers
- Case C2 Servers Filter
- Case C3 Servers List
- Case C4 Choose Down Server
- Case C5 Categories
- Case C6 Metadata Pending
- Case C7 Leave Filter
- Case C8 Tracker Details
- Case C9 Upload
- ADR 0001 Partial Errors
- Original Frontend Guide
- Initial Load Shell
- PWA Icon 192
- PWA Icon 512
- Isolated Nodes 94
- Isolated Nodes 95
- Isolated Nodes 98

## God Nodes (most connected - your core abstractions)
1. `executionContext` - 436 edges
2. `TorrentsPage` - 21 edges
3. `@playwright/test` - 20 edges
4. `action()` - 18 edges
5. `verify()` - 18 edges
6. `react` - 18 edges
7. `Unavailable Servers feature` - 18 edges
8. `compilerOptions` - 17 edges
9. `addStoppedTorrent()` - 17 edges
10. `test` - 17 edges

## Surprising Connections (you probably didn't know these)
- `Building preconditions` --references--> `uniqueName()`  [INFERRED]
  frontend/e2e/support/REVIEW-GUIDE.md → frontend/e2e/support/servers.ts
- `ADR-0001: Report unavailable servers with partial GraphQL errors` --conceptually_related_to--> `GraphQL schema`  [INFERRED]
  docs/adr/0001-partial-graphql-errors-for-unavailable-servers.md → AGENTS.md
- `main()` --calls--> `MustGetConfig()`  [EXTRACTED]
  cmd/graphqlServer/main.go → pkg/configuration/config.go
- `Agent skills config (issue tracker, triage labels, domain docs)` --references--> `Domain Docs`  [EXTRACTED]
  CLAUDE.md → docs/agents/domain.md
- `Domain Docs` --references--> `qbittorrent-panel`  [EXTRACTED]
  docs/agents/domain.md → GLOSSARY.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Server settings Apply lifecycle** — glossary_draft, glossary_apply, glossary_reported_value, glossary_unapplied_change, glossary_server_settings [EXTRACTED 1.00]
- **Unavailable server handling across backend, client and e2e** — glossary_unavailable_server, docs_adr_0001_partial_graphql_errors_for_unavailable_servers_adr, docs_adr_0001_partial_graphql_errors_for_unavailable_servers_partial_result, frontend_agents_graphqlclient, frontend_e2e_support_review_guide_stub_panel [INFERRED 0.85]
- **One-server-down manual cases** — qa_manual_unavailable_servers_c1_torrents_of_working_servers_visible_manual_case, qa_manual_unavailable_servers_c2_servers_filter_names_unavailable_server_manual_case, qa_manual_unavailable_servers_c3_servers_list_marks_unavailable_server_manual_case, qa_manual_unavailable_servers_c4_choosing_unavailable_server_manual_case, qa_manual_unavailable_servers_c5_categories_of_working_servers_manual_case, qa_manual_unavailable_servers_c7_leaving_unavailable_server_filter_manual_case, qa_manual_unavailable_servers_c8_torrent_details_while_server_down_manual_case, qa_manual_unavailable_servers_c9_upload_into_category_while_server_down_manual_case, qa_manual_unavailable_servers_c13_no_old_rows_after_choosing_down_server_manual_case [EXTRACTED 1.00]
- **UI signals naming an unavailable server** — qa_manual_unavailable_servers_c2_servers_filter_names_unavailable_server_manual_servers_filter_unavailable_warning, qa_manual_unavailable_servers_c3_servers_list_marks_unavailable_server_manual_servers_list_unavailable_marker, qa_manual_unavailable_servers_c4_choosing_unavailable_server_manual_torrent_list_unavailable_message [INFERRED 0.85]
- **Cases asserting no page-level failure on partial server failure** — qa_manual_unavailable_servers_c1_torrents_of_working_servers_visible_manual_case, qa_manual_unavailable_servers_c6_torrent_fetching_metadata_manual_case, qa_manual_unavailable_servers_c10_hanging_server_manual_case, qa_manual_unavailable_servers_c11_file_list_error_on_one_server_manual_case [EXTRACTED 1.00]

## Communities (99 total, 33 thin omitted)

### Community 1 - "E2E Review Specs"
Cohesion: 0.12
Nodes (36): watchWorkingTorrents(), action(), capture(), run(), StuckStep, test, verify(), watchAppearance() (+28 more)

### Community 3 - "Frontend Dependencies"
Cohesion: 0.05
Nodes (54): dependencies, @headlessui/react@^2.2.10, linkify-react@^4.4.0, linkifyjs@^4.4.0, lucide-react@^1.87.0, react@^19.3.1, react-dom@^19.3.1, tailwindcss@^4.3.5 (+46 more)

### Community 5 - "qBittorrent HTTP Client"
Cohesion: 0.08
Nodes (9): flattenRssItems(), ClientRegistry, RssArticle, RssFeed, RssPrefs, RssRule, TorrentFile, TorrentTracker (+1 more)

### Community 6 - "Rebase Workflow"
Cohesion: 0.05
Nodes (37): cancel-in-progress, group, REPO, jobs, rebase, name, on, push (+29 more)

### Community 7 - "GraphQL Server Entry"
Cohesion: 0.21
Nodes (7): printJson(), printTable(), PrintTorrentInfo(), Login(), Common, rssRuleTorrentParams, TorrentInfo

### Community 8 - "gqlgen Config"
Cohesion: 0.06
Nodes (31): autobind, call_argument_directives_with_null, exec, filename, layout, package, Files, Trackers (+23 more)

### Community 9 - "Container Build Workflow"
Cohesion: 0.06
Nodes (30): concurrency, permissions, runs-on, steps, cancel-in-progress, group, jobs, build (+22 more)

### Community 11 - "Unavailable Servers QA Cases"
Cohesion: 0.12
Nodes (27): Manual case: Torrents of a working server show while another server never answers, Working torrents listed within 10 seconds despite hanging server, Scenario: server-hangs (localhost:18083 accepts connections but never answers), Manual case: A failing file list on one server does not empty the torrent list, Scenario: file-list-fails (server errors on torrent file lists), Manual case: The page follows a server going down and coming back while it is open, Live warning clear and torrent reappearance on server recovery, Scenario: server-recovers (server stopped then restarted while page open) (+19 more)

### Community 12 - "Frontend Tooling Docs"
Cohesion: 0.08
Nodes (23): @tanstack/react-query@^5.108.4, @tanstack/react-router@^1.170.46, Frontend README (TanStack Starter), Biome Linting And Formatting, Demo Files Convention, Tailwind CSS Styling, TanStack React Query, TanStack Router (+15 more)

### Community 13 - "Modals And Load Status"
Cohesion: 0.10
Nodes (16): AddRssFeedModal(), ConfirmDialog(), ConfirmDialogProps, InitialLoadStatus(), InitialLoadStatusProps, FeedRow(), formatDate(), RssPanel() (+8 more)

### Community 14 - "Server Fetch Helpers Tests"
Cohesion: 0.20
Nodes (19): ServerFailure, ServerResult, CollectCategories(), FetchFromEachServer(), fetchWithTimeout(), ReportUnavailableServers(), failingServer(), fakeServer() (+11 more)

### Community 15 - "RSS Rule Editor"
Cohesion: 0.14
Nodes (22): emptyRule, handleTest(), RssRuleEditorProps, compileRegex(), EpisodeFilter, escapeRegex(), matchesEpisodeFilter(), matchesWildcard() (+14 more)

### Community 16 - "App Layout"
Cohesion: 0.16
Nodes (18): AppLayout(), AddRssFeedModalProps, CreateCategoryModal(), CreateCategoryModalProps, FilterCombobox(), FilterOption, Sidebar(), clearFilters() (+10 more)

### Community 17 - "Torrent Details Panel"
Cohesion: 0.12
Nodes (16): DetailsPanel(), handleTabKeyDown(), panelId(), renderTabBar(), renderTabContent(), tabClass(), tabId(), formatBytes() (+8 more)

### Community 20 - "Biome Config"
Cohesion: 0.08
Nodes (23): source, assist, actions, files, ignoreUnknown, includes, formatter, enabled (+15 more)

### Community 21 - "Delete And Toolbar"
Cohesion: 0.11
Nodes (19): DeleteConfirmModal(), handleClose(), handleConfirm(), DeleteConfirmModalProps, DeleteConfirmModal, Toolbar(), UploadTorrentModal, CreateCategoryArgs (+11 more)

### Community 22 - "RSS Mutation Resolvers"
Cohesion: 0.13
Nodes (6): MutationResolver, RssMatch, RssRuleInput, mutationResolver, UnmarshalRssRuleInput(), rssClient()

### Community 23 - "CLI Commands"
Cohesion: 0.12
Nodes (8): Globals, ListAbandonedTorrents, ListCmd, SyncCategoriesCmd, Config, Env, QbLogin, MustGetConfig()

### Community 24 - "Torrent Table"
Cohesion: 0.15
Nodes (16): columnHelper, columns, defaultSorting, features, formatBytes(), formatDate(), getProgress(), SelectToggle() (+8 more)

### Community 26 - "RSS Hooks"
Cohesion: 0.17
Nodes (20): useAddRssFeed(), useMarkRssRead(), useRefreshRssFeed(), useRemoveRssFeed(), useRemoveRssRule(), useRssMatchingArticles(), useRssMutation(), useSetRssRule() (+12 more)

### Community 27 - "Dependabot Config"
Cohesion: 0.09
Nodes (21): default-days, semver-major-days, semver-minor-days, semver-patch-days, applies-to, patterns, applies-to, patterns (+13 more)

### Community 28 - "Partial GraphQL Client"
Cohesion: 0.14
Nodes (13): vitest@^5.1.2, TorrentsVariables, unavailableServers(), graphqlClient, GraphQLError, GraphQLErrorEntry, GraphQLResponse, request() (+5 more)

### Community 30 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+10 more)

### Community 34 - "HTTP Router Setup"
Cohesion: 0.15
Nodes (7): main(), NewExecutableSchema(), mountFrontend(), NewEchoHandler(), pathExist(), requestLogger(), NewGraphqlHandler()

### Community 35 - "E2E Docker Compose"
Cohesion: 0.13
Nodes (16): QBT_LEGAL_NOTICE, QBT_WEBUI_PORT, name, environment, image, ports, tmpfs, volumes (+8 more)

### Community 36 - "Repo Agent Rules"
Cohesion: 0.15
Nodes (12): Dev workflow, GraphQL schema, make dev workflow (Vite :3000 + Go :8080), qbittorrent-panel, Rules, Partial result (data + errors with extensions.server), qbittorrent-panel Frontend rules, Frontend stack (React 19, Vite, TanStack Router/Query, Tailwind v4, Headless UI, Lucide) (+4 more)

### Community 37 - "GraphQL Model Types"
Cohesion: 0.16
Nodes (7): Mutation, Query, RssArticle, RssFeed, RssRule, RssSettings, rssClients()

### Community 38 - "Resume Torrents Mutation"
Cohesion: 0.23
Nodes (5): ResumeTorrentInfo, ResumeTorrentsArgs, ResumeTorrentsResults, UnmarshalResumeTorrentInfo(), UnmarshalResumeTorrentsArgs()

### Community 39 - "E2E Stub Server"
Cohesion: 0.21
Nodes (10): CONTROL_PORT, forward(), hanging, listen(), MODES, setMode(), stopListening(), stub (+2 more)

### Community 40 - "Upload Torrent Modal"
Cohesion: 0.20
Nodes (4): UploadTorrentModal(), UploadTorrentModalProps, useCategories(), getApiUrl()

### Community 41 - "Router Tests"
Cohesion: 0.27
Nodes (5): newFrontendServer(), serve(), TestMountFrontend_ClientRouteFallsBackToIndex(), TestMountFrontend_ExistingAssetServedWithItsType(), TestMountFrontend_MissingAssetIs404()

### Community 47 - "Issue Tracker Docs"
Cohesion: 0.22
Nodes (8): Agent skills config (issue tracker, triage labels, domain docs), Conventions, Issue tracker: Local Markdown, Issue tracker: Local Markdown (.scratch/), Wayfinding operations, When a skill says "fetch the relevant ticket", When a skill says "publish to the issue tracker", Triage Labels

### Community 48 - "E2E Review Guide"
Cohesion: 0.20
Nodes (9): Absence checks, Building preconditions, E2E review guide, Other parts of the page, Precondition helpers (removeAllTorrents, addStoppedTorrent, addStoppedMagnet, createCategory, uniqueName), Run one spec, The page, The stack (+1 more)

### Community 49 - "Torrent Query Resolvers"
Cohesion: 0.27
Nodes (3): queryResolver, torrentResolver, ReportPartialFieldError()

### Community 50 - "ADR And Domain Docs"
Cohesion: 0.22
Nodes (7): Sequential server fetch with 5s timeout each, Before exploring, read these, Domain Docs, File structure, Flag ADR conflicts, Use the glossary's vocabulary, Stub panel and stub Server (setStubMode proxy/refuse/hang/files-error)

### Community 52 - "Package Scripts"
Cohesion: 0.22
Nodes (9): scripts, build, check, dev, e2e, format, lint, serve (+1 more)

### Community 56 - "Delete Torrents Mutation"
Cohesion: 0.33
Nodes (4): ComplexityRoot, DeleteTorrentsArgs, DeleteTorrentsResults, UnmarshalDeleteTorrentsArgs()

### Community 57 - "Create Category Mutation"
Cohesion: 0.32
Nodes (3): CreateCategoryArgs, CreateCategoryResult, UnmarshalCreateCategoryArgs()

### Community 58 - "pnpm Workspace"
Cohesion: 0.25
Nodes (7): minimumReleaseAge, onlyBuiltDependencies, overrides, seroval@>=0.2.0 <=1.4.0, seroval@<=1.4.0, seroval@<1.4.1, yaml@>=2.0.0 <2.8.3

### Community 59 - "PWA Manifest"
Cohesion: 0.25
Nodes (7): background_color, display, icons, name, short_name, start_url, theme_color

### Community 60 - "TanStack Logo Assets"
Cohesion: 0.29
Nodes (8): Striped Beach Chair, TanStack Circle Logo (Tropical Island Mark), Palm Tree, Sunset Gradient Background with Ocean Waves, TanStack Brand, TanStack Circular Emblem (palm tree / waves), TANSTACK Lettering, TanStack Wordmark Logo (White)

### Community 61 - "Pause Torrents Mutation"
Cohesion: 0.39
Nodes (3): PauseTorrentsArgs, PauseTorrentsResults, UnmarshalPauseTorrentsArgs()

### Community 63 - "Glossary And E2E Rules"
Cohesion: 0.29
Nodes (5): E2E stack (two qBittorrent 5.3.1 + panel :18080, unavailable :18089), Language, qbittorrent-panel, Server, Unavailable server

### Community 64 - "Frontend Agent Rules"
Cohesion: 0.29
Nodes (6): Dev workflow, GraphQL schema, Key files, qbittorrent-panel — Frontend, Rules, Stack

### Community 65 - "Original Frontend Rules"
Cohesion: 0.29
Nodes (6): Dev workflow, GraphQL schema, Key files, qbittorrent-panel — Frontend, Rules, Stack

### Community 66 - "E2E Stack Script"
Cohesion: 0.48
Nodes (6): API_KEYS, down(), PORTS, stack.sh script, up(), wait_for()

### Community 68 - "E2E Panel Config"
Cohesion: 0.33
Nodes (5): endpoints, apiKey, path, env, port

### Community 69 - "Stub Panel Config"
Cohesion: 0.33
Nodes (5): endpoints, apiKey, path, env, port

### Community 70 - "Server Settings Terms"
Cohesion: 0.53
Nodes (6): Apply, Draft, Reported value, Server settings, Server-specific setting, Unapplied change

### Community 74 - "React Logo SVG"
Cohesion: 0.83
Nodes (4): Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island), logo.svg (React atom logo with center emblem), React Atom Orbits Shape, React Brand Color #61DAFB

### Community 76 - "Case C10 Hanging Server"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, Torrents of a working server show while another server never answers

### Community 77 - "Case C11 File List Error"
Cohesion: 0.50
Nodes (3): A failing file list on one server does not empty the torrent list, Preconditions, Steps

### Community 78 - "Case C12 Server Recovery"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, The page follows a server going down and coming back while it is open

### Community 79 - "Case C13 No Old Rows"
Cohesion: 0.50
Nodes (3): Choosing the unavailable server never shows the working servers' torrents, Preconditions, Steps

### Community 80 - "Case C1 Working Servers"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, Torrents of both working servers stay visible while a third server is unavailable

### Community 81 - "Case C2 Servers Filter"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, The Servers filter names the unavailable server and no working server

### Community 82 - "Case C3 Servers List"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, The Servers list keeps the unavailable server with a warning instead of a count

### Community 83 - "Case C4 Choose Down Server"
Cohesion: 0.50
Nodes (3): Choosing the unavailable server shows a message in the list that it is unavailable, Preconditions, Steps

### Community 84 - "Case C5 Categories"
Cohesion: 0.50
Nodes (3): Categories of the working servers stay available while a third server is unavailable, Preconditions, Steps

### Community 85 - "Case C6 Metadata Pending"
Cohesion: 0.50
Nodes (3): A torrent still fetching its metadata does not empty the torrent list, Preconditions, Steps

### Community 86 - "Case C7 Leave Filter"
Cohesion: 0.50
Nodes (3): Going back to all servers after choosing the unavailable one shows the torrents again, Preconditions, Steps

### Community 87 - "Case C8 Tracker Details"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, The trackers of a torrent on a working server show while another server is unavailable

### Community 88 - "Case C9 Upload"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, Uploading a torrent into a category works while another server is unavailable

### Community 91 - "Initial Load Shell"
Cohesion: 0.67
Nodes (3): index.html app shell, Inline initial-load spinner (progress.loading-spinner), Initial load

### Community 92 - "PWA Icon 192"
Cohesion: 0.67
Nodes (3): PWA / App Icon (192px), React (library brand), React Logo (logo192.png)

### Community 93 - "PWA Icon 512"
Cohesion: 0.67
Nodes (3): PWA / Web App Manifest Icon, React (framework), React Logo (512px)

## Ambiguous Edges - Review These
- `TanStack Brand` → `TanStack Circular Emblem (palm tree / waves)`  [AMBIGUOUS]
  frontend/public/tanstack-word-logo-white.svg · relation: conceptually_related_to
- `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` → `React Atom Orbits Shape`  [AMBIGUOUS]
  frontend/src/logo.svg · relation: conceptually_related_to

## Knowledge Gaps
- **27 isolated node(s):** `Striped Beach Chair`, `Palm Tree`, `Sunset Gradient Background with Ocean Waves`, `Biome`, `PWA / App Icon (192px)` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 404 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **33 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `executionContext` connect `GraphQL Mutation Execution` to `gqlgen Introspection Fields`, `Generated Field Contexts`, `Torrent Field Resolvers`, `Generated Marshalers`, `Category Schema Types`, `Generated Go Imports`, `RSS Feed Fields`, `Introspection Field Type`, `Introspection Type Marshal`, `RSS Article Fields`, `Resume Torrents Mutation`, `Resolver Root`, `Query Field Args`, `File Schema Type`, `Tracker Schema Type`, `Executable Schema`, `Introspection Directives`, `Introspection Schema`, `Delete Torrents Mutation`, `Create Category Mutation`, `Pause Torrents Mutation`, `RSS Settings Fields`, `Introspection Enum Values`, `Delete Torrent Input`, `Pause Torrent Input`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **What connects `Striped Beach Chair`, `Palm Tree`, `Sunset Gradient Background with Ocean Waves` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `gqlgen Introspection Fields` be split into smaller, more focused modules?**
  _Cohesion score 0.06030855539971949 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `E2E Review Specs` to `Frontend Dependencies`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `E2E Review Specs` be split into smaller, more focused modules?**
  _Cohesion score 0.115527950310559 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `TanStack Brand` and `TanStack Circular Emblem (palm tree / waves)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` and `React Atom Orbits Shape`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._