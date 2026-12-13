# Graph Report - qbittorrent-panel  (2026-12-13)

## Corpus Check
- 136 files · ~66,509 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 6, .graphqls 4, .http 2)

## Summary
- 1521 nodes · 4612 edges · 102 communities (65 shown, 37 thin omitted)
- Extraction: 83% EXTRACTED · 17% INFERRED · 0% AMBIGUOUS · INFERRED: 770 edges (avg confidence: 0.85)
- Token cost: 362,898 input · 289,117 output

## Graph Freshness
- Built from commit: `fb41672f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- dependencies
- executionContext
- qBittorrent HTTP Client
- useTorrentMutations.ts
- Rebase Workflow
- gqlgen Codegen Config
- Container Build Workflow
- types.ts
- servers.ts
- CreateCategoryResult
- devDependencies
- useRss.ts
- Biome Lint Config
- Sidebar.tsx
- qbt1
- models_gen.go
- Dependabot Config
- Mutation Resolvers
- TypeScript Config
- TorrentTable.tsx
- Frontend Agent Rules
- routes.tsx
- serverFetch.go
- stack.sh
- types.ts
- panel.e2e.yaml
- TorrentInfo
- client.go
- echo.go
- exec.go
- serverFetch_test.go
- Torrents of both working servers stay visible while a third server is unavailable
- Vite Build Tooling
- The Servers filter names the unavailable server and no working server
- PauseTorrentsArgs
- Graphify Project Rules
- graphqlClient.ts
- gqlGenerated.QueryResolver
- GQL Executable Schema
- The Servers list keeps the unavailable server with a warning instead of a count
- Choosing the unavailable server shows a message in the list that it is unavailable
- Frontend npm Scripts
- pnpm Workspace Config
- PWA Manifest
- TanStack Logo Assets
- DetailsPanel
- Original Agent Guide
- stub-server.mjs
- Categories of the working servers stay available while a third server is unavailable
- SPA HTML Entry
- Biome Ignore Feedback
- React Logo SVG
- App Icon 192
- App Icon 512
- Frontend Stack & Modal Rule
- Frontend README (TanStack Starter)
- GraphQL Schema Reference
- Go Module
- DeleteTorrentsArgs
- package.json
- A torrent still fetching its metadata does not empty the torrent list
- Domain Docs
- Issue tracker: Local Markdown
- qbittorrent-panel
- qbittorrent-panel
- triage-labels.md
- HealthCheck
- Going back to all servers after choosing the unavailable one shows the torrents again
- Report unavailable servers with partial GraphQL errors
- ._ResumeTorrentsResults_Success
- panel.stub.yaml
- Torrents of a working server show while another server never answers
- A failing file list on one server does not empty the torrent list
- The page follows a server going down and coming back while it is open
- Choosing the unavailable server never shows the working servers' torrents
- The trackers of a torrent on a working server show while another server is unavailable
- Uploading a torrent into a category works while another server is unavailable
- echo_test.go
- Resolver
- SyncAPIResults

## God Nodes (most connected - your core abstractions)
1. `executionContext` - 436 edges
2. `TorrentsPage` - 21 edges
3. `@playwright/test` - 20 edges
4. `RssPanel()` - 19 edges
5. `action()` - 18 edges
6. `verify()` - 18 edges
7. `react` - 18 edges
8. `addStoppedTorrent()` - 17 edges
9. `compilerOptions` - 17 edges
10. `test` - 17 edges

## Surprising Connections (you probably didn't know these)
- `Building preconditions` --references--> `uniqueName()`  [INFERRED]
  frontend/e2e/support/REVIEW-GUIDE.md → frontend/e2e/support/servers.ts
- `Read first` --references--> `action()`  [INFERRED]
  frontend/e2e/support/REVIEW-GUIDE.md → frontend/e2e/support/case-steps.ts
- `Read first` --references--> `verify()`  [INFERRED]
  frontend/e2e/support/REVIEW-GUIDE.md → frontend/e2e/support/case-steps.ts
- `Read first` --references--> `watchAppearance()`  [INFERRED]
  frontend/e2e/support/REVIEW-GUIDE.md → frontend/e2e/support/case-steps.ts
- `TestFetchFromEachServer_OneServerFails()` --calls--> `FetchFromEachServer()`  [INFERRED]
  pkg/helpers/serverFetch_test.go → pkg/helpers/serverFetch.go

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Scoped Graph Lookup Commands** — claude_graphify_query, claude_graphify_path, claude_graphify_explain, claude_graphify_section [EXTRACTED 1.00]
- **Frontend Contributor Rules** — frontend_agents_no_go_code_rule, frontend_agents_pnpm_build_rule, frontend_agents_pnpm_format_rule, frontend_agents_graphql_client_rule, frontend_agents_headless_ui_dialog_rule [EXTRACTED 1.00]
- **API URL Resolution Across Dev and Production** — frontend_agents_getapiurl, frontend_agents_dev_workflow, frontend_agents_same_origin_production, frontend_agents_graphql_client_rule [INFERRED 0.85]

## Communities (102 total, 37 thin omitted)

### Community 0 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, @headlessui/react@^2.2.10, linkify-react@^4.4.0, linkifyjs@^4.4.0, lucide-react@^1.87.0, react@^19.3.1, react-dom@^19.3.1, tailwindcss@^4.3.5 (+10 more)

### Community 3 - "qBittorrent HTTP Client"
Cohesion: 0.07
Nodes (12): flattenRssItems(), ClientRegistry, Common, JSONTime, RssArticle, RssFeed, RssPrefs, RssRule (+4 more)

### Community 4 - "useTorrentMutations.ts"
Cohesion: 0.13
Nodes (18): DeleteConfirmModal(), handleClose(), handleConfirm(), DeleteConfirmModalProps, DeleteConfirmModal, Toolbar(), UploadTorrentModal, CreateCategoryArgs (+10 more)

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
Cohesion: 0.10
Nodes (26): ConfirmDialog(), ConfirmDialogProps, emptyRule, RssRuleEditor(), handleTest(), RssRuleEditorProps, toInput(), useCategories() (+18 more)

### Community 9 - "servers.ts"
Cohesion: 0.09
Nodes (44): watchWorkingTorrents(), action(), capture(), run(), StuckStep, test, verify(), watchAppearance() (+36 more)

### Community 10 - "CreateCategoryResult"
Cohesion: 0.25
Nodes (3): CreateCategoryArgs, CreateCategoryResult, UnmarshalCreateCategoryArgs()

### Community 11 - "devDependencies"
Cohesion: 0.12
Nodes (16): devDependencies, babel-plugin-react-compiler@^1.0.0, @biomejs/biome@2.6.10, jsdom@^31.0.1, @playwright/test@^1.66.0, @testing-library/dom@^10.4.2, @testing-library/react@^16.3.3, @types/node@^26.6.11 (+8 more)

### Community 12 - "useRss.ts"
Cohesion: 0.11
Nodes (29): AddRssFeedModal(), AddRssFeedModalProps, InitialLoadStatus(), InitialLoadStatusProps, FeedRow(), formatDate(), RssPanel(), Tab (+21 more)

### Community 13 - "Biome Lint Config"
Cohesion: 0.08
Nodes (23): source, assist, actions, files, ignoreUnknown, includes, formatter, enabled (+15 more)

### Community 14 - "Sidebar.tsx"
Cohesion: 0.18
Nodes (17): AppLayout(), CreateCategoryModal(), CreateCategoryModalProps, FilterCombobox(), FilterOption, Sidebar(), clearFilters(), filterContent() (+9 more)

### Community 15 - "qbt1"
Cohesion: 0.13
Nodes (16): QBT_LEGAL_NOTICE, QBT_WEBUI_PORT, name, environment, image, ports, tmpfs, volumes (+8 more)

### Community 16 - "models_gen.go"
Cohesion: 0.16
Nodes (7): Mutation, Query, RssArticle, RssFeed, RssRule, RssSettings, rssClients()

### Community 17 - "Dependabot Config"
Cohesion: 0.09
Nodes (21): default-days, semver-major-days, semver-minor-days, semver-patch-days, applies-to, patterns, applies-to, patterns (+13 more)

### Community 21 - "Mutation Resolvers"
Cohesion: 0.13
Nodes (6): MutationResolver, RssMatch, RssRuleInput, mutationResolver, UnmarshalRssRuleInput(), rssClient()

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
Cohesion: 0.11
Nodes (16): @tanstack/react-query@^5.108.4, @tanstack/react-router@^1.170.46, queryClient, rootElement, indexRoute, layoutRoute, optionalString(), rootRoute (+8 more)

### Community 27 - "serverFetch.go"
Cohesion: 0.15
Nodes (9): queryResolver, torrentResolver, ServerFailure, ServerResult, CollectCategories(), FetchFromEachServer(), fetchWithTimeout(), ReportPartialFieldError() (+1 more)

### Community 28 - "stack.sh"
Cohesion: 0.48
Nodes (6): API_KEYS, down(), PORTS, stack.sh script, up(), wait_for()

### Community 29 - "types.ts"
Cohesion: 0.14
Nodes (16): formatBytes(), Tab, TABS, useIsMobile(), useTorrentTrackers(), LayoutContext, LayoutContextValue, useLayout() (+8 more)

### Community 30 - "panel.e2e.yaml"
Cohesion: 0.33
Nodes (5): endpoints, apiKey, path, env, port

### Community 31 - "TorrentInfo"
Cohesion: 0.13
Nodes (8): Globals, ListAbandonedTorrents, ListCmd, SyncCategoriesCmd, printJson(), printTable(), PrintTorrentInfo(), GetAllCategories()

### Community 33 - "echo.go"
Cohesion: 0.11
Nodes (12): main(), Config, Env, QbLogin, MustGetConfig(), NewExecutableSchema(), Login(), mountFrontend() (+4 more)

### Community 35 - "serverFetch_test.go"
Cohesion: 0.27
Nodes (14): ReportUnavailableServers(), failingServer(), fakeServer(), gqlContext(), hangingServer(), healthyServer(), TestCollectCategories_CountsServersWithNoCategories(), TestCollectCategories_SkipsUnavailableServer() (+6 more)

### Community 36 - "Torrents of both working servers stay visible while a third server is unavailable"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, Torrents of both working servers stay visible while a third server is unavailable

### Community 37 - "Vite Build Tooling"
Cohesion: 0.15
Nodes (10): @tailwindcss/vite@^4.3.5, @rolldown/plugin-babel@^0.3.2, @tanstack/devtools-vite@^0.8.7, vite@^8.4.1, @vitejs/plugin-react@^6.3.1, @rolldown/plugin-babel, @tailwindcss/vite, @tanstack/devtools-vite (+2 more)

### Community 38 - "The Servers filter names the unavailable server and no working server"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, The Servers filter names the unavailable server and no working server

### Community 39 - "PauseTorrentsArgs"
Cohesion: 0.21
Nodes (5): PauseTorrentInfo, PauseTorrentsArgs, PauseTorrentsResults, UnmarshalPauseTorrentInfo(), UnmarshalPauseTorrentsArgs()

### Community 40 - "Graphify Project Rules"
Cohesion: 0.21
Nodes (9): graphify-out/graph.json, GRAPH_REPORT.md, graphify, graphify explain, graphify path, graphify query, graphify section, graphify update (+1 more)

### Community 41 - "graphqlClient.ts"
Cohesion: 0.08
Nodes (20): vitest@^5.1.2, UploadTorrentModal(), handleSubmit(), UploadTorrentModalProps, TorrentsVariables, unavailableServers(), getApiUrl(), graphqlClient (+12 more)

### Community 44 - "The Servers list keeps the unavailable server with a warning instead of a count"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, The Servers list keeps the unavailable server with a warning instead of a count

### Community 45 - "Choosing the unavailable server shows a message in the list that it is unavailable"
Cohesion: 0.50
Nodes (3): Choosing the unavailable server shows a message in the list that it is unavailable, Preconditions, Steps

### Community 46 - "Frontend npm Scripts"
Cohesion: 0.22
Nodes (9): scripts, build, check, dev, e2e, format, lint, serve (+1 more)

### Community 47 - "pnpm Workspace Config"
Cohesion: 0.25
Nodes (7): minimumReleaseAge, onlyBuiltDependencies, overrides, seroval@>=0.2.0 <=1.4.0, seroval@<=1.4.0, seroval@<1.4.1, yaml@>=2.0.0 <2.8.3

### Community 48 - "PWA Manifest"
Cohesion: 0.25
Nodes (7): background_color, display, icons, name, short_name, start_url, theme_color

### Community 49 - "TanStack Logo Assets"
Cohesion: 0.29
Nodes (8): Striped Beach Chair, TanStack Circle Logo (Tropical Island Mark), Palm Tree, Sunset Gradient Background with Ocean Waves, TanStack Brand, TanStack Circular Emblem (palm tree / waves), TANSTACK Lettering, TanStack Wordmark Logo (White)

### Community 51 - "DetailsPanel"
Cohesion: 0.31
Nodes (6): DetailsPanel(), handleTabKeyDown(), panelId(), renderTabBar(), tabClass(), tabId()

### Community 52 - "Original Agent Guide"
Cohesion: 0.29
Nodes (6): Dev workflow, GraphQL schema, Key files, qbittorrent-panel — Frontend, Rules, Stack

### Community 53 - "stub-server.mjs"
Cohesion: 0.21
Nodes (10): CONTROL_PORT, forward(), hanging, listen(), MODES, setMode(), stopListening(), stub (+2 more)

### Community 55 - "Categories of the working servers stay available while a third server is unavailable"
Cohesion: 0.50
Nodes (3): Categories of the working servers stay available while a third server is unavailable, Preconditions, Steps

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

### Community 68 - "DeleteTorrentsArgs"
Cohesion: 0.25
Nodes (6): ComplexityRoot, DeleteTorrentInfo, DeleteTorrentsArgs, DeleteTorrentsResults, UnmarshalDeleteTorrentInfo(), UnmarshalDeleteTorrentsArgs()

### Community 69 - "package.json"
Cohesion: 0.18
Nodes (10): @types/react@^19.3.3, @types/react-dom@^19.3.0, engines, node, name, packageManager, private, type (+2 more)

### Community 71 - "A torrent still fetching its metadata does not empty the torrent list"
Cohesion: 0.50
Nodes (3): A torrent still fetching its metadata does not empty the torrent list, Preconditions, Steps

### Community 73 - "Domain Docs"
Cohesion: 0.33
Nodes (5): Before exploring, read these, Domain Docs, File structure, Flag ADR conflicts, Use the glossary's vocabulary

### Community 74 - "Issue tracker: Local Markdown"
Cohesion: 0.33
Nodes (5): Conventions, Issue tracker: Local Markdown, Wayfinding operations, When a skill says "fetch the relevant ticket", When a skill says "publish to the issue tracker"

### Community 75 - "qbittorrent-panel"
Cohesion: 0.40
Nodes (4): Dev workflow, GraphQL schema, qbittorrent-panel, Rules

### Community 82 - "Going back to all servers after choosing the unavailable one shows the torrents again"
Cohesion: 0.50
Nodes (3): Going back to all servers after choosing the unavailable one shows the torrents again, Preconditions, Steps

### Community 84 - "._ResumeTorrentsResults_Success"
Cohesion: 0.21
Nodes (5): ResumeTorrentInfo, ResumeTorrentsArgs, ResumeTorrentsResults, UnmarshalResumeTorrentInfo(), UnmarshalResumeTorrentsArgs()

### Community 85 - "panel.stub.yaml"
Cohesion: 0.33
Nodes (5): endpoints, apiKey, path, env, port

### Community 87 - "Torrents of a working server show while another server never answers"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, Torrents of a working server show while another server never answers

### Community 88 - "A failing file list on one server does not empty the torrent list"
Cohesion: 0.50
Nodes (3): A failing file list on one server does not empty the torrent list, Preconditions, Steps

### Community 89 - "The page follows a server going down and coming back while it is open"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, The page follows a server going down and coming back while it is open

### Community 90 - "Choosing the unavailable server never shows the working servers' torrents"
Cohesion: 0.50
Nodes (3): Choosing the unavailable server never shows the working servers' torrents, Preconditions, Steps

### Community 91 - "The trackers of a torrent on a working server show while another server is unavailable"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, The trackers of a torrent on a working server show while another server is unavailable

### Community 92 - "Uploading a torrent into a category works while another server is unavailable"
Cohesion: 0.50
Nodes (3): Preconditions, Steps, Uploading a torrent into a category works while another server is unavailable

### Community 93 - "echo_test.go"
Cohesion: 0.27
Nodes (5): newFrontendServer(), serve(), TestMountFrontend_ClientRouteFallsBackToIndex(), TestMountFrontend_ExistingAssetServedWithItsType(), TestMountFrontend_MissingAssetIs404()

## Ambiguous Edges - Review These
- `TanStack Brand` → `TanStack Circular Emblem (palm tree / waves)`  [AMBIGUOUS]
  frontend/public/tanstack-word-logo-white.svg · relation: conceptually_related_to
- `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` → `React Atom Orbits Shape`  [AMBIGUOUS]
  frontend/src/logo.svg · relation: conceptually_related_to

## Knowledge Gaps
- **24 isolated node(s):** `API_KEYS`, `PORTS`, `github.com/kingsukhoi/qbitorrent-panel`, `graphify explain`, `graphify path` (+19 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 399 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **37 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `executionContext` connect `executionContext` to `._File`, `CreateCategoryResult`, `.___Directive`, `.___Type`, `github.com/99designs/gqlgen/graphql.Marshaler`, `github.com/99designs/gqlgen/graphql.CollectedField`, `exec.go`, `PauseTorrentsArgs`, `GQL Executable Schema`, `._RssArticle`, `.marshalNInt2int`, `DeleteTorrentsArgs`, `context.Context`, `.___EnumValue`, `.marshalNString2string`, `._RssFeed`, `._ResumeTorrentsResults_Success`, `github.com/vektah/gqlparser/v2/ast.SelectionSet`, `.marshalOString2ᚖstring`, `Resolver`, `.___Field`, `.___Schema`, `._Category`, `._RssSettings`, `._RssMatch`, `SyncAPIResults`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **What connects `API_KEYS`, `PORTS`, `github.com/kingsukhoi/qbitorrent-panel` to the rest of the system?**
  _24 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `servers.ts` to `devDependencies`, `package.json`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `executionContext` be split into smaller, more focused modules?**
  _Cohesion score 0.057511737089201875 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `TanStack Brand` and `TanStack Circular Emblem (palm tree / waves)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Center Emblem (Combined-Shape-Copy, possibly TanStack palm-tree island)` and `React Atom Orbits Shape`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._