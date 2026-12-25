---
title: With three working Servers, only the odd Server out is highlighted
featureId: server-settings
scenarioId: differences
description: null
preconditions: "The third panel (http://localhost:18091) manages three working
  servers: http://localhost:18081, http://localhost:18082 and the stub server
  http://localhost:18083, which reports the same settings as
  http://localhost:18082. Both real servers have qBittorrent's default
  Connection settings. Then the first server (http://localhost:18081) gets 7
  global upload slots through qBittorrent's API, while the other two report 20."
steps:
  - stepId: bc38f6d8
    kind: action
    text: Open the third panel's Server settings page from its sidebar's navigation.
  - stepId: "98031061"
    kind: verify
    text: The Connections limits section heading reads 1 differ.
  - stepId: 2869a3e8
    kind: verify
    text: In the Global maximum number of upload slots row, the cell of
      http://localhost:18081 shows 7 and is highlighted as differing.
  - stepId: 99ee1eac
    kind: verify
    text: In the same row, the cells of http://localhost:18082 and
      http://localhost:18083 show 20 and are not highlighted.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 5e5a0fc5-775b-4152-98b0-cbdeb893ab22
  updatedAt: 2026-12-17T23:42:01.316Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# With three working Servers, only the odd Server out is highlighted

## Preconditions

The third panel (http://localhost:18091) manages three working servers: http://localhost:18081, http://localhost:18082 and the stub server http://localhost:18083, which reports the same settings as http://localhost:18082. Both real servers have qBittorrent's default Connection settings. Then the first server (http://localhost:18081) gets 7 global upload slots through qBittorrent's API, while the other two report 20.

## Steps

1. Open the third panel's Server settings page from its sidebar's navigation.

2. **Verify** The Connections limits section heading reads 1 differ.

3. **Verify** In the Global maximum number of upload slots row, the cell of http://localhost:18081 shows 7 and is highlighted as differing.

4. **Verify** In the same row, the cells of http://localhost:18082 and http://localhost:18083 show 20 and are not highlighted.

<!-- qure:generated:end -->
