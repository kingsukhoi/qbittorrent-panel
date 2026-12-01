# Graph Report - qbittorrent-panel  (2026-11-30)

## Corpus Check
- 55 files · ~50,022 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1226 nodes · 3929 edges · 68 communities (41 shown, 27 thin omitted)
- Extraction: 80% EXTRACTED · 20% INFERRED · 0% AMBIGUOUS · INFERRED: 768 edges (avg confidence: 0.85)
- Token cost: 40,128 input · 0 output

## Community Hubs (Navigation)
- GQL Query Resolvers & Marshalers
- qBittorrent HTTP Client
- GQL Execution Context
- Rebase Workflow
- Agent Docs & Project Overview
- Go Stdlib Imports
- gqlgen Codegen Config
- Container Build Workflow
- Torrent Output Formatting
- GQL Mutation Result Types
- RSS Rule Editor & Queries
- Frontend Dev Dependencies
- RSS Panel & Feeds
- Biome Lint Config
- Torrent Mutations & Toolbar
- App Shell & Types
- Dependabot Config
- GraphQL Server Entry
- Frontend Runtime Dependencies
- Sidebar Filters & Category Modal
- GQL Resolver Root
- TypeScript Config
- Upload Torrent Modal
- Mutation Resolvers
- Torrent Table
- Server Configuration
- CLI Entry & Commands
- React Entry & Router
- Vite Build Tooling
- Graphify Project Rules
- Details Panel
- Delete Torrents Input
- Resume Torrents Input
- Pause Torrents Input
- GQL Executable Schema
- Frontend npm Scripts
- pnpm Workspace Config
- PWA Manifest
- TanStack Logo Assets
- Create Category Args
- RSS Rule Input
- SPA HTML Entry
- Biome Ignore Feedback
- React Logo SVG
- App Icon 192
- App Icon 512
- Node Engine Constraint
- Go Module

## God Nodes (most connected - your core abstractions)
1. `executionContext` - 436 edges
2. `Client` - 36 edges
3. `RssPanel()` - 18 edges
4. `compilerOptions` - 17 edges
5. `react` - 15 edges
6. `DetailsPanel()` - 14 edges
7. `MutationResolver` - 14 edges
8. `RssRuleEditor()` - 13 edges
9. `mutationResolver` - 13 edges
10. `TanStack React Query` - 11 edges

## Surprising Connections (you probably didn't know these)
- `@tanstack/react-query@^5.108.4` --declares--> `TanStack React Query`  [EXTRACTED]
  frontend/package.json → frontend/README.md
- `main()` --calls--> `MustGetConfig()`  [EXTRACTED]
  cmd/graphqlServer/main.go → pkg/configuration/config.go
- `Stack` --conceptually_related_to--> `Tailwind CSS Styling`  [INFERRED]
  frontend/AGENTS.md → frontend/README.md
- `Stack` --conceptually_related_to--> `TanStack React Query`  [INFERRED]
  frontend/AGENTS.md → frontend/README.md
- `TanStack Circular Emblem (palm tree / waves)` --conceptually_related_to--> `TanStack Brand`  [AMBIGUOUS]
  frontend/public/tanstack-word-logo-white.svg → frontend/public/tanstack-circle-logo.png

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Scoped Graph Lookup Commands** — claude_graphify_query, claude_graphify_path, claude_graphify_explain, claude_graphify_section [EXTRACTED 1.00]
- **QBittorrent Panel App Identity Across Docs** — frontend_agents_appdescription, frontend_agents_original_appdescription [INFERRED 0.85]

## Communities (68 total, 27 thin omitted)

### Community 1 - "GQL Query Resolvers & Marshalers"
Cohesion: 0.06
Nodes (10): Category, QueryResolver, RssMatch, RssRule, RssSettings, SyncAPIResults, TorrentSyncAPIArgs, queryResolver (+2 more)

