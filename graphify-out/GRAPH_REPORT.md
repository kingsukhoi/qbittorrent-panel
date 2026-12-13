# Graph Report - qbittorrent-panel  (2026-12-13)

## Corpus Check
- 151 files · ~71,644 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .graphqls 4, .http 2)

## Summary
- 1614 nodes · 4870 edges · 95 communities (75 shown, 20 thin omitted)
- Extraction: 84% EXTRACTED · 16% INFERRED · 0% AMBIGUOUS · INFERRED: 786 edges (avg confidence: 0.85)
- Token cost: 482,863 input · 289,117 output

## Graph Freshness
- Built from commit: `2424d112`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- context.Context
- E2E Review Specs
- qBittorrent HTTP Client
- GraphQL Server Entry
- types.ts
- useRss.ts
- Rebase Workflow
- gqlgen Config
- Container Build Workflow
- Unavailable Servers QA Cases
- Server Fetch Helpers Tests
- react
- UploadTorrentModal.tsx
- Biome Config
- TorrentTable.tsx
- Frontend Tooling Docs
- Frontend Tooling Docs 2
- react
- Dependabot Config
- models_gen.go
- qbittorrent-panel — Frontend
- RSS Mutation Resolvers
- TypeScript Config
- ._CreateCategoryResult
- config.go
- dependencies
- DetailsPanel.tsx
- Generated Go Imports
- E2E Docker Compose
- On a phone the details sheet stays open after a torrent is tapped
- DeleteTorrentInfo
- Frontend Dependencies 2
- On a phone Close details closes the sheet and the list can be used again
- Repo Agent Rules
- Frontend Dependencies 3
- On a phone a second torrent opens its details sheet after the first was closed
- DeleteTorrentsArgs
- PauseTorrentsArgs
- ResumeTorrentsArgs
- E2E Stub Server
- ADR And Domain Docs
- On a phone choosing a category closes the filters drawer and filters the list
- E2E Review Guide
- Issue Tracker Docs
- Package Scripts
- Executable Schema
- pnpm Workspace
- PWA Manifest
- Repo Agent Rules 2
- Glossary And E2E Rules
- E2E Stack Script
- models_gen.go
- E2E Panel Config
- Stub Panel Config
- Server Settings Terms
- TanStack Logo Assets
- Biome Ignore Policy
- TanStack Logo Assets 2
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
- Case C6 Metadata Pending
- Case C7 Leave Filter
- Case C8 Tracker Details
- Case C9 Upload
- ADR 0001 Partial Errors
- Original Frontend Guide
- Initial Load Shell
- PWA Icon 192
- PWA Icon 512
- Isolated Nodes 95
- Isolated Nodes 98
- Deleting a torrent through the delete dialog removes it from the list
- Adding a category through the add category dialog creates it on the chosen server
- CollectCategories
- ComplexityRoot
- package.json

## God Nodes (most connected - your core abstractions)
1. `executionContext` - 436 edges
2. `Client` - 44 edges
3. `TorrentsPage` - 28 edges
4. `@playwright/test` - 26 edges
5. `action()` - 24 edges
6. `verify()` - 24 edges
7. `addStoppedTorrent()` - 23 edges
8. `test` - 23 edges
9. `removeAllTorrents()` - 22 edges
10. `uniqueName()` - 21 edges

## Surprising Connections (you probably didn't know these)
- `Rules` --references--> `getApiUrl()`  [INFERRED]
  frontend/AGENTS.original.md → frontend/src/lib/api.ts
- `Rules` --references--> `getApiUrl()`  [INFERRED]
  frontend/AGENTS.md → frontend/src/lib/api.ts
- `Building preconditions` --references--> `uniqueName()`  [INFERRED]
  frontend/e2e/support/REVIEW-GUIDE.md → frontend/e2e/support/servers.ts
- `main()` --calls--> `MustGetConfig()`  [EXTRACTED]
  cmd/graphqlServer/main.go → pkg/configuration/config.go
