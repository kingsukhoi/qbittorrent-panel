# Graph Report - qbittorrent-panel  (2026-12-04)

## Corpus Check
- 84 files · ~51,452 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 4, .graphqls 4, .http 2)

## Summary
- 1254 nodes · 4031 edges · 71 communities (38 shown, 33 thin omitted)
- Extraction: 81% EXTRACTED · 19% INFERRED · 0% AMBIGUOUS · INFERRED: 766 edges (avg confidence: 0.85)
- Token cost: 362,898 input · 289,117 output

## Graph Freshness
- Built from commit: `190f4575`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- qBittorrent HTTP Client
- Torrent
- Rebase Workflow
- gqlgen Codegen Config
- Container Build Workflow
- types.ts
- useRss.ts
- devDependencies
- RSS Panel & Feeds
- Biome Lint Config
- Sidebar Filters & Category Modal
- Torrent Mutations & Toolbar
- QueryResolver
- Dependabot Config
- Mutation Resolvers
- TypeScript Config
- react
- Frontend Agent Rules
- routes.tsx
- TorrentTable.tsx
- DeleteTorrentsArgs
- models_gen.go
- Pause Torrents Input
- Vite Build Tooling
- ._CreateCategoryResult_Success
- Resume Torrents Input
- Graphify Project Rules
- Upload Torrent Modal
- executionContext
- GQL Executable Schema
- SyncAPIResults
- exec.go
- Frontend npm Scripts
- pnpm Workspace Config
- PWA Manifest
- TanStack Logo Assets
- .marshalNBoolean2bool
- Original Agent Guide
- babel-plugin-react-compiler@^1.0.0
- @biomejs/biome@2.6.9
- SPA HTML Entry
- Biome Ignore Feedback
- React Logo SVG
- App Icon 192
- App Icon 512
- Frontend Stack & Modal Rule
- GraphQL Schema Reference
- Go Module
- @types/react@^19.3.3
- @types/react-dom@^19.3.0

## God Nodes (most connected - your core abstractions)
1. `executionContext` - 436 edges
2. `Client` - 36 edges
3. `RssPanel()` - 18 edges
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
- `main()` --calls--> `MustGetConfig()`  [EXTRACTED]
  cmd/graphqlServer/main.go → pkg/configuration/config.go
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

## Communities (71 total, 33 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.13
Nodes (14): linkifyjs@^4.4.0, tailwindcss@^4.3.5, @tanstack/react-devtools@^0.10.15, @tanstack/react-router-devtools@^1.167.4, engines, node, name, packageManager (+6 more)

### Community 3 - "qBittorrent HTTP Client"
Cohesion: 0.08
Nodes (10): flattenRssItems(), Client, ClientRegistry, RssArticle, RssFeed, RssPrefs, RssRule, TorrentFile (+2 more)

### Community 4 - "Torrent"
Cohesion: 0.18
Nodes (7): File, ResolverRoot, Torrent, TorrentResolver, Tracker, Resolver, torrentResolver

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
Cohesion: 0.11
Nodes (25): emptyRule, RssRuleEditor(), handleTest(), RssRuleEditorProps, toInput(), useRemoveRssRule(), useRssMatchingArticles(), useSetRssRule() (+17 more)

### Community 9 - "useRss.ts"
Cohesion: 0.15
Nodes (19): @tanstack/react-query@^5.108.4, TorrentsVariables, useTorrentTrackers(), graphqlClient, ADD_RSS_FEED, GET_RSS_FEEDS, GET_RSS_MATCHING_ARTICLES, GET_RSS_RULES (+11 more)

### Community 11 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, jsdom@^31.0.1, @testing-library/dom@^10.4.2, @testing-library/react@^16.3.3, @types/node@^26.6.11, typescript@^7.0.2, vitest@^5.1.2, jsdom (+5 more)

### Community 12 - "RSS Panel & Feeds"
Cohesion: 0.14
Nodes (18): AddRssFeedModal(), AddRssFeedModalProps, ConfirmDialog(), ConfirmDialogProps, FeedRow(), formatDate(), RssPanel(), Tab (+10 more)

### Community 13 - "Biome Lint Config"
Cohesion: 0.08
Nodes (23): source, assist, actions, files, ignoreUnknown, includes, formatter, enabled (+15 more)

### Community 14 - "Sidebar Filters & Category Modal"
Cohesion: 0.24
Nodes (13): CreateCategoryModal(), CreateCategoryModalProps, FilterCombobox(), FilterOption, Sidebar(), clearFilters(), filterContent(), torrentFilters() (+5 more)

### Community 15 - "Torrent Mutations & Toolbar"
Cohesion: 0.12
Nodes (19): AppLayout(), DeleteConfirmModal(), handleClose(), handleConfirm(), DeleteConfirmModalProps, DeleteConfirmModal, Toolbar(), UploadTorrentModal (+11 more)

### Community 16 - "QueryResolver"
Cohesion: 0.11
Nodes (9): Category, QueryResolver, RssArticle, RssFeed, RssMatch, RssRule, RssSettings, queryResolver (+1 more)

### Community 17 - "Dependabot Config"
Cohesion: 0.09
Nodes (21): default-days, semver-major-days, semver-minor-days, semver-patch-days, applies-to, patterns, applies-to, patterns (+13 more)

### Community 21 - "Mutation Resolvers"
Cohesion: 0.18
Nodes (4): MutationResolver, RssRuleInput, mutationResolver, rssClient()

### Community 22 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+10 more)

