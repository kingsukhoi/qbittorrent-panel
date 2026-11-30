# Graph Report - qbittorrent-panel  (2026-11-30)

## Corpus Check
- 76 files · ~49,641 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 4, .graphqls 4, .http 2)

## Summary
- 1166 nodes · 3836 edges · 64 communities (42 shown, 22 thin omitted)
- Extraction: 81% EXTRACTED · 19% INFERRED · 0% AMBIGUOUS · INFERRED: 737 edges (avg confidence: 0.85)
- Token cost: 276,384 input · 289,117 output

## Graph Freshness
- Built from commit: `fb63d555`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- with
- torrentInfo.go
- dependencies
- gqlgen Codegen Config
- Frontend README (TanStack Starter)
- Container Build Workflow
- qBittorrent API Client
- Biome Lint/Format Config
- client.go
- MutationResolver
- Dependabot Config
- ._File
- MustGetConfig
- TypeScript Config
- .fieldContext_Mutation_createCategory
- devDependencies
- exec.go
- DetailsPanel.tsx
- QueryResolver
- App.tsx
- ComplexityRoot
- Graphify Usage Rules
- qbittorrent-panel — Frontend
- qbittorrent-panel — Frontend
- context.Context
- index.html Entry Point
- executionContext
- Frontend NPM Scripts
- overrides
- PWA Manifest
- TanStack Brand Assets
- package.json
- models_gen.go
- models_gen.go
- React Scaffold SVG Logo
- React Icon 192px
- React Icon 512px
- Client
- Go Module Root
- vite.config.ts
- useRss.ts
- useTorrentMutations.ts
- Resolver
- RssPanel.tsx
- UploadTorrentModal.tsx
- github.com/99designs/gqlgen/graphql.Marshaler
- PauseTorrentsArgs
- echo.go
- TorrentTable.tsx
- newExecutionContext
- config.go
- SyncAPIResults
- HealthCheck

## God Nodes (most connected - your core abstractions)
1. `executionContext` - 436 edges
2. `Client` - 22 edges
3. `compilerOptions` - 17 edges
4. `RssPanel()` - 15 edges
5. `Client` - 14 edges
6. `react` - 14 edges
7. `MutationResolver` - 13 edges
8. `mutationResolver` - 13 edges
9. `rssClient()` - 11 edges
10. `with` - 11 edges

## Surprising Connections (you probably didn't know these)
- `main()` --calls--> `MustGetConfig()`  [EXTRACTED]
  cmd/graphqlServer/main.go → pkg/configuration/config.go
- `main()` --calls--> `NewEchoHandler()`  [EXTRACTED]
  cmd/graphqlServer/main.go → pkg/routers/echo.go
- `main()` --calls--> `NewGraphqlHandler()`  [EXTRACTED]
  cmd/graphqlServer/main.go → pkg/routers/graphql.go
- `TanStack Circular Emblem (palm tree / waves)` --conceptually_related_to--> `TanStack Brand`  [AMBIGUOUS]
  frontend/public/tanstack-word-logo-white.svg → frontend/public/tanstack-circle-logo.png
- `ComplexityRoot` --references--> `DeleteTorrentsArgs`  [EXTRACTED]
  pkg/gqlGenerated/exec.go → pkg/gqlGenerated/models_gen.go

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Scoped Graph Lookup Commands** — claude_graphify_query, claude_graphify_path, claude_graphify_explain, claude_graphify_section [EXTRACTED 1.00]

## Communities (64 total, 22 thin omitted)

### Community 3 - "with"
Cohesion: 0.05
Nodes (37): cancel-in-progress, group, REPO, jobs, rebase, name, on, push (+29 more)

### Community 4 - "torrentInfo.go"
Cohesion: 0.25
Nodes (6): printJson(), printTable(), PrintTorrentInfo(), TorrentInfo, Common, JSONTime

### Community 5 - "dependencies"
Cohesion: 0.10
Nodes (20): dependencies, graphql@^17.1.0, graphql-request@^7.4.0, @headlessui/react@^2.2.10, linkify-react@^4.4.0, lucide-react@^1.77.0, react@^19.3.1, react-dom@^19.3.1 (+12 more)

### Community 6 - "gqlgen Codegen Config"
Cohesion: 0.06
Nodes (31): autobind, call_argument_directives_with_null, exec, filename, layout, package, Files, Trackers (+23 more)

### Community 7 - "Frontend README (TanStack Starter)"
Cohesion: 0.25
Nodes (8): Frontend README (TanStack Starter), Biome Linting And Formatting, Demo Files Convention, Tailwind CSS Styling, TanStack React Query, TanStack Router, TanStack Store (State Management), Vitest Testing

### Community 8 - "Container Build Workflow"
Cohesion: 0.06
Nodes (30): concurrency, permissions, runs-on, steps, cancel-in-progress, group, jobs, build (+22 more)

