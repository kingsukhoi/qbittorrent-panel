# Graph Report - qbittorrent-panel  (2026-11-30)

## Corpus Check
- 78 files · ~50,620 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 4, .graphqls 4, .http 2)

## Summary
- 1185 nodes · 3854 edges · 74 communities (43 shown, 31 thin omitted)
- Extraction: 81% EXTRACTED · 19% INFERRED · 0% AMBIGUOUS · INFERRED: 737 edges (avg confidence: 0.85)
- Token cost: 276,384 input · 289,117 output

## Graph Freshness
- Built from commit: `7275a473`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Sidebar.tsx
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
- devDependencies
- exec.go
- types.ts
- QueryResolver
- App.tsx
- Frontend accessibility & modern-web fixes — Plan
- Graphify Usage Rules
- qbittorrent-panel — Frontend
- qbittorrent-panel — Frontend
- executionContext
- index.html Entry Point
- Frontend NPM Scripts
- overrides
- PWA Manifest
- TanStack Brand Assets
- github.com/vektah/gqlparser/v2/ast.SelectionSet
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
- PauseTorrentsArgs
- echo.go
- TorrentTable.tsx
- ._CreateCategoryResult_Success
- newExecutionContext
- config.go
- SyncAPIResults
- HealthCheck
- ._PauseTorrentsResults_Success
- ._ResumeTorrentsResults_Success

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
- `RssPanel()` --calls--> `ConfirmDialog()`  [EXTRACTED]
  frontend/src/components/RssPanel.tsx → frontend/src/components/ConfirmDialog.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Scoped Graph Lookup Commands** — claude_graphify_query, claude_graphify_path, claude_graphify_explain, claude_graphify_section [EXTRACTED 1.00]

## Communities (74 total, 31 thin omitted)

### Community 1 - "Sidebar.tsx"
Cohesion: 0.30
Nodes (9): ConfirmDialogProps, CreateCategoryModal(), CreateCategoryModalProps, FilterItem(), SectionHeader(), Sidebar(), useCreateCategory(), useTorrents() (+1 more)

### Community 3 - "with"
Cohesion: 0.05
Nodes (37): cancel-in-progress, group, REPO, jobs, rebase, name, on, push (+29 more)

### Community 4 - "torrentInfo.go"
Cohesion: 0.25
Nodes (6): printJson(), printTable(), PrintTorrentInfo(), TorrentInfo, Common, JSONTime

### Community 5 - "dependencies"
Cohesion: 0.10
Nodes (21): dependencies, graphql@^17.1.0, graphql-request@^7.4.0, @headlessui/react@^2.2.10, linkify-react@^4.4.0, linkifyjs@^4.4.0, lucide-react@^1.77.0, react@^19.3.1 (+13 more)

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
Cohesion: 0.15
Nodes (4): MutationResolver, mutationResolver, RssRuleInput, rssClient()

### Community 14 - "Dependabot Config"
Cohesion: 0.09
Nodes (21): default-days, semver-major-days, semver-minor-days, semver-patch-days, applies-to, patterns, applies-to, patterns (+13 more)

### Community 16 - "MustGetConfig"
Cohesion: 0.13
Nodes (8): Globals, ListAbandonedTorrents, ListCmd, SyncCategoriesCmd, MustGetConfig(), GetAllCategories(), TorrentUpload(), Category

### Community 17 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+10 more)

### Community 19 - "devDependencies"
Cohesion: 0.11
Nodes (19): devDependencies, babel-plugin-react-compiler@^1.0.0, @biomejs/biome@2.6.8, jsdom@^31.0.1, @testing-library/dom@^10.4.2, @types/node@^26.6.6, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+11 more)

### Community 20 - "exec.go"
Cohesion: 0.10
Nodes (6): ComplexityRoot, DirectiveRoot, TorrentSyncAPIArgs, UnmarshalCreateCategoryArgs(), UnmarshalRssRuleInput(), UnmarshalTorrentSyncApiArgs()

### Community 21 - "types.ts"
Cohesion: 0.17
Nodes (17): ConfirmDialog(), emptyRule, RssRuleEditor(), RssRuleEditorProps, toInput(), useRemoveRssRule(), useRssMatchingArticles(), useSetRssRule() (+9 more)

### Community 22 - "QueryResolver"
Cohesion: 0.13
Nodes (6): QueryResolver, queryResolver, RssMatch, RssRule, RssSettings, rssClients()

### Community 23 - "App.tsx"
Cohesion: 0.14
Nodes (14): App(), QBittorrentPanel(), TorrentsVariables, queryClient, indexRoute, rootElement, rootRoute, router (+6 more)

### Community 24 - "Frontend accessibility & modern-web fixes — Plan"
Cohesion: 0.11
Nodes (17): Constraints, Frontend accessibility & modern-web fixes — Plan, Out of scope, Phase 1 — Dialogs, Phase 2 — Torrent table, Phase 3 — Progress bar, Phase 4 — Forms, Phase 5 — Details panel tabs (not guide-backed) (+9 more)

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
Nodes (12): react-dom@^19.3.1, @tanstack/react-devtools@^0.10.15, @testing-library/react@^16.3.3, engines, node, name, packageManager, private (+4 more)