- `Read first` --references--> `action()`  [INFERRED]
  frontend/e2e/support/REVIEW-GUIDE.md → frontend/e2e/support/case-steps.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Cases asserting no page-level failure on partial server failure** — qa_manual_unavailable_servers_c1_torrents_of_working_servers_visible_manual_case, qa_manual_unavailable_servers_c6_torrent_fetching_metadata_manual_case, qa_manual_unavailable_servers_c10_hanging_server_manual_case, qa_manual_unavailable_servers_c11_file_list_error_on_one_server_manual_case [EXTRACTED 1.00]
- **Server settings Apply lifecycle** — glossary_draft, glossary_apply, glossary_reported_value, glossary_unapplied_change, glossary_server_settings [EXTRACTED 1.00]
- **One-server-down manual cases** — qa_manual_unavailable_servers_c1_torrents_of_working_servers_visible_manual_case, qa_manual_unavailable_servers_c2_servers_filter_names_unavailable_server_manual_case, qa_manual_unavailable_servers_c3_servers_list_marks_unavailable_server_manual_case, qa_manual_unavailable_servers_c4_choosing_unavailable_server_manual_case, qa_manual_unavailable_servers_c5_categories_of_working_servers_manual_case, qa_manual_unavailable_servers_c7_leaving_unavailable_server_filter_manual_case, qa_manual_unavailable_servers_c8_torrent_details_while_server_down_manual_case, qa_manual_unavailable_servers_c9_upload_into_category_while_server_down_manual_case, qa_manual_unavailable_servers_c13_no_old_rows_after_choosing_down_server_manual_case [EXTRACTED 1.00]
- **Unavailable server handling across backend, client and e2e** — glossary_unavailable_server, docs_adr_0001_partial_graphql_errors_for_unavailable_servers_adr, docs_adr_0001_partial_graphql_errors_for_unavailable_servers_partial_result, frontend_agents_graphqlclient, frontend_e2e_support_review_guide_stub_panel [INFERRED 0.85]
- **UI signals naming an unavailable server** — qa_manual_unavailable_servers_c2_servers_filter_names_unavailable_server_manual_servers_filter_unavailable_warning, qa_manual_unavailable_servers_c3_servers_list_marks_unavailable_server_manual_servers_list_unavailable_marker, qa_manual_unavailable_servers_c4_choosing_unavailable_server_manual_torrent_list_unavailable_message [INFERRED 0.85]

## Communities (95 total, 20 thin omitted)

### Community 1 - "context.Context"
Cohesion: 0.06
Nodes (3): executionContext, PauseTorrentInfo, UnmarshalPauseTorrentInfo()

### Community 2 - "E2E Review Specs"
Cohesion: 0.10
Nodes (39): watchWorkingTorrents(), action(), capture(), run(), StuckStep, test, verify(), watchAppearance() (+31 more)

### Community 4 - "qBittorrent HTTP Client"
Cohesion: 0.08
Nodes (10): flattenRssItems(), Client, ClientRegistry, RssArticle, RssFeed, RssPrefs, RssRule, TorrentFile (+2 more)

### Community 7 - "types.ts"
Cohesion: 0.08
Nodes (39): emptyRule, RssRuleEditor(), handleTest(), RssRuleEditorProps, toInput(), useCategories(), useRemoveRssRule(), useRssMatchingArticles() (+31 more)

### Community 8 - "useRss.ts"
Cohesion: 0.13
Nodes (20): AddRssFeedModal(), AddRssFeedModalProps, ConfirmDialog(), ConfirmDialogProps, Modal(), ModalProps, FeedRow(), formatDate() (+12 more)

### Community 9 - "Rebase Workflow"
Cohesion: 0.05
Nodes (37): cancel-in-progress, group, REPO, jobs, rebase, name, on, push (+29 more)

### Community 11 - "gqlgen Config"
Cohesion: 0.06
Nodes (31): autobind, call_argument_directives_with_null, exec, filename, layout, package, Files, Trackers (+23 more)

### Community 12 - "Container Build Workflow"
Cohesion: 0.06
Nodes (30): concurrency, permissions, runs-on, steps, cancel-in-progress, group, jobs, build (+22 more)

