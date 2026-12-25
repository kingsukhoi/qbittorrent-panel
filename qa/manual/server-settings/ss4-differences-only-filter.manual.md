---
title: The Differences only filter hides matching rows and sections, and
  unticking restores them
featureId: server-settings
scenarioId: differences
description: null
preconditions: Both working servers have qBittorrent's default Connection
  settings. Then the first working server (http://localhost:18081) gets 7 global
  upload slots through qBittorrent's API, while the second keeps 20.
steps:
  - stepId: 5f986fe3
    kind: action
    text: Open the Server settings page from the sidebar's navigation.
  - stepId: 6dd44ce3
    kind: action
    text: Tick Differences only.
  - stepId: 1f5fe053
    kind: verify
    text: The Connections limits section shows the Global maximum number of upload
      slots row.
  - stepId: 86ed0ec8
    kind: verify
    text: "The Connections limits section no longer shows the three matching rows:
      Global maximum number of connections, Maximum number of connections per
      torrent, Maximum number of upload slots per torrent."
  - stepId: 90e4ad45
    kind: verify
    text: The Listening port section shows only the Port used for incoming
      connections row.
  - stepId: 8330106c
    kind: verify
    text: The I2P, Proxy server and IP filtering sections are not shown.
  - stepId: 9db0b8bb
    kind: action
    text: Untick Differences only.
  - stepId: c43dbfc6
    kind: verify
    text: All five sections are shown again.
  - stepId: 6c6db8f6
    kind: verify
    text: The Connections limits section shows all four of its rows again.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: e583a0b4-d03e-4d64-8a2d-b86e8310c070
  updatedAt: 2026-12-17T23:29:23.650Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# The Differences only filter hides matching rows and sections, and unticking restores them

## Preconditions

Both working servers have qBittorrent's default Connection settings. Then the first working server (http://localhost:18081) gets 7 global upload slots through qBittorrent's API, while the second keeps 20.

## Steps

1. Open the Server settings page from the sidebar's navigation.

2. Tick Differences only.

3. **Verify** The Connections limits section shows the Global maximum number of upload slots row.

4. **Verify** The Connections limits section no longer shows the three matching rows: Global maximum number of connections, Maximum number of connections per torrent, Maximum number of upload slots per torrent.

5. **Verify** The Listening port section shows only the Port used for incoming connections row.

6. **Verify** The I2P, Proxy server and IP filtering sections are not shown.

7. Untick Differences only.

8. **Verify** All five sections are shown again.

9. **Verify** The Connections limits section shows all four of its rows again.

<!-- qure:generated:end -->