### Community 2 - "qBittorrent HTTP Client"
Cohesion: 0.08
Nodes (7): flattenRssItems(), Client, ClientRegistry, RssArticle, RssFeed, RssPrefs, RssRule

### Community 5 - "Rebase Workflow"
Cohesion: 0.05
Nodes (37): cancel-in-progress, group, REPO, jobs, rebase, name, on, push (+29 more)

### Community 6 - "Agent Docs & Project Overview"
Cohesion: 0.07
Nodes (25): App Description: Multi-Server qBittorrent Panel, Dev workflow, Dev Workflow (make dev), GraphQL schema, Key files, Key Files Overview, App Description: Multi-Server qBittorrent Management Panel, Dev workflow (+17 more)

### Community 8 - "gqlgen Codegen Config"
Cohesion: 0.06
Nodes (31): autobind, call_argument_directives_with_null, exec, filename, layout, package, Files, Trackers (+23 more)

### Community 9 - "Container Build Workflow"
Cohesion: 0.06
Nodes (30): concurrency, permissions, runs-on, steps, cancel-in-progress, group, jobs, build (+22 more)

### Community 10 - "Torrent Output Formatting"
Cohesion: 0.14
Nodes (11): printJson(), printTable(), PrintTorrentInfo(), GetAllCategories(), Category, Common, JSONTime, TorrentFile (+3 more)

### Community 11 - "GQL Mutation Result Types"
Cohesion: 0.16
Nodes (4): CreateCategoryResult, DeleteTorrentsResults, PauseTorrentsResults, ResumeTorrentsResults

### Community 12 - "RSS Rule Editor & Queries"
Cohesion: 0.13
Nodes (21): emptyRule, RssRuleEditor(), RssRuleEditorProps, toInput(), useRemoveRssRule(), useRssMatchingArticles(), useSetRssRule(), ADD_RSS_FEED (+13 more)

### Community 14 - "Frontend Dev Dependencies"
Cohesion: 0.11
Nodes (25): devDependencies, babel-plugin-react-compiler@^1.0.0, @biomejs/biome@2.6.9, jsdom@^31.0.1, @testing-library/dom@^10.4.2, @testing-library/react@^16.3.3, @types/node@^26.6.11, @types/react@^19.3.3 (+17 more)

### Community 17 - "RSS Panel & Feeds"
Cohesion: 0.14
Nodes (18): AddRssFeedModal(), ConfirmDialog(), ConfirmDialogProps, FeedRow(), formatDate(), RssPanel(), Tab, useAddRssFeed() (+10 more)

### Community 18 - "Biome Lint Config"
Cohesion: 0.08
Nodes (23): source, assist, actions, files, ignoreUnknown, includes, formatter, enabled (+15 more)

### Community 19 - "Torrent Mutations & Toolbar"
Cohesion: 0.13
Nodes (18): DeleteConfirmModal(), handleClose(), handleConfirm(), DeleteConfirmModalProps, DeleteConfirmModal, Toolbar(), UploadTorrentModal, CreateCategoryArgs (+10 more)

### Community 21 - "App Shell & Types"
Cohesion: 0.15
Nodes (16): TanStack React Query, App(), QBittorrentPanel(), Tab, TABS, TorrentsVariables, useTorrentTrackers(), queryClient (+8 more)

### Community 22 - "Dependabot Config"
Cohesion: 0.09
Nodes (21): default-days, semver-major-days, semver-minor-days, semver-patch-days, applies-to, patterns, applies-to, patterns (+13 more)

### Community 23 - "GraphQL Server Entry"
Cohesion: 0.14
Nodes (5): main(), HealthCheck(), TorrentUpload(), NewEchoHandler(), pathExist()

### Community 24 - "Frontend Runtime Dependencies"
Cohesion: 0.10
Nodes (21): dependencies, graphql@^17.1.0, graphql-request@^7.4.0, @headlessui/react@^2.2.10, linkify-react@^4.4.0, linkifyjs@^4.4.0, lucide-react@^1.82.0, react@^19.3.1 (+13 more)