### Community 13 - "Unavailable Servers QA Cases"
Cohesion: 0.12
Nodes (27): Manual case: Torrents of a working server show while another server never answers, Working torrents listed within 10 seconds despite hanging server, Scenario: server-hangs (localhost:18083 accepts connections but never answers), Manual case: A failing file list on one server does not empty the torrent list, Scenario: file-list-fails (server errors on torrent file lists), Manual case: The page follows a server going down and coming back while it is open, Live warning clear and torrent reappearance on server recovery, Scenario: server-recovers (server stopped then restarted while page open) (+19 more)

### Community 14 - "Server Fetch Helpers Tests"
Cohesion: 0.17
Nodes (19): ReportUnavailableServers(), failingServer(), fakeServer(), gqlContext(), hangingServer(), healthyServer(), TestCollectCategories_CountsServersWithNoCategories(), TestCollectCategories_SkipsUnavailableServer() (+11 more)

### Community 16 - "react"
Cohesion: 0.19
Nodes (14): @headlessui/react@^2.2.10, CreateCategoryModal(), CreateCategoryModalProps, FilterCombobox(), FilterOption, Sidebar(), clearFilters(), filterContent() (+6 more)

### Community 17 - "UploadTorrentModal.tsx"
Cohesion: 0.11
Nodes (14): vitest@^5.1.2, UploadTorrentModal(), handleSubmit(), UploadTorrentModalProps, getApiUrl(), graphqlClient, GraphQLError, GraphQLResponse (+6 more)

### Community 18 - "Biome Config"
Cohesion: 0.08
Nodes (23): source, assist, actions, files, ignoreUnknown, includes, formatter, enabled (+15 more)

### Community 19 - "TorrentTable.tsx"
Cohesion: 0.12
Nodes (20): ProgressBar(), ProgressBarProps, columnHelper, columns, defaultSorting, features, formatBytes(), formatDate() (+12 more)

### Community 20 - "Frontend Tooling Docs"
Cohesion: 0.08
Nodes (29): @tanstack/react-query@^5.108.4, @tanstack/react-router@^1.170.46, AppLayout(), InitialLoadStatus(), InitialLoadStatusProps, TorrentFilters, useIsMobile(), LayoutContext (+21 more)

### Community 21 - "Frontend Tooling Docs 2"
Cohesion: 0.09
Nodes (22): Adding A Route, Adding Links, Biome Linting And Formatting, Building For Production, Data Fetching, Demo files, Demo Files Convention, Getting Started (+14 more)

### Community 23 - "react"
Cohesion: 0.13
Nodes (18): DeleteConfirmModal(), handleClose(), handleConfirm(), DeleteConfirmModalProps, DeleteConfirmModal, Toolbar(), UploadTorrentModal, CreateCategoryArgs (+10 more)

### Community 24 - "Dependabot Config"
Cohesion: 0.09
Nodes (21): default-days, semver-major-days, semver-minor-days, semver-patch-days, applies-to, patterns, applies-to, patterns (+13 more)

### Community 25 - "models_gen.go"
Cohesion: 0.06
Nodes (18): File, Mutation, Query, QueryResolver, ResolverRoot, RssArticle, RssFeed, RssMatch (+10 more)

### Community 26 - "qbittorrent-panel — Frontend"
Cohesion: 0.14
Nodes (11): GraphQL schema, Key files, Dev workflow, GraphQL schema, Key files, qbittorrent-panel — Frontend, Rules, Stack (+3 more)

### Community 27 - "RSS Mutation Resolvers"
Cohesion: 0.20
Nodes (3): MutationResolver, mutationResolver, rssClient()

### Community 28 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+10 more)

### Community 30 - "config.go"
Cohesion: 0.08
Nodes (15): Globals, ListAbandonedTorrents, ListCmd, SyncCategoriesCmd, Config, Env, QbLogin, MustGetConfig() (+7 more)

### Community 31 - "dependencies"
Cohesion: 0.12
Nodes (17): dependencies, linkify-react@^4.4.0, linkifyjs@^4.4.0, lucide-react@^1.87.0, react@^19.3.1, react-dom@^19.3.1, tailwindcss@^4.3.5, @tanstack/react-devtools@^0.10.15 (+9 more)

