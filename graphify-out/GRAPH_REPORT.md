# Graph Report - qbittorrent-panel  (2026-12-04)

## Corpus Check
- 79 files · ~50,765 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 4, .graphqls 4, .http 2)

## Summary
- 1233 nodes · 3985 edges · 82 communities (42 shown, 40 thin omitted)
- Extraction: 81% EXTRACTED · 19% INFERRED · 0% AMBIGUOUS · INFERRED: 762 edges (avg confidence: 0.85)
- Token cost: 362,898 input · 289,117 output

## Graph Freshness
- Built from commit: `9bc749f7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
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
- SPA HTML Entry
- Biome Ignore Feedback
- React Logo SVG
- App Icon 192
- App Icon 512
- Frontend Stack & Modal Rule
- GraphQL Schema Reference
- Go Module
- config.go
- rssMatch.ts
- torrentInfo.go
- qbRss.go
- HealthCheck
- TorrentSyncAPIArgs
- UploadTorrentInfo
- TorrentTracker

## God Nodes (most connected - your core abstractions)
1. `executionContext` - 436 edges
2. `Client` - 36 edges
3. `RssPanel()` - 18 edges
4. `compilerOptions` - 17 edges
5. `react` - 15 edges
6. `RssRuleEditor()` - 14 edges
7. `MutationResolver` - 14 edges
8. `DetailsPanel()` - 14 edges
9. `mutationResolver` - 13 edges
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

## Communities (82 total, 40 thin omitted)

### Community 3 - "qBittorrent HTTP Client"
Cohesion: 0.10
Nodes (3): Client, ClientRegistry, RssRule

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
Cohesion: 0.13
Nodes (21): emptyRule, RssRuleEditor(), RssRuleEditorProps, toInput(), useRemoveRssRule(), useRssMatchingArticles(), useSetRssRule(), ADD_RSS_FEED (+13 more)

### Community 9 - "useRss.ts"
Cohesion: 0.24
Nodes (9): Tab, TABS, useTorrentTrackers(), GET_TORRENT_TRACKERS, File, RssArticle, RssSettings, Torrent (+1 more)

### Community 11 - "Frontend Dev Dependencies"
Cohesion: 0.10
Nodes (27): devDependencies, babel-plugin-react-compiler@^1.0.0, @biomejs/biome@2.6.9, jsdom@^31.0.1, @testing-library/dom@^10.4.2, @testing-library/react@^16.3.3, @types/node@^26.6.11, @types/react@^19.3.3 (+19 more)

### Community 12 - "RSS Panel & Feeds"
Cohesion: 0.14
Nodes (18): AddRssFeedModal(), ConfirmDialog(), ConfirmDialogProps, FeedRow(), formatDate(), RssPanel(), Tab, useAddRssFeed() (+10 more)

### Community 13 - "Biome Lint Config"
Cohesion: 0.08
Nodes (23): source, assist, actions, files, ignoreUnknown, includes, formatter, enabled (+15 more)

### Community 14 - "Sidebar Filters & Category Modal"
Cohesion: 0.16
Nodes (20): TanStack React Query, App(), QBittorrentPanel(), AddRssFeedModalProps, CreateCategoryModal(), CreateCategoryModalProps, FilterCombobox(), FilterOption (+12 more)

### Community 15 - "Torrent Mutations & Toolbar"
Cohesion: 0.13
Nodes (18): DeleteConfirmModal(), handleClose(), handleConfirm(), DeleteConfirmModalProps, DeleteConfirmModal, Toolbar(), UploadTorrentModal, CreateCategoryArgs (+10 more)

### Community 16 - "QueryResolver"
Cohesion: 0.08
Nodes (18): Category, File, Mutation, Query, QueryResolver, ResolverRoot, RssArticle, RssFeed (+10 more)

### Community 17 - "Dependabot Config"
Cohesion: 0.09
Nodes (21): default-days, semver-major-days, semver-minor-days, semver-patch-days, applies-to, patterns, applies-to, patterns (+13 more)

### Community 21 - "Mutation Resolvers"
Cohesion: 0.14
Nodes (5): CreateCategoryArgs, MutationResolver, RssRuleInput, mutationResolver, rssClient()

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
Cohesion: 0.14
Nodes (5): DeleteTorrentInfo, DeleteTorrentsArgs, DeleteTorrentsResults, UnmarshalDeleteTorrentInfo(), UnmarshalDeleteTorrentsArgs()

### Community 32 - "MustGetConfig"
Cohesion: 0.13
Nodes (13): main(), Globals, ListAbandonedTorrents, ListCmd, SyncCategoriesCmd, MustGetConfig(), NewExecutableSchema(), GetAllCategories() (+5 more)

### Community 33 - "Pause Torrents Input"
Cohesion: 0.19
Nodes (5): PauseTorrentInfo, PauseTorrentsArgs, PauseTorrentsResults, UnmarshalPauseTorrentInfo(), UnmarshalPauseTorrentsArgs()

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
Cohesion: 0.19
Nodes (5): ResumeTorrentInfo, ResumeTorrentsArgs, ResumeTorrentsResults, UnmarshalResumeTorrentInfo(), UnmarshalResumeTorrentsArgs()

### Community 40 - "Graphify Project Rules"
Cohesion: 0.21
Nodes (9): graphify-out/graph.json, GRAPH_REPORT.md, graphify, graphify explain, graphify path, graphify query, graphify section, graphify update (+1 more)

### Community 41 - "Upload Torrent Modal"
Cohesion: 0.12
Nodes (14): @tanstack/react-query@^5.108.4, UploadTorrentModal(), handleSubmit(), UploadTorrentModalProps, useCategories(), TorrentsVariables, getApiUrl(), graphqlClient (+6 more)

### Community 42 - ".unmarshalNString2string"
Cohesion: 0.08
Nodes (3): ComplexityRoot, UnmarshalCreateCategoryArgs(), UnmarshalRssRuleInput()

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
Cohesion: 0.29
Nodes (7): Frontend README (TanStack Starter), Biome Linting And Formatting, Demo Files Convention, Tailwind CSS Styling, TanStack Router, TanStack Store (State Management), Vitest Testing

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

### Community 68 - "config.go"
Cohesion: 0.14
Nodes (4): Config, Env, QbLogin, Login()

### Community 69 - "rssMatch.ts"
Cohesion: 0.22
Nodes (13): handleTest(), compileRegex(), EpisodeFilter, escapeRegex(), matchesEpisodeFilter(), matchesWildcard(), parseEpisodeFilter(), previewRule() (+5 more)

### Community 70 - "torrentInfo.go"
Cohesion: 0.25
Nodes (6): printJson(), printTable(), PrintTorrentInfo(), Common, JSONTime, TorrentInfo

### Community 72 - "qbRss.go"
Cohesion: 0.24
Nodes (5): flattenRssItems(), RssArticle, RssFeed, RssPrefs, rssRuleTorrentParams

## Ambiguous Edges - Review These
- `TanStack Brand` → `TanStack Circular Emblem (palm tree / waves)`  [AMBIGUOUS]
  frontend/public/tanstack-word-logo-white.svg · relation: conceptually_related_to
- `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` → `React Atom Orbits Shape`  [AMBIGUOUS]
  frontend/src/logo.svg · relation: conceptually_related_to

## Knowledge Gaps
- **21 isolated node(s):** `github.com/kingsukhoi/qbitorrent-panel`, `graphify explain`, `graphify path`, `graphify section`, `Striped Beach Chair` (+16 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 271 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **40 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `executionContext` connect `executionContext` to `github.com/99designs/gqlgen/graphql.CollectedField`, `qBittorrent HTTP Client`, `github.com/99designs/gqlgen/graphql.FieldContext`, `github.com/99designs/gqlgen/graphql.Marshaler`, `QueryResolver`, `GQL RSS Feed Fields`, `GQL Introspection Field`, `GQL Torrent Marshalers`, `github.com/vektah/gqlparser/v2/ast.SelectionSet`, `._RssMatch`, `._RssSettings`, `Delete Torrents Input`, `._RssArticle`, `Pause Torrents Input`, `GQL Tracker Marshalers`, `.childFields___InputValue`, `Resume Torrents Input`, `.unmarshalNString2string`, `GQL Executable Schema`, `GQL Introspection Schema`, `exec.go`, `GQL Introspection Directive`, `.marshalNBoolean2bool`, `GQL Introspection EnumValue`, `.fieldContext_Mutation_pauseTorrents`, `.childFields___Type`, `.childFields_RssFeed`, `.childFields_RssArticle`, `.childFields___Field`, `TorrentSyncAPIArgs`, `.childFields___EnumValue`, `.fieldContext_Mutation_createCategory`, `.fieldContext_Mutation_resumeTorrents`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **What connects `github.com/kingsukhoi/qbitorrent-panel`, `graphify explain`, `graphify path` to the rest of the system?**
  _21 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `github.com/99designs/gqlgen/graphql.CollectedField` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `Login()` connect `config.go` to `client.go`, `qBittorrent HTTP Client`, `listTorrents.resolvers.go`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `executionContext` be split into smaller, more focused modules?**
  _Cohesion score 0.1471264367816092 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `TanStack Brand` and `TanStack Circular Emblem (palm tree / waves)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` and `React Atom Orbits Shape`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._