### Community 10 - "qBittorrent API Client"
Cohesion: 0.13
Nodes (5): Client, ClientRegistry, TorrentFile, TorrentTracker, UploadTorrentInfo

### Community 11 - "Biome Lint/Format Config"
Cohesion: 0.08
Nodes (23): source, assist, actions, files, ignoreUnknown, includes, formatter, enabled (+15 more)

### Community 13 - "MutationResolver"
Cohesion: 0.13
Nodes (4): MutationResolver, mutationResolver, RssRuleInput, rssClient()

### Community 14 - "Dependabot Config"
Cohesion: 0.09
Nodes (21): default-days, semver-major-days, semver-minor-days, semver-patch-days, applies-to, patterns, applies-to, patterns (+13 more)

### Community 16 - "MustGetConfig"
Cohesion: 0.22
Nodes (8): Globals, ListAbandonedTorrents, ListCmd, SyncCategoriesCmd, MustGetConfig(), GetAllCategories(), TorrentUpload(), Category

### Community 17 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+10 more)

### Community 19 - "devDependencies"
Cohesion: 0.11
Nodes (19): devDependencies, babel-plugin-react-compiler@^1.0.0, @biomejs/biome@2.6.8, @testing-library/dom@^10.4.2, @testing-library/react@^16.3.3, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+11 more)

### Community 21 - "DetailsPanel.tsx"
Cohesion: 0.29
Nodes (8): DetailsPanel(), formatBytes(), Tab, TABS, useTorrentTrackers(), GET_TORRENT_TRACKERS, Torrent, Tracker

### Community 22 - "QueryResolver"
Cohesion: 0.13
Nodes (6): QueryResolver, queryResolver, RssMatch, RssRule, RssSettings, rssClients()

### Community 23 - "App.tsx"
Cohesion: 0.12
Nodes (23): @tanstack/react-query@^5.108.2, App(), QBittorrentPanel(), CreateCategoryModal(), CreateCategoryModalProps, FilterItem(), SectionHeader(), Sidebar() (+15 more)

### Community 24 - "ComplexityRoot"
Cohesion: 0.22
Nodes (5): ComplexityRoot, TorrentSyncAPIArgs, UnmarshalCreateCategoryArgs(), UnmarshalRssRuleInput(), UnmarshalTorrentSyncApiArgs()

### Community 25 - "Graphify Usage Rules"
Cohesion: 0.21
Nodes (9): graphify-out/graph.json, GRAPH_REPORT.md, graphify, graphify explain, graphify path, graphify query, graphify section, graphify update (+1 more)

### Community 26 - "qbittorrent-panel — Frontend"
Cohesion: 0.29
Nodes (6): Dev workflow, GraphQL schema, Key files, qbittorrent-panel — Frontend, Rules, Stack

### Community 27 - "qbittorrent-panel — Frontend"
Cohesion: 0.29
Nodes (6): Dev workflow, GraphQL schema, Key files, qbittorrent-panel — Frontend, Rules, Stack

### Community 29 - "index.html Entry Point"
Cohesion: 0.50
Nodes (4): index.html Entry Point, App Root Element (#app div), QBittorrent Panel (App Title), Main Script Tag Reference

### Community 31 - "Frontend NPM Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, check, dev, format, lint, serve, test

### Community 32 - "overrides"
Cohesion: 0.25
Nodes (7): minimumReleaseAge, onlyBuiltDependencies, overrides, seroval@>=0.2.0 <=1.4.0, seroval@<=1.4.0, seroval@<1.4.1, yaml@>=2.0.0 <2.8.3

### Community 33 - "PWA Manifest"
Cohesion: 0.25
Nodes (7): background_color, display, icons, name, short_name, start_url, theme_color

### Community 34 - "TanStack Brand Assets"
Cohesion: 0.29
Nodes (8): Striped Beach Chair, TanStack Circle Logo (Tropical Island Mark), Palm Tree, Sunset Gradient Background with Ocean Waves, TanStack Brand, TanStack Circular Emblem (palm tree / waves), TANSTACK Lettering, TanStack Wordmark Logo (White)

### Community 37 - "package.json"
Cohesion: 0.15
Nodes (12): linkifyjs@^4.4.0, tailwindcss@^4.3.5, jsdom@^31.0.1, engines, node, name, packageManager, private (+4 more)

### Community 38 - "models_gen.go"
Cohesion: 0.33
Nodes (4): ResumeTorrentInfo, ResumeTorrentsArgs, UnmarshalResumeTorrentInfo(), UnmarshalResumeTorrentsArgs()

### Community 39 - "models_gen.go"
Cohesion: 0.17
Nodes (10): CreateCategoryArgs, DeleteTorrentInfo, File, Mutation, Query, RssArticle, Torrent, Tracker (+2 more)

### Community 41 - "React Scaffold SVG Logo"
Cohesion: 0.83
Nodes (4): Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island), logo.svg (React atom logo with center emblem), React Atom Orbits Shape, React Brand Color #61DAFB