### Community 32 - "DetailsPanel.tsx"
Cohesion: 0.15
Nodes (20): DetailsPanel(), handleTabKeyDown(), panelId(), renderTabBar(), renderTabContent(), tabClass(), tabId(), formatBytes() (+12 more)

### Community 33 - "Generated Go Imports"
Cohesion: 0.08
Nodes (8): main(), DirectiveRoot, NewExecutableSchema(), mountFrontend(), NewEchoHandler(), pathExist(), requestLogger(), NewGraphqlHandler()

### Community 35 - "E2E Docker Compose"
Cohesion: 0.13
Nodes (16): QBT_LEGAL_NOTICE, QBT_WEBUI_PORT, name, environment, image, ports, tmpfs, volumes (+8 more)

### Community 36 - "On a phone the details sheet stays open after a torrent is tapped"
Cohesion: 0.50
Nodes (3): On a phone the details sheet stays open after a torrent is tapped, Preconditions, Steps

### Community 38 - "Frontend Dependencies 2"
Cohesion: 0.12
Nodes (16): devDependencies, babel-plugin-react-compiler@^1.0.0, @biomejs/biome@2.6.10, jsdom@^31.0.1, @playwright/test@^1.66.0, @testing-library/dom@^10.4.2, @testing-library/react@^16.3.3, @types/react@^19.3.3 (+8 more)

### Community 39 - "On a phone Close details closes the sheet and the list can be used again"
Cohesion: 0.50
Nodes (3): On a phone Close details closes the sheet and the list can be used again, Preconditions, Steps

### Community 40 - "Repo Agent Rules"
Cohesion: 0.18
Nodes (12): GraphQL schema, make dev workflow (Vite :3000 + Go :8080), Partial result (data + errors with extensions.server), Sequential server fetch with 5s timeout each, Flag ADR conflicts, qbittorrent-panel Frontend rules, Frontend stack (React 19, Vite, TanStack Router/Query, Tailwind v4, Headless UI, Lucide), graphqlClient (custom fetch GraphQL client) (+4 more)

### Community 41 - "Frontend Dependencies 3"
Cohesion: 0.15
Nodes (10): @tailwindcss/vite@^4.3.5, @rolldown/plugin-babel@^0.3.2, @tanstack/devtools-vite@^0.8.7, vite@^8.4.1, @vitejs/plugin-react@^6.3.1, @rolldown/plugin-babel, @tailwindcss/vite, @tanstack/devtools-vite (+2 more)

### Community 42 - "On a phone a second torrent opens its details sheet after the first was closed"
Cohesion: 0.50
Nodes (3): On a phone a second torrent opens its details sheet after the first was closed, Preconditions, Steps

### Community 43 - "DeleteTorrentsArgs"
Cohesion: 0.43
Nodes (3): DeleteTorrentsArgs, DeleteTorrentsResults, UnmarshalDeleteTorrentsArgs()

### Community 44 - "PauseTorrentsArgs"
Cohesion: 0.60
Nodes (3): PauseTorrentsArgs, PauseTorrentsResults, UnmarshalPauseTorrentsArgs()

### Community 45 - "ResumeTorrentsArgs"
Cohesion: 0.26
Nodes (5): ResumeTorrentInfo, ResumeTorrentsArgs, ResumeTorrentsResults, UnmarshalResumeTorrentInfo(), UnmarshalResumeTorrentsArgs()

### Community 46 - "E2E Stub Server"
Cohesion: 0.21
Nodes (10): CONTROL_PORT, forward(), hanging, listen(), MODES, setMode(), stopListening(), stub (+2 more)

### Community 47 - "ADR And Domain Docs"
Cohesion: 0.18
Nodes (9): Agent skills, Domain docs, graphify, Issue tracker, Triage labels, Before exploring, read these, Domain Docs, File structure (+1 more)

### Community 48 - "On a phone choosing a category closes the filters drawer and filters the list"
Cohesion: 0.50
Nodes (3): On a phone choosing a category closes the filters drawer and filters the list, Preconditions, Steps

