# Graph Report - qbittorrent-panel  (2026-12-10)

## Corpus Check
- 97 files · ~55,173 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 5, .graphqls 4, .http 2)

## Summary
- 1331 nodes · 4231 edges · 83 communities (47 shown, 36 thin omitted)
- Extraction: 82% EXTRACTED · 18% INFERRED · 0% AMBIGUOUS · INFERRED: 776 edges (avg confidence: 0.85)
- Token cost: 362,898 input · 289,117 output

## Graph Freshness
- Built from commit: `12aacb2a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- dependencies
- qBittorrent HTTP Client
- Rebase Workflow
- gqlgen Codegen Config
- Container Build Workflow
- types.ts
- types.ts
- devDependencies
- RSS Panel & Feeds
- Biome Lint Config
- Sidebar Filters & Category Modal
- Torrent Mutations & Toolbar
- QueryResolver
- Dependabot Config
- Mutation Resolvers
- TypeScript Config
- TorrentTable.tsx
- Frontend Agent Rules
- routes.tsx
- TorrentsPage.tsx
- DeleteTorrentsArgs
- TorrentInfo
- client.go
- echo_test.go
- exec.go
- serverFetch_test.go
- Torrent
- Vite Build Tooling
- echo.go
- ._ResumeTorrentsResults_Success
- Graphify Project Rules
- Upload Torrent Modal
- context.Context
- GQL Executable Schema
- Frontend npm Scripts
- pnpm Workspace Config
- PWA Manifest
- TanStack Logo Assets
- Original Agent Guide
- PauseTorrentsArgs
- ComplexityRoot
- SPA HTML Entry
- Biome Ignore Feedback
- React Logo SVG
- App Icon 192
- App Icon 512
- Frontend Stack & Modal Rule
- Frontend README (TanStack Starter)
- GraphQL Schema Reference
- Go Module
- models_gen.go
- package.json
- SyncAPIResults
- Domain Docs
- Issue tracker: Local Markdown
- qbittorrent-panel
- qbittorrent-panel
- triage-labels.md
- ResumeTorrentsArgs
- JSONTime
- HealthCheck
- Report unavailable servers with partial GraphQL errors

## God Nodes (most connected - your core abstractions)
1. `executionContext` - 436 edges
2. `Client` - 44 edges
3. `RssPanel()` - 19 edges
4. `react` - 18 edges
5. `compilerOptions` - 17 edges
6. `MutationResolver` - 14 edges
7. `DetailsPanel()` - 14 edges
8. `RssRuleEditor()` - 14 edges
9. `mutationResolver` - 13 edges
10. `QueryResolver` - 11 edges

## Surprising Connections (you probably didn't know these)
- `main()` --calls--> `NewEchoHandler()`  [EXTRACTED]
  cmd/graphqlServer/main.go → pkg/routers/echo.go
- `newFrontendServer()` --calls--> `mountFrontend()`  [INFERRED]
  pkg/routers/echo_test.go → pkg/routers/echo.go
- `main()` --calls--> `MustGetConfig()`  [EXTRACTED]
  cmd/graphqlServer/main.go → pkg/configuration/config.go
- `main()` --calls--> `NewGraphqlHandler()`  [EXTRACTED]
  cmd/graphqlServer/main.go → pkg/routers/graphql.go
- `Frontend Agents Guide (Original Uncompressed)` --semantically_similar_to--> `App Description: Multi-Server qBittorrent Panel`  [INFERRED] [semantically similar]
  frontend/AGENTS.original.md → frontend/AGENTS.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Scoped Graph Lookup Commands** — claude_graphify_query, claude_graphify_path, claude_graphify_explain, claude_graphify_section [EXTRACTED 1.00]
- **Frontend Contributor Rules** — frontend_agents_no_go_code_rule, frontend_agents_pnpm_build_rule, frontend_agents_pnpm_format_rule, frontend_agents_graphql_client_rule, frontend_agents_headless_ui_dialog_rule [EXTRACTED 1.00]
- **API URL Resolution Across Dev and Production** — frontend_agents_getapiurl, frontend_agents_dev_workflow, frontend_agents_same_origin_production, frontend_agents_graphql_client_rule [INFERRED 0.85]

## Communities (83 total, 36 thin omitted)

### Community 0 - "dependencies"
Cohesion: 0.12
Nodes (17): dependencies, linkify-react@^4.4.0, linkifyjs@^4.4.0, react@^19.3.1, react-dom@^19.3.1, tailwindcss@^4.3.5, @tanstack/react-devtools@^0.10.15, @tanstack/react-router@^1.170.46 (+9 more)

### Community 3 - "qBittorrent HTTP Client"
Cohesion: 0.07
Nodes (12): flattenRssItems(), Client, ClientRegistry, Common, RssArticle, RssFeed, RssPrefs, RssRule (+4 more)

### Community 5 - "Rebase Workflow"
Cohesion: 0.05
Nodes (37): cancel-in-progress, group, REPO, jobs, rebase, name, on, push (+29 more)

### Community 6 - "gqlgen Codegen Config"
Cohesion: 0.06
Nodes (31): autobind, call_argument_directives_with_null, exec, filename, layout, package, Files, Trackers (+23 more)

### Community 7 - "Container Build Workflow"
Cohesion: 0.06
Nodes (30): concurrency, permissions, runs-on, steps, cancel-in-progress, group, jobs, build (+22 more)

### Community 8 - "types.ts"
Cohesion: 0.12
Nodes (23): emptyRule, RssRuleEditor(), handleTest(), RssRuleEditorProps, toInput(), useRemoveRssRule(), useRssMatchingArticles(), useSetRssRule() (+15 more)

### Community 9 - "types.ts"
Cohesion: 0.14
Nodes (18): formatBytes(), Tab, TABS, InitialLoadStatus(), InitialLoadStatusProps, useIsMobile(), useTorrentTrackers(), LayoutContextValue (+10 more)

### Community 11 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, babel-plugin-react-compiler@^1.0.0, @biomejs/biome@2.6.10, jsdom@^31.0.1, @testing-library/dom@^10.4.2, @types/node@^26.6.11, @types/react-dom@^19.3.0, typescript@^7.0.2 (+7 more)

### Community 12 - "RSS Panel & Feeds"
Cohesion: 0.11
Nodes (29): AddRssFeedModal(), AddRssFeedModalProps, ConfirmDialog(), ConfirmDialogProps, FeedRow(), formatDate(), RssPanel(), Tab (+21 more)

### Community 13 - "Biome Lint Config"
Cohesion: 0.08
Nodes (23): source, assist, actions, files, ignoreUnknown, includes, formatter, enabled (+15 more)

### Community 14 - "Sidebar Filters & Category Modal"
Cohesion: 0.20
Nodes (15): @headlessui/react@^2.2.10, lucide-react@^1.87.0, CreateCategoryModal(), CreateCategoryModalProps, FilterCombobox(), FilterOption, Sidebar(), clearFilters() (+7 more)

### Community 15 - "Torrent Mutations & Toolbar"
Cohesion: 0.13
Nodes (18): DeleteConfirmModal(), handleClose(), handleConfirm(), DeleteConfirmModalProps, DeleteConfirmModal, Toolbar(), UploadTorrentModal, CreateCategoryArgs (+10 more)

### Community 16 - "QueryResolver"
Cohesion: 0.14
Nodes (7): Category, QueryResolver, RssMatch, RssRule, RssSettings, queryResolver, rssClients()

### Community 17 - "Dependabot Config"
Cohesion: 0.09
Nodes (21): default-days, semver-major-days, semver-minor-days, semver-patch-days, applies-to, patterns, applies-to, patterns (+13 more)

### Community 21 - "Mutation Resolvers"
Cohesion: 0.17
Nodes (4): MutationResolver, RssRuleInput, mutationResolver, rssClient()

### Community 22 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+10 more)

### Community 23 - "TorrentTable.tsx"
Cohesion: 0.17
Nodes (15): renderTabContent(), ProgressBar(), ProgressBarProps, columnHelper, columns, defaultSorting, features, formatBytes() (+7 more)

### Community 25 - "Frontend Agent Rules"
Cohesion: 0.14
Nodes (11): App Description: Multi-Server qBittorrent Panel, Dev workflow, getApiUrl() (VITE_API_BASE_URL || window.location.origin), GraphQL schema, Key files, Frontend Agents Guide (Original Uncompressed), Polling Intervals (useTorrents 2s, useCategories 5s), qbittorrent-panel — Frontend (+3 more)

### Community 26 - "routes.tsx"
Cohesion: 0.10
Nodes (19): @tanstack/react-query@^5.108.4, AppLayout(), TorrentFilters, LayoutContext, queryClient, rootElement, indexRoute, layoutRoute (+11 more)

### Community 29 - "TorrentsPage.tsx"
Cohesion: 0.31
Nodes (6): DetailsPanel(), handleTabKeyDown(), panelId(), renderTabBar(), tabClass(), tabId()

### Community 30 - "DeleteTorrentsArgs"
Cohesion: 0.24
Nodes (5): DeleteTorrentInfo, DeleteTorrentsArgs, DeleteTorrentsResults, UnmarshalDeleteTorrentInfo(), UnmarshalDeleteTorrentsArgs()

### Community 31 - "TorrentInfo"
Cohesion: 0.15
Nodes (7): Globals, ListAbandonedTorrents, ListCmd, SyncCategoriesCmd, printJson(), printTable(), PrintTorrentInfo()

### Community 33 - "echo_test.go"
Cohesion: 0.27
Nodes (5): newFrontendServer(), serve(), TestMountFrontend_ClientRouteFallsBackToIndex(), TestMountFrontend_ExistingAssetServedWithItsType(), TestMountFrontend_MissingAssetIs404()

### Community 35 - "serverFetch_test.go"
Cohesion: 0.18
Nodes (22): ServerFailure, ServerResult, GetAllCategories(), CollectCategories(), FetchFromEachServer(), fetchWithTimeout(), ReportUnavailableServers(), failingServer() (+14 more)

### Community 36 - "Torrent"
Cohesion: 0.15
Nodes (7): File, ResolverRoot, Torrent, TorrentResolver, Tracker, Resolver, torrentResolver

### Community 37 - "Vite Build Tooling"
Cohesion: 0.15
Nodes (10): @tailwindcss/vite@^4.3.5, @rolldown/plugin-babel@^0.3.2, @tanstack/devtools-vite@^0.8.7, vite@^8.4.1, @vitejs/plugin-react@^6.3.1, @rolldown/plugin-babel, @tailwindcss/vite, @tanstack/devtools-vite (+2 more)

### Community 38 - "echo.go"
Cohesion: 0.11
Nodes (12): main(), Config, Env, QbLogin, MustGetConfig(), NewExecutableSchema(), Login(), mountFrontend() (+4 more)

### Community 40 - "Graphify Project Rules"
Cohesion: 0.21
Nodes (9): graphify-out/graph.json, GRAPH_REPORT.md, graphify, graphify explain, graphify path, graphify query, graphify section, graphify update (+1 more)

### Community 41 - "Upload Torrent Modal"
Cohesion: 0.08
Nodes (21): vitest@^5.1.2, UploadTorrentModal(), handleSubmit(), UploadTorrentModalProps, useCategories(), TorrentsVariables, unavailableServers(), getApiUrl() (+13 more)

### Community 46 - "Frontend npm Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, check, dev, format, lint, serve, test

### Community 47 - "pnpm Workspace Config"
Cohesion: 0.25
Nodes (7): minimumReleaseAge, onlyBuiltDependencies, overrides, seroval@>=0.2.0 <=1.4.0, seroval@<=1.4.0, seroval@<1.4.1, yaml@>=2.0.0 <2.8.3

### Community 48 - "PWA Manifest"
Cohesion: 0.25
Nodes (7): background_color, display, icons, name, short_name, start_url, theme_color

### Community 49 - "TanStack Logo Assets"
Cohesion: 0.29
Nodes (8): Striped Beach Chair, TanStack Circle Logo (Tropical Island Mark), Palm Tree, Sunset Gradient Background with Ocean Waves, TanStack Brand, TanStack Circular Emblem (palm tree / waves), TANSTACK Lettering, TanStack Wordmark Logo (White)

### Community 52 - "Original Agent Guide"
Cohesion: 0.29
Nodes (6): Dev workflow, GraphQL schema, Key files, qbittorrent-panel — Frontend, Rules, Stack

### Community 53 - "PauseTorrentsArgs"
Cohesion: 0.24
Nodes (5): PauseTorrentInfo, PauseTorrentsArgs, PauseTorrentsResults, UnmarshalPauseTorrentInfo(), UnmarshalPauseTorrentsArgs()

### Community 55 - "ComplexityRoot"
Cohesion: 0.22
Nodes (5): ComplexityRoot, TorrentSyncAPIArgs, UnmarshalCreateCategoryArgs(), UnmarshalRssRuleInput(), UnmarshalTorrentSyncApiArgs()

### Community 56 - "SPA HTML Entry"
Cohesion: 0.50
Nodes (4): index.html (SPA entry document), #app mount root, main.tsx module script entry, PWA manifest.json link

### Community 58 - "React Logo SVG"
Cohesion: 0.83
Nodes (4): Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island), logo.svg (React atom logo with center emblem), React Atom Orbits Shape, React Brand Color #61DAFB

### Community 59 - "App Icon 192"
Cohesion: 0.67
Nodes (3): PWA / App Icon (192px), React (library brand), React Logo (logo192.png)

### Community 60 - "App Icon 512"
Cohesion: 0.67
Nodes (3): PWA / Web App Manifest Icon, React (framework), React Logo (512px)

### Community 62 - "Frontend README (TanStack Starter)"
Cohesion: 0.25
Nodes (8): Frontend README (TanStack Starter), Biome Linting And Formatting, Demo Files Convention, Tailwind CSS Styling, TanStack React Query, TanStack Router, TanStack Store (State Management), Vitest Testing

### Community 68 - "models_gen.go"
Cohesion: 0.31
Nodes (6): CreateCategoryArgs, CreateCategoryResult, Mutation, Query, RssArticle, RssFeed

### Community 69 - "package.json"
Cohesion: 0.18
Nodes (10): @testing-library/react@^16.3.3, @types/react@^19.3.3, engines, node, name, packageManager, private, type (+2 more)

### Community 73 - "Domain Docs"
Cohesion: 0.33
Nodes (5): Before exploring, read these, Domain Docs, File structure, Flag ADR conflicts, Use the glossary's vocabulary

### Community 74 - "Issue tracker: Local Markdown"
Cohesion: 0.33
Nodes (5): Conventions, Issue tracker: Local Markdown, Wayfinding operations, When a skill says "fetch the relevant ticket", When a skill says "publish to the issue tracker"

### Community 75 - "qbittorrent-panel"
Cohesion: 0.40
Nodes (4): Dev workflow, GraphQL schema, qbittorrent-panel, Rules

### Community 78 - "ResumeTorrentsArgs"
Cohesion: 0.43
Nodes (3): ResumeTorrentsArgs, ResumeTorrentsResults, UnmarshalResumeTorrentsArgs()

## Ambiguous Edges - Review These
- `TanStack Brand` → `TanStack Circular Emblem (palm tree / waves)`  [AMBIGUOUS]
  frontend/public/tanstack-word-logo-white.svg · relation: conceptually_related_to
- `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` → `React Atom Orbits Shape`  [AMBIGUOUS]
  frontend/src/logo.svg · relation: conceptually_related_to

## Knowledge Gaps
- **22 isolated node(s):** `github.com/kingsukhoi/qbitorrent-panel`, `graphify explain`, `graphify path`, `graphify section`, `Striped Beach Chair` (+17 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 305 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **36 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `executionContext` connect `context.Context` to `github.com/99designs/gqlgen/graphql.CollectedField`, `.childFields_Tracker`, `.___Field`, `context.Context`, `._RssFeed`, `GQL Introspection Field`, `Torrent`, `.___Type`, `.___EnumValue`, `.___Schema`, `DeleteTorrentsArgs`, `exec.go`, `Torrent`, `._ResumeTorrentsResults_Success`, `GQL Executable Schema`, `.childFields___InputValue`, `._RssArticle`, `GQL Introspection Directive`, `._CreateCategoryResult_Success`, `PauseTorrentsArgs`, `.marshalNInt2int`, `ComplexityRoot`, `._RssSettings`, `github.com/vektah/gqlparser/v2/ast.SelectionSet`, `SyncAPIResults`, `ResumeTorrentsArgs`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **What connects `github.com/kingsukhoi/qbitorrent-panel`, `graphify explain`, `graphify path` to the rest of the system?**
  _22 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Why does `Client` connect `qBittorrent HTTP Client` to `client.go`, `serverFetch_test.go`, `echo.go`, `QueryResolver`, `Mutation Resolvers`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Should `github.com/99designs/gqlgen/graphql.CollectedField` be split into smaller, more focused modules?**
  _Cohesion score 0.06713688610240334 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `TanStack Brand` and `TanStack Circular Emblem (palm tree / waves)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` and `React Atom Orbits Shape`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._