### Community 42 - "React Icon 192px"
Cohesion: 0.67
Nodes (3): PWA / App Icon (192px), React (library brand), React Logo (logo192.png)

### Community 43 - "React Icon 512px"
Cohesion: 0.67
Nodes (3): PWA / Web App Manifest Icon, React (framework), React Logo (512px)

### Community 44 - "Client"
Cohesion: 0.11
Nodes (6): flattenRssItems(), Client, RssArticle, RssFeed, RssPrefs, RssRule

### Community 46 - "vite.config.ts"
Cohesion: 0.15
Nodes (10): @tailwindcss/vite@^4.3.5, @rolldown/plugin-babel@^0.3.1, @tanstack/devtools-vite@^0.8.7, vite@^8.3.8, @vitejs/plugin-react@^6.3.0, @rolldown/plugin-babel, @tailwindcss/vite, @tanstack/devtools-vite (+2 more)

### Community 47 - "useRss.ts"
Cohesion: 0.17
Nodes (19): RssRuleEditorProps, ADD_RSS_FEED, GET_RSS_FEEDS, GET_RSS_MATCHING_ARTICLES, GET_RSS_RULES, GET_RSS_SETTINGS, MARK_RSS_READ, REFRESH_RSS_FEED (+11 more)

### Community 48 - "useTorrentMutations.ts"
Cohesion: 0.16
Nodes (16): DeleteConfirmModal(), DeleteConfirmModalProps, DeleteConfirmModal, Toolbar(), UploadTorrentModal, CreateCategoryArgs, DeleteArgs, MutationArgs (+8 more)

### Community 52 - "RssPanel.tsx"
Cohesion: 0.15
Nodes (24): AddRssFeedModal(), AddRssFeedModalProps, ConfirmDialog(), ConfirmDialogProps, FeedRow(), formatDate(), RssPanel(), Tab (+16 more)

### Community 54 - "UploadTorrentModal.tsx"
Cohesion: 0.31
Nodes (7): UploadTorrentModal(), UploadTorrentModalProps, useCategories(), getApiUrl(), graphqlClient, GET_CATEGORIES, Category

### Community 56 - "github.com/99designs/gqlgen/graphql.Marshaler"
Cohesion: 0.05
Nodes (3): DeleteTorrentsResults, PauseTorrentsResults, ResumeTorrentsResults

### Community 59 - "PauseTorrentsArgs"
Cohesion: 0.33
Nodes (4): PauseTorrentInfo, PauseTorrentsArgs, UnmarshalPauseTorrentInfo(), UnmarshalPauseTorrentsArgs()

### Community 60 - "echo.go"
Cohesion: 0.22
Nodes (4): main(), NewEchoHandler(), pathExist(), NewGraphqlHandler()

### Community 62 - "TorrentTable.tsx"
Cohesion: 0.21
Nodes (14): ProgressBar(), ProgressBarProps, columnHelper, columns, defaultSorting, features, formatBytes(), formatDate() (+6 more)

### Community 66 - "config.go"
Cohesion: 0.22
Nodes (5): Config, Env, QbLogin, NewExecutableSchema(), Login()

## Ambiguous Edges - Review These
- `TanStack Brand` → `TanStack Circular Emblem (palm tree / waves)`  [AMBIGUOUS]
  frontend/public/tanstack-word-logo-white.svg · relation: conceptually_related_to
- `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` → `React Atom Orbits Shape`  [AMBIGUOUS]
  frontend/src/logo.svg · relation: conceptually_related_to

## Knowledge Gaps
- **21 isolated node(s):** `github.com/kingsukhoi/qbitorrent-panel`, `graphify explain`, `graphify path`, `graphify section`, `App Root Element (#app div)` (+16 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 247 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `executionContext` connect `executionContext` to `.marshalNBoolean2bool`, `.childFields___Type`, `.childFields___InputValue`, `._File`, `.fieldContext_Mutation_createCategory`, `exec.go`, `ComplexityRoot`, `context.Context`, `.childFields___Field`, `models_gen.go`, `models_gen.go`, `github.com/99designs/gqlgen/graphql.CollectedField`, `Resolver`, `.marshalNString2string`, `github.com/99designs/gqlgen/graphql.Marshaler`, `PauseTorrentsArgs`, `newExecutionContext`, `.___Directive`, `SyncAPIResults`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **What connects `github.com/kingsukhoi/qbitorrent-panel`, `graphify explain`, `graphify path` to the rest of the system?**
  _21 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `.childFields___InputValue` be split into smaller, more focused modules?**
  _Cohesion score 0.14166666666666666 - nodes in this community are weakly interconnected._
- **Why does `Login()` connect `config.go` to `Go Package Imports`, `qBittorrent API Client`, `client.go`, `context.Context`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05263157894736842 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `TanStack Brand` and `TanStack Circular Emblem (palm tree / waves)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` and `React Atom Orbits Shape`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._