### Community 38 - "models_gen.go"
Cohesion: 0.33
Nodes (4): ResumeTorrentInfo, ResumeTorrentsArgs, UnmarshalResumeTorrentInfo(), UnmarshalResumeTorrentsArgs()

### Community 39 - "models_gen.go"
Cohesion: 0.14
Nodes (13): Category, CreateCategoryArgs, DeleteTorrentInfo, DeleteTorrentsArgs, File, Mutation, Query, RssArticle (+5 more)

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
Cohesion: 0.29
Nodes (11): ADD_RSS_FEED, GET_RSS_FEEDS, GET_RSS_MATCHING_ARTICLES, GET_RSS_RULES, GET_RSS_SETTINGS, MARK_RSS_READ, REFRESH_RSS_FEED, REMOVE_RSS_FEED (+3 more)

### Community 48 - "useTorrentMutations.ts"
Cohesion: 0.16
Nodes (17): DeleteConfirmModal(), DeleteConfirmModalProps, DeleteConfirmModal, Toolbar(), UploadTorrentModal, CreateCategoryArgs, DeleteArgs, MutationArgs (+9 more)

### Community 52 - "RssPanel.tsx"
Cohesion: 0.19
Nodes (18): AddRssFeedModal(), AddRssFeedModalProps, FeedRow(), formatDate(), RssPanel(), Tab, useAddRssFeed(), useMarkRssRead() (+10 more)

### Community 54 - "UploadTorrentModal.tsx"
Cohesion: 0.29
Nodes (7): UploadTorrentModal(), UploadTorrentModalProps, useCategories(), getApiUrl(), graphqlClient, GET_CATEGORIES, GET_TORRENT_TRACKERS

### Community 59 - "PauseTorrentsArgs"
Cohesion: 0.33
Nodes (4): PauseTorrentInfo, PauseTorrentsArgs, UnmarshalPauseTorrentInfo(), UnmarshalPauseTorrentsArgs()

### Community 60 - "echo.go"
Cohesion: 0.20
Nodes (4): main(), NewEchoHandler(), pathExist(), NewGraphqlHandler()

### Community 62 - "TorrentTable.tsx"
Cohesion: 0.18
Nodes (17): DetailsPanel(), formatBytes(), Tab, TABS, ProgressBar(), ProgressBarProps, columnHelper, columns (+9 more)

### Community 66 - "config.go"
Cohesion: 0.29
Nodes (5): Config, Env, QbLogin, NewExecutableSchema(), Login()

## Ambiguous Edges - Review These
- `TanStack Brand` → `TanStack Circular Emblem (palm tree / waves)`  [AMBIGUOUS]
  frontend/public/tanstack-word-logo-white.svg · relation: conceptually_related_to
- `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` → `React Atom Orbits Shape`  [AMBIGUOUS]
  frontend/src/logo.svg · relation: conceptually_related_to

## Knowledge Gaps
- **21 isolated node(s):** `github.com/kingsukhoi/qbitorrent-panel`, `graphify explain`, `graphify path`, `graphify section`, `App Root Element (#app div)` (+16 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 262 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **31 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `executionContext` connect `executionContext` to `.marshalNBoolean2bool`, `.childFields___InputValue`, `._File`, `.fieldContext_Mutation_createCategory`, `exec.go`, `context.Context`, `github.com/vektah/gqlparser/v2/ast.SelectionSet`, `models_gen.go`, `models_gen.go`, `github.com/99designs/gqlgen/graphql.CollectedField`, `Resolver`, `.marshalNString2string`, `.___Type`, `._RssSettings`, `.marshalOString2ᚖstring`, `github.com/99designs/gqlgen/graphql.Marshaler`, `.___Field`, `.___Schema`, `PauseTorrentsArgs`, `._Category`, `._CreateCategoryResult_Success`, `newExecutionContext`, `.___Directive`, `.___EnumValue`, `SyncAPIResults`, `.fieldContext_Mutation_pauseTorrents`, `._PauseTorrentsResults_Success`, `._ResumeTorrentsResults_Success`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **What connects `github.com/kingsukhoi/qbitorrent-panel`, `graphify explain`, `graphify path` to the rest of the system?**
  _21 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `.marshalNBoolean2bool` be split into smaller, more focused modules?**
  _Cohesion score 0.09411764705882353 - nodes in this community are weakly interconnected._
- **Why does `Login()` connect `config.go` to `Go Package Imports`, `qBittorrent API Client`, `client.go`, `context.Context`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `.childFields___InputValue` be split into smaller, more focused modules?**
  _Cohesion score 0.14166666666666666 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `TanStack Brand` and `TanStack Circular Emblem (palm tree / waves)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` and `React Atom Orbits Shape`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._