### Community 25 - "Sidebar Filters & Category Modal"
Cohesion: 0.20
Nodes (16): AddRssFeedModalProps, CreateCategoryModal(), CreateCategoryModalProps, FilterCombobox(), FilterOption, FilterItem(), Sidebar(), clearFilters() (+8 more)

### Community 26 - "GQL Resolver Root"
Cohesion: 0.14
Nodes (11): File, Mutation, Query, ResolverRoot, RssArticle, RssFeed, Torrent, TorrentResolver (+3 more)

### Community 27 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+10 more)

### Community 30 - "Upload Torrent Modal"
Cohesion: 0.17
Nodes (8): UploadTorrentModal(), handleSubmit(), UploadTorrentModalProps, useCategories(), getApiUrl(), graphqlClient, GET_CATEGORIES, Category

### Community 31 - "Mutation Resolvers"
Cohesion: 0.20
Nodes (3): MutationResolver, mutationResolver, rssClient()

### Community 32 - "Torrent Table"
Cohesion: 0.22
Nodes (12): ProgressBar(), ProgressBarProps, columnHelper, columns, defaultSorting, features, formatBytes(), formatDate() (+4 more)

### Community 33 - "Server Configuration"
Cohesion: 0.19
Nodes (7): Config, Env, QbLogin, MustGetConfig(), NewExecutableSchema(), Login(), NewGraphqlHandler()

### Community 34 - "CLI Entry & Commands"
Cohesion: 0.19
Nodes (4): Globals, ListAbandonedTorrents, ListCmd, SyncCategoriesCmd

### Community 36 - "React Entry & Router"
Cohesion: 0.15
Nodes (11): react-dom@^19.3.1, @tanstack/react-router@^1.170.46, indexRoute, rootElement, rootRoute, router, routeTree, @tanstack/react-router (+3 more)

### Community 37 - "Vite Build Tooling"
Cohesion: 0.15
Nodes (10): @tailwindcss/vite@^4.3.5, @rolldown/plugin-babel@^0.3.2, @tanstack/devtools-vite@^0.8.7, vite@^8.4.0, @vitejs/plugin-react@^6.3.0, @rolldown/plugin-babel, @tailwindcss/vite, @tanstack/devtools-vite (+2 more)

### Community 38 - "Graphify Project Rules"
Cohesion: 0.21
Nodes (9): graphify-out/graph.json, GRAPH_REPORT.md, graphify, graphify explain, graphify path, graphify query, graphify section, graphify update (+1 more)

### Community 39 - "Details Panel"
Cohesion: 0.27
Nodes (8): DetailsPanel(), handleTabKeyDown(), panelId(), renderTabBar(), renderTabContent(), tabClass(), tabId(), formatBytes()

### Community 40 - "Delete Torrents Input"
Cohesion: 0.24
Nodes (4): DeleteTorrentInfo, DeleteTorrentsArgs, UnmarshalDeleteTorrentInfo(), UnmarshalDeleteTorrentsArgs()

### Community 41 - "Resume Torrents Input"
Cohesion: 0.24
Nodes (4): ResumeTorrentInfo, ResumeTorrentsArgs, UnmarshalResumeTorrentInfo(), UnmarshalResumeTorrentsArgs()

### Community 44 - "Pause Torrents Input"
Cohesion: 0.27
Nodes (4): PauseTorrentInfo, PauseTorrentsArgs, UnmarshalPauseTorrentInfo(), UnmarshalPauseTorrentsArgs()

### Community 47 - "Frontend npm Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, check, dev, format, lint, serve, test

### Community 48 - "pnpm Workspace Config"
Cohesion: 0.25
Nodes (7): minimumReleaseAge, onlyBuiltDependencies, overrides, seroval@>=0.2.0 <=1.4.0, seroval@<=1.4.0, seroval@<1.4.1, yaml@>=2.0.0 <2.8.3

