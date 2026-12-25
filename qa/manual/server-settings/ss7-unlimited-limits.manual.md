---
title: Connection and upload limits of 0 or less show as unlimited, and a limit
  of 1 shows as 1
featureId: server-settings
scenarioId: values
description: null
preconditions: Both working servers have qBittorrent's default Connection
  settings. Then, through qBittorrent's API, the first working server
  (http://localhost:18081) gets 0 for the global maximum number of connections
  and for the maximum number of connections per torrent, -1 for the global
  maximum number of upload slots and for the maximum number of upload slots per
  torrent. qBittorrent stores each of them as -1. The second working server
  (http://localhost:18082) gets 1 for all four.
steps:
  - stepId: eff65015
    kind: action
    text: Open the Server settings page from the sidebar's navigation.
  - stepId: 8424295b
    kind: verify
    text: "In the Connections limits section, the first working server's cell reads
      unlimited in all four rows: Global maximum number of connections, Maximum
      number of connections per torrent, Global maximum number of upload slots,
      Maximum number of upload slots per torrent."
  - stepId: f6f04644
    kind: verify
    text: The second working server's cell reads 1 in all four rows.
  - stepId: ea92b0d4
    kind: verify
    text: The Proxy server Port row shows 8080 for both working servers, not
      unlimited.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: c91a5bd0-a591-4616-9ac8-50849f54dd57
  updatedAt: 2026-12-17T23:29:23.692Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# Connection and upload limits of 0 or less show as unlimited, and a limit of 1 shows as 1

## Preconditions

Both working servers have qBittorrent's default Connection settings. Then, through qBittorrent's API, the first working server (http://localhost:18081) gets 0 for the global maximum number of connections and for the maximum number of connections per torrent, -1 for the global maximum number of upload slots and for the maximum number of upload slots per torrent. qBittorrent stores each of them as -1. The second working server (http://localhost:18082) gets 1 for all four.

## Steps

1. Open the Server settings page from the sidebar's navigation.

2. **Verify** In the Connections limits section, the first working server's cell reads unlimited in all four rows: Global maximum number of connections, Maximum number of connections per torrent, Global maximum number of upload slots, Maximum number of upload slots per torrent.

3. **Verify** The second working server's cell reads 1 in all four rows.

4. **Verify** The Proxy server Port row shows 8080 for both working servers, not unlimited.

<!-- qure:generated:end -->