### Community 23 - "react"
Cohesion: 0.26
Nodes (9): TorrentFilters, useIsMobile(), LayoutContext, LayoutContextValue, useLayout(), routeApi, TorrentsPage(), Torrent (+1 more)

### Community 25 - "Frontend Agent Rules"
Cohesion: 0.14
Nodes (11): App Description: Multi-Server qBittorrent Panel, Dev workflow, getApiUrl() (VITE_API_BASE_URL || window.location.origin), GraphQL schema, Key files, Frontend Agents Guide (Original Uncompressed), Polling Intervals (useTorrents 2s, useCategories 5s), qbittorrent-panel — Frontend (+3 more)

### Community 26 - "routes.tsx"
Cohesion: 0.06
Nodes (33): dependencies, @headlessui/react@^2.2.10, linkify-react@^4.4.0, lucide-react@^1.82.0, react@^19.3.1, react-dom@^19.3.1, @tanstack/react-router@^1.170.46, @tanstack/react-table@^9.3.1 (+25 more)

### Community 28 - "TorrentTable.tsx"
Cohesion: 0.10
Nodes (25): DetailsPanel(), handleTabKeyDown(), panelId(), renderTabBar(), renderTabContent(), tabClass(), tabId(), formatBytes() (+17 more)

### Community 30 - "DeleteTorrentsArgs"
Cohesion: 0.31
Nodes (4): DeleteTorrentInfo, DeleteTorrentsArgs, UnmarshalDeleteTorrentInfo(), UnmarshalDeleteTorrentsArgs()

### Community 32 - "models_gen.go"
Cohesion: 0.06
Nodes (27): main(), Globals, ListAbandonedTorrents, ListCmd, SyncCategoriesCmd, Config, Env, QbLogin (+19 more)

### Community 33 - "Pause Torrents Input"
Cohesion: 0.23
Nodes (5): PauseTorrentInfo, PauseTorrentsArgs, PauseTorrentsResults, UnmarshalPauseTorrentInfo(), UnmarshalPauseTorrentsArgs()

### Community 37 - "Vite Build Tooling"
Cohesion: 0.15
Nodes (10): @tailwindcss/vite@^4.3.5, @rolldown/plugin-babel@^0.3.2, @tanstack/devtools-vite@^0.8.7, vite@^8.4.0, @vitejs/plugin-react@^6.3.0, @rolldown/plugin-babel, @tailwindcss/vite, @tanstack/devtools-vite (+2 more)

### Community 39 - "Resume Torrents Input"
Cohesion: 0.31
Nodes (4): ResumeTorrentInfo, ResumeTorrentsArgs, UnmarshalResumeTorrentInfo(), UnmarshalResumeTorrentsArgs()

### Community 40 - "Graphify Project Rules"
Cohesion: 0.21
Nodes (9): graphify-out/graph.json, GRAPH_REPORT.md, graphify, graphify explain, graphify path, graphify query, graphify section, graphify update (+1 more)

### Community 41 - "Upload Torrent Modal"
Cohesion: 0.15
Nodes (9): UploadTorrentModal(), handleSubmit(), UploadTorrentModalProps, useCategories(), getApiUrl(), GraphQLError, request(), GET_CATEGORIES (+1 more)

### Community 45 - "exec.go"
Cohesion: 0.11
Nodes (6): ComplexityRoot, DirectiveRoot, TorrentSyncAPIArgs, UnmarshalCreateCategoryArgs(), UnmarshalRssRuleInput(), UnmarshalTorrentSyncApiArgs()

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

## Ambiguous Edges - Review These
- `TanStack Brand` → `TanStack Circular Emblem (palm tree / waves)`  [AMBIGUOUS]
  frontend/public/tanstack-word-logo-white.svg · relation: conceptually_related_to
- `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` → `React Atom Orbits Shape`  [AMBIGUOUS]
  frontend/src/logo.svg · relation: conceptually_related_to

## Knowledge Gaps
- **21 isolated node(s):** `github.com/kingsukhoi/qbitorrent-panel`, `graphify explain`, `graphify path`, `graphify section`, `Striped Beach Chair` (+16 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 278 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **33 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `executionContext` connect `executionContext` to `github.com/99designs/gqlgen/graphql.CollectedField`, `context.Context`, `Torrent`, `github.com/99designs/gqlgen/graphql.Marshaler`, `GQL RSS Feed Fields`, `GQL Introspection Field`, `GQL Torrent Marshalers`, `github.com/vektah/gqlparser/v2/ast.SelectionSet`, `github.com/vektah/gqlparser/v2/ast.SelectionSet`, `._RssSettings`, `DeleteTorrentsArgs`, `._RssArticle`, `Pause Torrents Input`, `GQL Tracker Marshalers`, `.childFields___InputValue`, `.___Field`, `._CreateCategoryResult_Success`, `Resume Torrents Input`, `GQL Executable Schema`, `SyncAPIResults`, `exec.go`, `GQL Introspection Directive`, `.marshalNBoolean2bool`, `GQL Introspection EnumValue`, `.childFields___Type`, `.childFields___EnumValue`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **What connects `github.com/kingsukhoi/qbitorrent-panel`, `graphify explain`, `graphify path` to the rest of the system?**
  _21 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `Login()` connect `models_gen.go` to `context.Context`, `qBittorrent HTTP Client`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `github.com/99designs/gqlgen/graphql.CollectedField` be split into smaller, more focused modules?**
  _Cohesion score 0.08128772635814889 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `TanStack Brand` and `TanStack Circular Emblem (palm tree / waves)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` and `React Atom Orbits Shape`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._