### Community 49 - "PWA Manifest"
Cohesion: 0.25
Nodes (7): background_color, display, icons, name, short_name, start_url, theme_color

### Community 50 - "TanStack Logo Assets"
Cohesion: 0.29
Nodes (8): Striped Beach Chair, TanStack Circle Logo (Tropical Island Mark), Palm Tree, Sunset Gradient Background with Ocean Waves, TanStack Brand, TanStack Circular Emblem (palm tree / waves), TANSTACK Lettering, TanStack Wordmark Logo (White)

### Community 56 - "RSS Rule Input"
Cohesion: 0.33
Nodes (3): ComplexityRoot, RssRuleInput, UnmarshalRssRuleInput()

### Community 57 - "SPA HTML Entry"
Cohesion: 0.50
Nodes (4): index.html (SPA entry document), #app mount root, main.tsx module script entry, PWA manifest.json link

### Community 59 - "React Logo SVG"
Cohesion: 0.83
Nodes (4): Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island), logo.svg (React atom logo with center emblem), React Atom Orbits Shape, React Brand Color #61DAFB

### Community 62 - "App Icon 192"
Cohesion: 0.67
Nodes (3): PWA / App Icon (192px), React (library brand), React Logo (logo192.png)

### Community 63 - "App Icon 512"
Cohesion: 0.67
Nodes (3): PWA / Web App Manifest Icon, React (framework), React Logo (512px)

## Ambiguous Edges - Review These
- `TanStack Brand` → `TanStack Circular Emblem (palm tree / waves)`  [AMBIGUOUS]
  frontend/public/tanstack-word-logo-white.svg · relation: conceptually_related_to
- `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` → `React Atom Orbits Shape`  [AMBIGUOUS]
  frontend/src/logo.svg · relation: conceptually_related_to

## Knowledge Gaps
- **17 isolated node(s):** `graphify explain`, `graphify path`, `graphify section`, `Striped Beach Chair`, `Palm Tree` (+12 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 263 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **27 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `executionContext` connect `GQL Execution Context` to `GQL Field Collection`, `GQL Query Resolvers & Marshalers`, `GQL Mutation Field Context`, `Go Stdlib Imports`, `GQL Mutation Result Types`, `GQL Introspection InputValue`, `GQL Introspection Schema`, `GQL Category Selection`, `GQL Torrent Marshalers`, `GQL Resolver Root`, `GQL Introspection Type`, `GQL RSS Rule Marshalers`, `GQL File Type`, `Delete Torrents Input`, `Resume Torrents Input`, `GQL Tracker Type`, `GQL RSS Article Type`, `Pause Torrents Input`, `GQL Executable Schema`, `GQL Introspection Field`, `GQL Introspection Directive`, `GQL Introspection EnumValue`, `GQL RSS Settings Type`, `Create Category Args`, `GQL EnumValue Fields`, `RSS Rule Input`, `Delete Torrents Fields`, `Pause Torrents Fields`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **What connects `graphify explain`, `graphify path`, `graphify section` to the rest of the system?**
  _17 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `GQL Field Collection` be split into smaller, more focused modules?**
  _Cohesion score 0.07603603603603604 - nodes in this community are weakly interconnected._
- **Why does `TanStack React Query` connect `App Shell & Types` to `Agent Docs & Project Overview`, `RSS Rule Editor & Queries`, `Frontend Dev Dependencies`, `Torrent Mutations & Toolbar`, `Frontend Runtime Dependencies`, `Upload Torrent Modal`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `GQL Query Resolvers & Marshalers` be split into smaller, more focused modules?**
  _Cohesion score 0.06196078431372549 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `TanStack Brand` and `TanStack Circular Emblem (palm tree / waves)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` and `React Atom Orbits Shape`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._