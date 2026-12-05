# Graph Report - qbittorrent-panel  (2026-12-04)

## Corpus Check
- 78 files · ~50,168 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 4, .graphqls 4, .http 2)

## Summary
- 1220 nodes · 3958 edges · 74 communities (41 shown, 33 thin omitted)
- Extraction: 81% EXTRACTED · 19% INFERRED · 0% AMBIGUOUS · INFERRED: 762 edges (avg confidence: 0.85)
- Token cost: 362,898 input · 289,117 output

## Graph Freshness
- Built from commit: `6967e1c1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- echo.go
- executionContext
- qBittorrent HTTP Client
- Rebase Workflow
- gqlgen Codegen Config
- Container Build Workflow
- RSS Rule Editor & Queries
- useRss.ts
- Frontend Dev Dependencies
- RSS Panel & Feeds
- Biome Lint Config
- Sidebar Filters & Category Modal
- Torrent Mutations & Toolbar
- QueryResolver
- Dependabot Config
- Mutation Resolvers
- TypeScript Config
- listTorrents.resolvers.go
- Frontend Agent Rules
- Frontend Runtime Dependencies
- Torrent Table
- Delete Torrents Input
- MustGetConfig
- Pause Torrents Input
- React Entry & Router
- Vite Build Tooling
- Details Panel
- Resume Torrents Input
- Graphify Project Rules
- Upload Torrent Modal
- .unmarshalNString2string
- GQL Executable Schema
- exec.go
- Frontend npm Scripts
- pnpm Workspace Config
- PWA Manifest
- TanStack Logo Assets
- .marshalNBoolean2bool
- Original Agent Guide
- Frontend README
- Pause Torrents Results
- SPA HTML Entry
- Biome Ignore Feedback
- React Logo SVG
- App Icon 192
- App Icon 512
- Frontend Stack & Modal Rule
- useRss.ts
- GraphQL Schema Reference
- Go Module
- torrentInfo.go
- CreateCategoryArgs
- ._CreateCategoryResult_Success
- ._DeleteTorrentsResults_Success
- HealthCheck

## God Nodes (most connected - your core abstractions)
1. `executionContext` - 436 edges
2. `Client` - 36 edges
3. `RssPanel()` - 18 edges
4. `compilerOptions` - 17 edges
5. `react` - 15 edges
6. `DetailsPanel()` - 14 edges
7. `MutationResolver` - 14 edges
8. `mutationResolver` - 13 edges
9. `RssRuleEditor()` - 13 edges
10. `QueryResolver` - 11 edges

## Surprising Connections (you probably didn't know these)
- `main()` --calls--> `MustGetConfig()`  [EXTRACTED]
  cmd/graphqlServer/main.go → pkg/configuration/config.go
- `main()` --calls--> `NewEchoHandler()`  [EXTRACTED]
  cmd/graphqlServer/main.go → pkg/routers/echo.go
- `main()` --calls--> `NewGraphqlHandler()`  [EXTRACTED]
  cmd/graphqlServer/main.go → pkg/routers/graphql.go
- `Frontend Agents Guide (Original Uncompressed)` --semantically_similar_to--> `App Description: Multi-Server qBittorrent Panel`  [INFERRED] [semantically similar]
  frontend/AGENTS.original.md → frontend/AGENTS.md
- `Do Not Touch Go Code Rule` --semantically_similar_to--> `No Go Code Rule (Frontend Only)`  [INFERRED] [semantically similar]
  frontend/AGENTS.original.md → frontend/AGENTS.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Scoped Graph Lookup Commands** — claude_graphify_query, claude_graphify_path, claude_graphify_explain, claude_graphify_section [EXTRACTED 1.00]
- **Frontend Contributor Rules** — frontend_agents_no_go_code_rule, frontend_agents_pnpm_build_rule, frontend_agents_pnpm_format_rule, frontend_agents_graphql_client_rule, frontend_agents_headless_ui_dialog_rule [EXTRACTED 1.00]
- **API URL Resolution Across Dev and Production** — frontend_agents_getapiurl, frontend_agents_dev_workflow, frontend_agents_same_origin_production, frontend_agents_graphql_client_rule [INFERRED 0.85]

## Communities (74 total, 33 thin omitted)

### Community 0 - "echo.go"
Cohesion: 0.16
Nodes (4): main(), NewEchoHandler(), pathExist(), NewGraphqlHandler()

### Community 3 - "qBittorrent HTTP Client"
Cohesion: 0.07
Nodes (13): flattenRssItems(), Client, ClientRegistry, Common, JSONTime, RssArticle, RssFeed, RssPrefs (+5 more)

### Community 5 - "Rebase Workflow"
Cohesion: 0.05
Nodes (37): cancel-in-progress, group, REPO, jobs, rebase, name, on, push (+29 more)

### Community 6 - "gqlgen Codegen Config"
Cohesion: 0.06
Nodes (31): autobind, call_argument_directives_with_null, exec, filename, layout, package, Files, Trackers (+23 more)

### Community 7 - "Container Build Workflow"
Cohesion: 0.06
Nodes (30): concurrency, permissions, runs-on, steps, cancel-in-progress, group, jobs, build (+22 more)

### Community 8 - "RSS Rule Editor & Queries"
Cohesion: 0.19
Nodes (11): emptyRule, RssRuleEditor(), RssRuleEditorProps, toInput(), useCategories(), useRemoveRssRule(), useRssMatchingArticles(), useSetRssRule() (+3 more)

### Community 9 - "useRss.ts"
Cohesion: 0.14
Nodes (17): @tanstack/react-query@^5.108.4, Tab, TABS, TorrentsVariables, useTorrentTrackers(), graphqlClient, GET_CATEGORIES, GET_TORRENT_TRACKERS (+9 more)

### Community 11 - "Frontend Dev Dependencies"
Cohesion: 0.10
Nodes (27): devDependencies, babel-plugin-react-compiler@^1.0.0, @biomejs/biome@2.6.9, jsdom@^31.0.1, @testing-library/dom@^10.4.2, @testing-library/react@^16.3.3, @types/node@^26.6.11, @types/react@^19.3.3 (+19 more)

### Community 12 - "RSS Panel & Feeds"
Cohesion: 0.13
Nodes (19): AddRssFeedModal(), AddRssFeedModalProps, ConfirmDialog(), ConfirmDialogProps, FeedRow(), formatDate(), RssPanel(), Tab (+11 more)

### Community 13 - "Biome Lint Config"
Cohesion: 0.08
Nodes (23): source, assist, actions, files, ignoreUnknown, includes, formatter, enabled (+15 more)

### Community 14 - "Sidebar Filters & Category Modal"
Cohesion: 0.22
Nodes (15): CreateCategoryModal(), CreateCategoryModalProps, FilterCombobox(), FilterOption, FilterItem(), Sidebar(), clearFilters(), filterContent() (+7 more)

### Community 15 - "Torrent Mutations & Toolbar"
Cohesion: 0.13
Nodes (18): DeleteConfirmModal(), handleClose(), handleConfirm(), DeleteConfirmModalProps, DeleteConfirmModal, Toolbar(), UploadTorrentModal, CreateCategoryArgs (+10 more)

### Community 16 - "QueryResolver"
Cohesion: 0.08
Nodes (19): Category, File, Mutation, Query, QueryResolver, RssArticle, RssFeed, RssMatch (+11 more)

### Community 17 - "Dependabot Config"
Cohesion: 0.09
Nodes (21): default-days, semver-major-days, semver-minor-days, semver-patch-days, applies-to, patterns, applies-to, patterns (+13 more)

### Community 21 - "Mutation Resolvers"
Cohesion: 0.17
Nodes (4): MutationResolver, RssRuleInput, mutationResolver, rssClient()

### Community 22 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+10 more)

### Community 25 - "Frontend Agent Rules"
Cohesion: 0.14
Nodes (11): App Description: Multi-Server qBittorrent Panel, Dev workflow, getApiUrl() (VITE_API_BASE_URL || window.location.origin), GraphQL schema, Key files, Frontend Agents Guide (Original Uncompressed), Polling Intervals (useTorrents 2s, useCategories 5s), qbittorrent-panel — Frontend (+3 more)

### Community 26 - "Frontend Runtime Dependencies"
Cohesion: 0.12
Nodes (16): dependencies, @headlessui/react@^2.2.10, linkify-react@^4.4.0, linkifyjs@^4.4.0, lucide-react@^1.82.0, react@^19.3.1, tailwindcss@^4.3.5, @tanstack/react-devtools@^0.10.15 (+8 more)

### Community 28 - "Torrent Table"
Cohesion: 0.22
Nodes (12): ProgressBar(), ProgressBarProps, columnHelper, columns, defaultSorting, features, formatBytes(), formatDate() (+4 more)

### Community 30 - "Delete Torrents Input"
Cohesion: 0.24
Nodes (4): DeleteTorrentInfo, DeleteTorrentsArgs, UnmarshalDeleteTorrentInfo(), UnmarshalDeleteTorrentsArgs()

### Community 32 - "MustGetConfig"
Cohesion: 0.11
Nodes (13): Globals, ListAbandonedTorrents, ListCmd, SyncCategoriesCmd, Config, Env, QbLogin, MustGetConfig() (+5 more)

### Community 33 - "Pause Torrents Input"
Cohesion: 0.24
Nodes (4): PauseTorrentInfo, PauseTorrentsArgs, UnmarshalPauseTorrentInfo(), UnmarshalPauseTorrentsArgs()

### Community 36 - "React Entry & Router"
Cohesion: 0.15
Nodes (11): react-dom@^19.3.1, @tanstack/react-router@^1.170.46, indexRoute, rootElement, rootRoute, router, routeTree, @tanstack/react-router (+3 more)

### Community 37 - "Vite Build Tooling"
Cohesion: 0.15
Nodes (10): @tailwindcss/vite@^4.3.5, @rolldown/plugin-babel@^0.3.2, @tanstack/devtools-vite@^0.8.7, vite@^8.4.0, @vitejs/plugin-react@^6.3.0, @rolldown/plugin-babel, @tailwindcss/vite, @tanstack/devtools-vite (+2 more)

### Community 38 - "Details Panel"
Cohesion: 0.27
Nodes (8): DetailsPanel(), handleTabKeyDown(), panelId(), renderTabBar(), renderTabContent(), tabClass(), tabId(), formatBytes()

### Community 39 - "Resume Torrents Input"
Cohesion: 0.24
Nodes (4): ResumeTorrentInfo, ResumeTorrentsArgs, UnmarshalResumeTorrentInfo(), UnmarshalResumeTorrentsArgs()

### Community 40 - "Graphify Project Rules"
Cohesion: 0.21
Nodes (9): graphify-out/graph.json, GRAPH_REPORT.md, graphify, graphify explain, graphify path, graphify query, graphify section, graphify update (+1 more)

### Community 41 - "Upload Torrent Modal"
Cohesion: 0.18
Nodes (6): UploadTorrentModal(), handleSubmit(), UploadTorrentModalProps, getApiUrl(), GraphQLError, request()

### Community 45 - "exec.go"
Cohesion: 0.11
Nodes (3): DirectiveRoot, ResolverRoot, TorrentResolver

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

### Community 53 - "Frontend README"
Cohesion: 0.19
Nodes (11): Frontend README (TanStack Starter), Biome Linting And Formatting, Demo Files Convention, Tailwind CSS Styling, TanStack React Query, TanStack Router, TanStack Store (State Management), Vitest Testing (+3 more)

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

### Community 62 - "useRss.ts"
Cohesion: 0.29
Nodes (11): ADD_RSS_FEED, GET_RSS_FEEDS, GET_RSS_MATCHING_ARTICLES, GET_RSS_RULES, GET_RSS_SETTINGS, MARK_RSS_READ, REFRESH_RSS_FEED, REMOVE_RSS_FEED (+3 more)

### Community 68 - "torrentInfo.go"
Cohesion: 0.18
Nodes (3): printJson(), printTable(), PrintTorrentInfo()

## Ambiguous Edges - Review These
- `TanStack Brand` → `TanStack Circular Emblem (palm tree / waves)`  [AMBIGUOUS]
  frontend/public/tanstack-word-logo-white.svg · relation: conceptually_related_to
- `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` → `React Atom Orbits Shape`  [AMBIGUOUS]
  frontend/src/logo.svg · relation: conceptually_related_to

## Knowledge Gaps
- **21 isolated node(s):** `github.com/kingsukhoi/qbitorrent-panel`, `graphify explain`, `graphify path`, `graphify section`, `Striped Beach Chair` (+16 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 270 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **33 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `executionContext` connect `executionContext` to `github.com/99designs/gqlgen/graphql.CollectedField`, `context.Context`, `github.com/99designs/gqlgen/graphql.Marshaler`, `QueryResolver`, `GQL RSS Feed Fields`, `GQL Introspection Field`, `GQL Torrent Marshalers`, `.childFields___Type`, `GQL Enum & RssMatch Marshalers`, `._RssSettings`, `Delete Torrents Input`, `._RssArticle`, `Pause Torrents Input`, `GQL Tracker Marshalers`, `GQL File Marshalers`, `Resume Torrents Input`, `.unmarshalNString2string`, `GQL Executable Schema`, `GQL Introspection Schema`, `exec.go`, `GQL Introspection Directive`, `.marshalNBoolean2bool`, `GQL Introspection EnumValue`, `Pause Torrents Results`, `.___Field`, `CreateCategoryArgs`, `._CreateCategoryResult_Success`, `._DeleteTorrentsResults_Success`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **What connects `github.com/kingsukhoi/qbitorrent-panel`, `graphify explain`, `graphify path` to the rest of the system?**
  _21 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `github.com/99designs/gqlgen/graphql.CollectedField` be split into smaller, more focused modules?**
  _Cohesion score 0.08056265984654731 - nodes in this community are weakly interconnected._
- **Why does `Client` connect `qBittorrent HTTP Client` to `QueryResolver`, `MustGetConfig`, `Mutation Resolvers`, `listTorrents.resolvers.go`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `executionContext` be split into smaller, more focused modules?**
  _Cohesion score 0.08362369337979095 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `TanStack Brand` and `TanStack Circular Emblem (palm tree / waves)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` and `React Atom Orbits Shape`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._