# Graph Report - qbittorrent-panel  (2026-11-30)

## Corpus Check
- 77 files · ~49,913 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 4, .graphqls 4, .http 2)

## Summary
- 1199 nodes · 3931 edges · 62 communities (38 shown, 24 thin omitted)
- Extraction: 81% EXTRACTED · 19% INFERRED · 0% AMBIGUOUS · INFERRED: 752 edges (avg confidence: 0.85)
- Token cost: 276,384 input · 289,117 output

## Graph Freshness
- Built from commit: `0eac1cc8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- types.ts
- DetailsPanel.tsx
- with
- with
- gqlgen Codegen Config
- biome.json
- Container Build Workflow
- Go Package Imports
- Client
- Biome Lint/Format Config
- MutationResolver
- Dependabot Config
- devDependencies
- TypeScript Config
- App.tsx
- main.tsx
- Sidebar.tsx
- UploadTorrentModal.tsx
- QueryResolver
- App.tsx
- Graphify Usage Rules
- ._PauseTorrentsResults_Success
- ._ResumeTorrentsResults_Success
- context.Context
- TorrentTable.tsx
- executionContext
- Frontend NPM Scripts
- overrides
- PWA Manifest
- TanStack Brand Assets
- package.json
- React Scaffold SVG Logo
- React Icon 192px
- React Icon 512px
- Go Module Root
- vite.config.ts
- useRss.ts
- useTorrentMutations.ts
- RssPanel.tsx
- .marshalNBoolean2bool
- config.go
- TorrentTable.tsx
- newExecutionContext
- client.go
- github.com/vektah/gqlparser/v2/ast.SelectionSet

## God Nodes (most connected - your core abstractions)
1. `executionContext` - 436 edges
2. `Client` - 36 edges
3. `RssPanel()` - 18 edges
4. `compilerOptions` - 17 edges
5. `react` - 14 edges
6. `DetailsPanel()` - 14 edges
7. `MutationResolver` - 14 edges
8. `RssRuleEditor()` - 13 edges
9. `mutationResolver` - 13 edges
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
- `QBittorrentPanel()` --calls--> `DetailsPanel()`  [EXTRACTED]
  frontend/src/App.tsx → frontend/src/components/DetailsPanel.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Scoped Graph Lookup Commands** — claude_graphify_query, claude_graphify_path, claude_graphify_explain, claude_graphify_section [EXTRACTED 1.00]

## Communities (62 total, 24 thin omitted)

### Community 1 - "types.ts"
Cohesion: 0.20
Nodes (9): ConfirmDialog(), ConfirmDialogProps, emptyRule, RssRuleEditor(), toInput(), useCategories(), useRemoveRssRule(), useRssMatchingArticles() (+1 more)

### Community 2 - "DetailsPanel.tsx"
Cohesion: 0.16
Nodes (14): DetailsPanel(), handleTabKeyDown(), panelId(), renderTabBar(), renderTabContent(), tabClass(), tabId(), formatBytes() (+6 more)

### Community 3 - "with"
Cohesion: 0.05
Nodes (37): cancel-in-progress, group, REPO, jobs, rebase, name, on, push (+29 more)

### Community 5 - "with"
Cohesion: 0.10
Nodes (21): dependencies, graphql@^17.1.0, graphql-request@^7.4.0, @headlessui/react@^2.2.10, linkify-react@^4.4.0, linkifyjs@^4.4.0, lucide-react@^1.82.0, react@^19.3.1 (+13 more)

### Community 6 - "gqlgen Codegen Config"
Cohesion: 0.06
Nodes (31): autobind, call_argument_directives_with_null, exec, filename, layout, package, Files, Trackers (+23 more)

### Community 7 - "biome.json"
Cohesion: 0.25
Nodes (8): Frontend README (TanStack Starter), Biome Linting And Formatting, Demo Files Convention, Tailwind CSS Styling, TanStack React Query, TanStack Router, TanStack Store (State Management), Vitest Testing

### Community 8 - "Container Build Workflow"
Cohesion: 0.06
Nodes (30): concurrency, permissions, runs-on, steps, cancel-in-progress, group, jobs, build (+22 more)

### Community 10 - "Client"
Cohesion: 0.06
Nodes (16): printJson(), printTable(), PrintTorrentInfo(), flattenRssItems(), Client, ClientRegistry, Common, JSONTime (+8 more)

### Community 11 - "Biome Lint/Format Config"
Cohesion: 0.08
Nodes (23): source, assist, actions, files, ignoreUnknown, includes, formatter, enabled (+15 more)

### Community 13 - "MutationResolver"
Cohesion: 0.06
Nodes (19): ComplexityRoot, CreateCategoryArgs, DeleteTorrentInfo, DeleteTorrentsArgs, MutationResolver, PauseTorrentInfo, PauseTorrentsArgs, ResumeTorrentInfo (+11 more)

### Community 14 - "Dependabot Config"
Cohesion: 0.09
Nodes (21): default-days, semver-major-days, semver-minor-days, semver-patch-days, applies-to, patterns, applies-to, patterns (+13 more)

### Community 16 - "devDependencies"
Cohesion: 0.21
Nodes (7): Globals, ListAbandonedTorrents, ListCmd, SyncCategoriesCmd, GetAllCategories(), TorrentUpload(), Category

### Community 17 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+10 more)

### Community 18 - "App.tsx"
Cohesion: 0.14
Nodes (13): App(), QBittorrentPanel(), TorrentTable(), queryClient, indexRoute, rootElement, rootRoute, router (+5 more)

### Community 19 - "main.tsx"
Cohesion: 0.11
Nodes (19): devDependencies, babel-plugin-react-compiler@^1.0.0, @biomejs/biome@2.6.9, jsdom@^31.0.1, @testing-library/dom@^10.4.2, @types/node@^26.6.11, @types/react@^19.3.3, @types/react-dom@^19.3.0 (+11 more)

### Community 20 - "Sidebar.tsx"
Cohesion: 0.07
Nodes (11): DirectiveRoot, File, Mutation, Query, ResolverRoot, RssArticle, RssFeed, TorrentResolver (+3 more)

### Community 21 - "UploadTorrentModal.tsx"
Cohesion: 0.17
Nodes (7): UploadTorrentModal(), handleSubmit(), UploadTorrentModalProps, getApiUrl(), graphqlClient, GET_CATEGORIES, Category

### Community 22 - "QueryResolver"
Cohesion: 0.07
Nodes (11): Category, QueryResolver, RssMatch, RssRule, RssSettings, SyncAPIResults, Torrent, TorrentSyncAPIArgs (+3 more)

### Community 23 - "App.tsx"
Cohesion: 0.20
Nodes (15): CreateCategoryModal(), CreateCategoryModalProps, FilterItem(), SectionHeader(), Sidebar(), clearFilters(), filterContent(), torrentFilters() (+7 more)

### Community 25 - "Graphify Usage Rules"
Cohesion: 0.21
Nodes (9): graphify-out/graph.json, GRAPH_REPORT.md, graphify, graphify explain, graphify path, graphify query, graphify section, graphify update (+1 more)

### Community 26 - "._PauseTorrentsResults_Success"
Cohesion: 0.29
Nodes (6): Dev workflow, GraphQL schema, Key files, qbittorrent-panel — Frontend, Rules, Stack

### Community 27 - "._ResumeTorrentsResults_Success"
Cohesion: 0.29
Nodes (6): Dev workflow, GraphQL schema, Key files, qbittorrent-panel — Frontend, Rules, Stack

### Community 29 - "TorrentTable.tsx"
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

### Community 41 - "React Scaffold SVG Logo"
Cohesion: 0.83
Nodes (4): Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island), logo.svg (React atom logo with center emblem), React Atom Orbits Shape, React Brand Color #61DAFB

### Community 42 - "React Icon 192px"
Cohesion: 0.67
Nodes (3): PWA / App Icon (192px), React (library brand), React Logo (logo192.png)

### Community 43 - "React Icon 512px"
Cohesion: 0.67
Nodes (3): PWA / Web App Manifest Icon, React (framework), React Logo (512px)

### Community 46 - "vite.config.ts"
Cohesion: 0.15
Nodes (10): @tailwindcss/vite@^4.3.5, @rolldown/plugin-babel@^0.3.2, @tanstack/devtools-vite@^0.8.7, vite@^8.4.0, @vitejs/plugin-react@^6.3.0, @rolldown/plugin-babel, @tailwindcss/vite, @tanstack/devtools-vite (+2 more)

### Community 47 - "useRss.ts"
Cohesion: 0.17
Nodes (19): RssRuleEditorProps, ADD_RSS_FEED, GET_RSS_FEEDS, GET_RSS_MATCHING_ARTICLES, GET_RSS_RULES, GET_RSS_SETTINGS, MARK_RSS_READ, REFRESH_RSS_FEED (+11 more)

### Community 48 - "useTorrentMutations.ts"
Cohesion: 0.13
Nodes (18): DeleteConfirmModal(), handleClose(), handleConfirm(), DeleteConfirmModalProps, DeleteConfirmModal, Toolbar(), UploadTorrentModal, CreateCategoryArgs (+10 more)

### Community 52 - "RssPanel.tsx"
Cohesion: 0.18
Nodes (14): AddRssFeedModal(), AddRssFeedModalProps, FeedRow(), RssPanel(), Tab, useAddRssFeed(), useMarkRssRead(), useRefreshRssFeed() (+6 more)

### Community 58 - ".marshalNBoolean2bool"
Cohesion: 0.14
Nodes (3): CreateCategoryResult, PauseTorrentsResults, ResumeTorrentsResults

### Community 60 - "config.go"
Cohesion: 0.15
Nodes (10): main(), Config, Env, QbLogin, MustGetConfig(), NewExecutableSchema(), Login(), NewEchoHandler() (+2 more)

### Community 62 - "TorrentTable.tsx"
Cohesion: 0.18
Nodes (14): ProgressBar(), ProgressBarProps, formatDate(), columnHelper, columns, defaultSorting, features, formatBytes() (+6 more)

## Ambiguous Edges - Review These
- `TanStack Brand` → `TanStack Circular Emblem (palm tree / waves)`  [AMBIGUOUS]
  frontend/public/tanstack-word-logo-white.svg · relation: conceptually_related_to
- `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` → `React Atom Orbits Shape`  [AMBIGUOUS]
  frontend/src/logo.svg · relation: conceptually_related_to

## Knowledge Gaps
- **21 isolated node(s):** `github.com/kingsukhoi/qbitorrent-panel`, `graphify explain`, `graphify path`, `graphify section`, `App Root Element (#app div)` (+16 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 266 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `executionContext` connect `executionContext` to `context.Context`, `.___EnumValue`, `.marshalNString2string`, `MutationResolver`, `.marshalNInt2int`, `Sidebar.tsx`, `QueryResolver`, `.marshalOString2ᚖstring`, `context.Context`, `._Query`, `._RssArticle`, `.___Field`, `github.com/99designs/gqlgen/graphql.CollectedField`, `.childFields___Type`, `github.com/99designs/gqlgen/graphql.Marshaler`, `.fieldContext_Mutation_pauseTorrents`, `._RssMatch`, `.childFields___Type`, `.marshalNBoolean2bool`, `newExecutionContext`, `.___Directive`, `github.com/vektah/gqlparser/v2/ast.SelectionSet`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **What connects `github.com/kingsukhoi/qbitorrent-panel`, `graphify explain`, `graphify path` to the rest of the system?**
  _21 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05263157894736842 - nodes in this community are weakly interconnected._
- **Why does `Login()` connect `config.go` to `Go Package Imports`, `Client`, `context.Context`, `client.go`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `TanStack Brand` and `TanStack Circular Emblem (palm tree / waves)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` and `React Atom Orbits Shape`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._