### Community 49 - "E2E Review Guide"
Cohesion: 0.20
Nodes (9): Absence checks, Building preconditions, E2E review guide, Other parts of the page, Precondition helpers (removeAllTorrents, addStoppedTorrent, addStoppedMagnet, createCategory, uniqueName), Run one spec, The page, The stack (+1 more)

### Community 50 - "Issue Tracker Docs"
Cohesion: 0.22
Nodes (7): Conventions, Issue tracker: Local Markdown, Issue tracker: Local Markdown (.scratch/), Wayfinding operations, When a skill says "fetch the relevant ticket", When a skill says "publish to the issue tracker", Triage Labels

### Community 51 - "Package Scripts"
Cohesion: 0.22
Nodes (9): scripts, build, check, dev, e2e, format, lint, serve (+1 more)

### Community 53 - "pnpm Workspace"
Cohesion: 0.25
Nodes (7): minimumReleaseAge, onlyBuiltDependencies, overrides, seroval@>=0.2.0 <=1.4.0, seroval@<=1.4.0, seroval@<1.4.1, yaml@>=2.0.0 <2.8.3

### Community 54 - "PWA Manifest"
Cohesion: 0.25
Nodes (7): background_color, display, icons, name, short_name, start_url, theme_color

### Community 55 - "Repo Agent Rules 2"
Cohesion: 0.29
Nodes (3): Dev workflow, qbittorrent-panel, Rules

### Community 56 - "Glossary And E2E Rules"
Cohesion: 0.29
Nodes (5): E2E stack (two qBittorrent 5.3.1 + panel :18080, unavailable :18089), Language, qbittorrent-panel, Server, Unavailable server

### Community 57 - "E2E Stack Script"
Cohesion: 0.48
Nodes (6): API_KEYS, down(), PORTS, stack.sh script, up(), wait_for()

### Community 58 - "models_gen.go"
Cohesion: 0.26
Nodes (4): Category, SyncAPIResults, TorrentSyncAPIArgs, UnmarshalTorrentSyncApiArgs()

### Community 60 - "E2E Panel Config"
Cohesion: 0.33
Nodes (5): endpoints, apiKey, path, env, port

### Community 61 - "Stub Panel Config"
Cohesion: 0.33
Nodes (5): endpoints, apiKey, path, env, port

### Community 62 - "Server Settings Terms"
Cohesion: 0.53
Nodes (6): Apply, Draft, Reported value, Server settings, Server-specific setting, Unapplied change

### Community 63 - "TanStack Logo Assets"
Cohesion: 0.40
Nodes (5): Striped Beach Chair, TanStack Circle Logo (Tropical Island Mark), Palm Tree, Sunset Gradient Background with Ocean Waves, TanStack Brand

### Community 65 - "TanStack Logo Assets 2"
Cohesion: 0.67
Nodes (4): TanStack Circular Emblem (palm tree / waves), TANSTACK Lettering, TanStack (brand), TanStack Wordmark Logo (White)

### Community 66 - "React Logo SVG"
Cohesion: 0.83
Nodes (4): Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island), logo.svg (React atom logo with center emblem), React Atom Orbits Shape, React Brand Color #61DAFB

### Community 67 - "Case C10 Hanging Server"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, Torrents of a working server show while another server never answers

### Community 68 - "Case C11 File List Error"
Cohesion: 0.50
Nodes (3): A failing file list on one server does not empty the torrent list, Preconditions, Steps

### Community 69 - "Case C12 Server Recovery"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, The page follows a server going down and coming back while it is open

### Community 70 - "Case C13 No Old Rows"
Cohesion: 0.50
Nodes (3): Choosing the unavailable server never shows the working servers' torrents, Preconditions, Steps

### Community 71 - "Case C1 Working Servers"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, Torrents of both working servers stay visible while a third server is unavailable

### Community 72 - "Case C2 Servers Filter"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, The Servers filter names the unavailable server and no working server

### Community 73 - "Case C3 Servers List"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, The Servers list keeps the unavailable server with a warning instead of a count

### Community 74 - "Case C4 Choose Down Server"
Cohesion: 0.50
Nodes (3): Choosing the unavailable server shows a message in the list that it is unavailable, Preconditions, Steps

