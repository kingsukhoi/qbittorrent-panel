---
title: Two settings changed on one Server make their section read "2 differ" and
  highlight both Servers' cells
featureId: server-settings
scenarioId: differences
description: null
preconditions: Both working servers have qBittorrent's default Connection
  settings. Then, through qBittorrent's API, the first working server
  (http://localhost:18081) gets a global maximum of 300 connections and 7 upload
  slots. The second (http://localhost:18082) keeps 500 and 20. The third server
  (http://localhost:18089) is unavailable.
steps:
  - stepId: 68703c75
    kind: action
    text: Open the Server settings page from the sidebar's navigation.
  - stepId: c8fb99ff
    kind: verify
    text: The Connections limits section heading reads 2 differ.
  - stepId: 83782c54
    kind: verify
    text: The Connections limits section is open.
  - stepId: 7c327957
    kind: verify
    text: In the Global maximum number of connections row, the cells of both working
      servers are highlighted as differing, showing 300 and 500.
  - stepId: a1a72568
    kind: verify
    text: In the Global maximum number of upload slots row, the cells of both
      working servers are highlighted as differing, showing 7 and 20.
  - stepId: fef4630a
    kind: verify
    text: The unavailable server's cells in both rows are not highlighted.
  - stepId: e4ee8072
    kind: verify
    text: The Maximum number of connections per torrent row, equal on both servers,
      has no highlighted cell.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 35fc3295-fbdb-46ae-84d7-09679dd7b74e
  updatedAt: 2026-12-17T23:29:23.618Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# Two settings changed on one Server make their section read "2 differ" and highlight both Servers' cells

## Preconditions

Both working servers have qBittorrent's default Connection settings. Then, through qBittorrent's API, the first working server (http://localhost:18081) gets a global maximum of 300 connections and 7 upload slots. The second (http://localhost:18082) keeps 500 and 20. The third server (http://localhost:18089) is unavailable.

## Steps

1. Open the Server settings page from the sidebar's navigation.

2. **Verify** The Connections limits section heading reads 2 differ.

3. **Verify** The Connections limits section is open.

4. **Verify** In the Global maximum number of connections row, the cells of both working servers are highlighted as differing, showing 300 and 500.

5. **Verify** In the Global maximum number of upload slots row, the cells of both working servers are highlighted as differing, showing 7 and 20.

6. **Verify** The unavailable server's cells in both rows are not highlighted.

7. **Verify** The Maximum number of connections per torrent row, equal on both servers, has no highlighted cell.

<!-- qure:generated:end -->
