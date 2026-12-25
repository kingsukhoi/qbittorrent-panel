---
title: The Unavailable server keeps a marked column with empty cells while the
  others show values
featureId: server-settings
scenarioId: unavailable-server
description: null
preconditions: "Both working servers have qBittorrent's default Connection
  settings. The third server (http://localhost:18089) is unavailable: nothing
  answers there."
steps:
  - stepId: 8e8ff727
    kind: action
    text: Open the Server settings page from the sidebar's navigation.
  - stepId: c21e1671
    kind: verify
    text: The page shows no Failed to load error.
  - stepId: ec46adb5
    kind: verify
    text: The table has a column headed http://localhost:18089 with an unavailable
      marker.
  - stepId: 153b92bf
    kind: verify
    text: The columns of http://localhost:18081 and http://localhost:18082 have no
      unavailable marker.
  - stepId: 5983926b
    kind: verify
    text: In the Peer connection protocol row, the unavailable server's cell shows a
      dash, not a value and not not supported.
  - stepId: 3c503860
    kind: verify
    text: In the same row, both working servers' cells show TCP and μTP.
  - stepId: 8be7266c
    kind: verify
    text: The Connections limits section heading reads all match.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 711f620b-a149-4ae7-a121-3246764987d0
  updatedAt: 2026-12-17T23:29:23.705Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# The Unavailable server keeps a marked column with empty cells while the others show values

## Preconditions

Both working servers have qBittorrent's default Connection settings. The third server (http://localhost:18089) is unavailable: nothing answers there.

## Steps

1. Open the Server settings page from the sidebar's navigation.

2. **Verify** The page shows no Failed to load error.

3. **Verify** The table has a column headed http://localhost:18089 with an unavailable marker.

4. **Verify** The columns of http://localhost:18081 and http://localhost:18082 have no unavailable marker.

5. **Verify** In the Peer connection protocol row, the unavailable server's cell shows a dash, not a value and not not supported.

6. **Verify** In the same row, both working servers' cells show TCP and μTP.

7. **Verify** The Connections limits section heading reads all match.

<!-- qure:generated:end -->
