# Graph Report - qbittorrent-panel  (2026-11-30)

## Corpus Check
- 76 files · ~49,641 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 4, .graphqls 4, .http 2)

## Summary
- 1164 nodes · 3857 edges · 64 communities (38 shown, 26 thin omitted)
- Extraction: 81% EXTRACTED · 19% INFERRED · 0% AMBIGUOUS · INFERRED: 739 edges (avg confidence: 0.85)
- Token cost: 276,384 input · 289,117 output

## Graph Freshness
- Built from commit: `21398c0b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- with
- gqlgen.yml
- with
- gqlgen Codegen Config
- biome.json
- Container Build Workflow
- Go Package Imports
- qBittorrent API Client
- Biome Lint/Format Config
- MutationResolver
- Dependabot Config
- qbtPanel/main.go
- devDependencies
- TypeScript Config
- main.tsx
- main.tsx
- Sidebar.tsx
- types.ts
- torrentInfo.go
- App.tsx
- Graphify Usage Rules
- ._PauseTorrentsResults_Success
- ._ResumeTorrentsResults_Success
- UploadTorrentModal.tsx
- TorrentTable.tsx
- context.Context
- Frontend NPM Scripts
- overrides
- PWA Manifest
- TanStack Brand Assets
- engines
- React Scaffold SVG Logo
- React Icon 192px
- React Icon 512px
- flattenRssItems
- Go Module Root
- vite.config.ts
- useRss.ts
- useTorrentMutations.ts
- RssPanel.tsx
- RssRule
- UploadTorrentModal.tsx
- .GetRssPrefs
- config.go
- TorrentTable.tsx
- newExecutionContext
- SyncAPIResults
- HealthCheck

## God Nodes (most connected - your core abstractions)
1. `executionContext` - 436 edges
2. `Client` - 22 edges
3. `compilerOptions` - 17 edges
4. `RssPanel()` - 15 edges
5. `react` - 14 edges
6. `MutationResolver` - 14 edges
7. `mutationResolver` - 13 edges
8. `with` - 11 edges
9. `QueryResolver` - 11 edges
10. `SyncAPIResults` - 11 edges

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

## Communities (64 total, 26 thin omitted)

### Community 3 - "with"
Cohesion: 0.05
Nodes (37): cancel-in-progress, group, REPO, jobs, rebase, name, on, push (+29 more)

### Community 4 - "gqlgen.yml"
Cohesion: 0.25
Nodes (6): printJson(), printTable(), PrintTorrentInfo(), TorrentInfo, Common, JSONTime

### Community 5 - "with"
Cohesion: 0.11
Nodes (18): dependencies, graphql@^17.1.0, graphql-request@^7.4.0, linkify-react@^4.4.0, linkifyjs@^4.4.0, tailwindcss@^4.3.5, @tanstack/react-devtools@^0.10.15, @tanstack/react-query@^5.108.2 (+10 more)

### Community 6 - "gqlgen Codegen Config"
Cohesion: 0.06
Nodes (31): autobind, call_argument_directives_with_null, exec, filename, layout, package, Files, Trackers (+23 more)

### Community 7 - "biome.json"
Cohesion: 0.25
Nodes (8): Frontend README (TanStack Starter), Biome Linting And Formatting, Demo Files Convention, Tailwind CSS Styling, TanStack React Query, TanStack Router, TanStack Store (State Management), Vitest Testing

### Community 8 - "Container Build Workflow"
Cohesion: 0.06
Nodes (30): concurrency, permissions, runs-on, steps, cancel-in-progress, group, jobs, build (+22 more)

### Community 10 - "qBittorrent API Client"
Cohesion: 0.11
Nodes (5): Client, ClientRegistry, TorrentFile, TorrentTracker, UploadTorrentInfo

### Community 11 - "Biome Lint/Format Config"
Cohesion: 0.08
Nodes (23): source, assist, actions, files, ignoreUnknown, includes, formatter, enabled (+15 more)

### Community 13 - "MutationResolver"
Cohesion: 0.05
Nodes (22): ComplexityRoot, DeleteTorrentInfo, PauseTorrentInfo, mutationResolver, MutationResolver, UnmarshalCreateCategoryArgs(), UnmarshalDeleteTorrentInfo(), UnmarshalDeleteTorrentsArgs() (+14 more)

### Community 14 - "Dependabot Config"
Cohesion: 0.09
Nodes (21): default-days, semver-major-days, semver-minor-days, semver-patch-days, applies-to, patterns, applies-to, patterns (+13 more)

### Community 15 - "qbtPanel/main.go"
Cohesion: 0.08
Nodes (7): ResolverRoot, Resolver, torrentResolver, TorrentResolver, File, Torrent, Tracker

### Community 16 - "devDependencies"
Cohesion: 0.13
Nodes (7): Globals, ListAbandonedTorrents, ListCmd, SyncCategoriesCmd, GetAllCategories(), TorrentUpload(), Category

### Community 17 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+10 more)

### Community 18 - "main.tsx"
Cohesion: 0.15
Nodes (11): react-dom@^19.3.1, @tanstack/react-router@^1.170.46, indexRoute, rootElement, rootRoute, router, routeTree, @tanstack/react-router (+3 more)

### Community 19 - "main.tsx"
Cohesion: 0.11
Nodes (25): devDependencies, babel-plugin-react-compiler@^1.0.0, @biomejs/biome@2.6.8, jsdom@^31.0.1, @testing-library/dom@^10.4.2, @testing-library/react@^16.3.3, @types/node@^26.6.6, @types/react@^19.3.0 (+17 more)

### Community 20 - "Sidebar.tsx"
Cohesion: 0.11
Nodes (5): DirectiveRoot, Mutation, Query, RssArticle, RssFeed

### Community 21 - "types.ts"
Cohesion: 0.17
Nodes (15): DetailsPanel(), formatBytes(), Tab, TABS, TorrentsVariables, useTorrentTrackers(), graphqlClient, GET_TORRENTS (+7 more)

### Community 22 - "torrentInfo.go"
Cohesion: 0.09
Nodes (9): queryResolver, QueryResolver, UnmarshalTorrentSyncApiArgs(), Category, RssMatch, RssRule, RssSettings, TorrentSyncAPIArgs (+1 more)

### Community 23 - "App.tsx"
Cohesion: 0.25
Nodes (13): react@^19.3.1, App(), QBittorrentPanel(), CreateCategoryModal(), CreateCategoryModalProps, FilterItem(), SectionHeader(), Sidebar() (+5 more)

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

### Community 41 - "React Scaffold SVG Logo"
Cohesion: 0.83
Nodes (4): Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island), logo.svg (React atom logo with center emblem), React Atom Orbits Shape, React Brand Color #61DAFB

### Community 42 - "React Icon 192px"
Cohesion: 0.67
Nodes (3): PWA / App Icon (192px), React (library brand), React Logo (logo192.png)

### Community 43 - "React Icon 512px"
Cohesion: 0.67
Nodes (3): PWA / Web App Manifest Icon, React (framework), React Logo (512px)

### Community 44 - "flattenRssItems"
Cohesion: 0.40
Nodes (3): flattenRssItems(), RssArticle, RssFeed

### Community 46 - "vite.config.ts"
Cohesion: 0.15
Nodes (10): @tailwindcss/vite@^4.3.5, @rolldown/plugin-babel@^0.3.1, @tanstack/devtools-vite@^0.8.7, vite@^8.3.8, @vitejs/plugin-react@^6.3.0, @rolldown/plugin-babel, @tailwindcss/vite, @tanstack/devtools-vite (+2 more)

### Community 47 - "useRss.ts"
Cohesion: 0.22
Nodes (14): ADD_RSS_FEED, GET_CATEGORIES, GET_RSS_FEEDS, GET_RSS_MATCHING_ARTICLES, GET_RSS_RULES, GET_RSS_SETTINGS, GET_TORRENT_TRACKERS, MARK_RSS_READ (+6 more)

### Community 48 - "useTorrentMutations.ts"
Cohesion: 0.16
Nodes (16): DeleteConfirmModal(), DeleteConfirmModalProps, DeleteConfirmModal, Toolbar(), UploadTorrentModal, CreateCategoryArgs, DeleteArgs, MutationArgs (+8 more)

### Community 52 - "RssPanel.tsx"
Cohesion: 0.14
Nodes (26): ConfirmDialog(), ConfirmDialogProps, FeedRow(), formatDate(), RssPanel(), Tab, emptyRule, RssRuleEditor() (+18 more)

### Community 54 - "UploadTorrentModal.tsx"
Cohesion: 0.20
Nodes (11): @headlessui/react@^2.2.10, lucide-react@^1.77.0, AddRssFeedModal(), AddRssFeedModalProps, UploadTorrentModal(), UploadTorrentModalProps, useCategories(), useAddRssFeed() (+3 more)

### Community 60 - "config.go"
Cohesion: 0.11
Nodes (10): main(), Config, Env, QbLogin, MustGetConfig(), NewExecutableSchema(), Login(), NewEchoHandler() (+2 more)

### Community 62 - "TorrentTable.tsx"
Cohesion: 0.24
Nodes (11): ProgressBar(), ProgressBarProps, columnHelper, columns, defaultSorting, features, formatBytes(), formatDate() (+3 more)

## Ambiguous Edges - Review These
- `TanStack Brand` → `TanStack Circular Emblem (palm tree / waves)`  [AMBIGUOUS]
  frontend/public/tanstack-word-logo-white.svg · relation: conceptually_related_to
- `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` → `React Atom Orbits Shape`  [AMBIGUOUS]
  frontend/src/logo.svg · relation: conceptually_related_to

## Knowledge Gaps
- **21 isolated node(s):** `github.com/kingsukhoi/qbitorrent-panel`, `graphify explain`, `graphify path`, `graphify section`, `App Root Element (#app div)` (+16 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 251 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **26 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `executionContext` connect `UploadTorrentModal.tsx` to `context.Context`, `github.com/99designs/gqlgen/graphql.Marshaler`, `SyncAPIResults`, `.marshalNString2string`, `MutationResolver`, `qbtPanel/main.go`, `Sidebar.tsx`, `torrentInfo.go`, `.marshalOString2ᚖstring`, `context.Context`, `._PauseTorrentsResults_Success`, `._RssArticle`, `.___Field`, `github.com/99designs/gqlgen/graphql.CollectedField`, `.___Schema`, `github.com/99designs/gqlgen/graphql.Marshaler`, `.___EnumValue`, `.___Type`, `newExecutionContext`, `.___Directive`, `SyncAPIResults`, `github.com/vektah/gqlparser/v2/ast.SelectionSet`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **What connects `github.com/kingsukhoi/qbitorrent-panel`, `graphify explain`, `graphify path` to the rest of the system?**
  _21 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `context.Context` be split into smaller, more focused modules?**
  _Cohesion score 0.14666666666666667 - nodes in this community are weakly interconnected._
- **Why does `Login()` connect `config.go` to `Go Package Imports`, `qBittorrent API Client`, `context.Context`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `SyncAPIResults` be split into smaller, more focused modules?**
  _Cohesion score 0.09956709956709957 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `TanStack Brand` and `TanStack Circular Emblem (palm tree / waves)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` and `React Atom Orbits Shape`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._