### Community 75 - "Case C5 Categories"
Cohesion: 0.50
Nodes (3): Categories of the working servers stay available while a third server is unavailable, Preconditions, Steps

### Community 76 - "Case C6 Metadata Pending"
Cohesion: 0.50
Nodes (3): A torrent still fetching its metadata does not empty the torrent list, Preconditions, Steps

### Community 77 - "Case C7 Leave Filter"
Cohesion: 0.50
Nodes (3): Going back to all servers after choosing the unavailable one shows the torrents again, Preconditions, Steps

### Community 78 - "Case C8 Tracker Details"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, The trackers of a torrent on a working server show while another server is unavailable

### Community 79 - "Case C9 Upload"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, Uploading a torrent into a category works while another server is unavailable

### Community 82 - "Initial Load Shell"
Cohesion: 0.67
Nodes (3): index.html app shell, Inline initial-load spinner (progress.loading-spinner), Initial load

### Community 83 - "PWA Icon 192"
Cohesion: 0.67
Nodes (3): PWA / App Icon (192px), React (library brand), React Logo (logo192.png)

### Community 84 - "PWA Icon 512"
Cohesion: 0.67
Nodes (3): PWA / Web App Manifest Icon, React (framework), React Logo (512px)

### Community 89 - "Deleting a torrent through the delete dialog removes it from the list"
Cohesion: 0.50
Nodes (3): Deleting a torrent through the delete dialog removes it from the list, Preconditions, Steps

### Community 90 - "Adding a category through the add category dialog creates it on the chosen server"
Cohesion: 0.50
Nodes (3): Adding a category through the add category dialog creates it on the chosen server, Preconditions, Steps

### Community 91 - "CollectCategories"
Cohesion: 0.28
Nodes (8): ServerFailure, ServerResult, GetAllCategories(), CollectCategories(), FetchFromEachServer(), fetchWithTimeout(), TorrentUpload(), Category

### Community 95 - "ComplexityRoot"
Cohesion: 0.25
Nodes (4): ComplexityRoot, RssRuleInput, UnmarshalCreateCategoryArgs(), UnmarshalRssRuleInput()

### Community 99 - "package.json"
Cohesion: 0.18
Nodes (10): @types/node@^26.6.11, @types/react-dom@^19.3.0, engines, node, name, packageManager, private, type (+2 more)

## Ambiguous Edges - Review These
- `TanStack (brand)` → `TanStack Circular Emblem (palm tree / waves)`  [AMBIGUOUS]
  frontend/public/tanstack-word-logo-white.svg · relation: conceptually_related_to
- `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` → `React Atom Orbits Shape`  [AMBIGUOUS]
  frontend/src/logo.svg · relation: conceptually_related_to

## Knowledge Gaps
- **29 isolated node(s):** `API_KEYS`, `PORTS`, `github.com/kingsukhoi/qbitorrent-panel`, `Working torrents listed within 10 seconds despite hanging server`, `Live warning clear and torrent reappearance on server recovery` (+24 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 427 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `executionContext` connect `context.Context` to `.marshalNString2string`, `Generated Go Imports`, `.marshalNInt2int`, `github.com/99designs/gqlgen/graphql.CollectedField`, `.___Directive`, `DeleteTorrentInfo`, `github.com/99designs/gqlgen/graphql.Marshaler`, `DeleteTorrentsArgs`, `ResumeTorrentsArgs`, `._File`, `Executable Schema`, `._RssFeed`, `models_gen.go`, `models_gen.go`, `.___EnumValue`, `._RssArticle`, `._CreateCategoryResult`, `ComplexityRoot`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **What connects `API_KEYS`, `PORTS`, `github.com/kingsukhoi/qbitorrent-panel` to the rest of the system?**
  _29 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `.marshalNString2string` be split into smaller, more focused modules?**
  _Cohesion score 0.12857142857142856 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `E2E Review Specs` to `package.json`, `Frontend Dependencies 2`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Should `context.Context` be split into smaller, more focused modules?**
  _Cohesion score 0.05983827493261455 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `TanStack (brand)` and `TanStack Circular Emblem (palm tree / waves)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` and `React Atom Orbits Shape`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._