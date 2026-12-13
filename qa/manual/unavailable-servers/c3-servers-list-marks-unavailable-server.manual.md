---
title: The Servers list keeps the unavailable server with a warning instead of a count
featureId: unavailable-servers
scenarioId: one-server-down
description: null
preconditions: "The panel manages three servers: two working servers
  (http://localhost:18081 and http://localhost:18082) and
  http://localhost:18089, where nothing answers. Each working server has exactly
  one stopped torrent."
steps:
  - stepId: d29b8a89
    kind: action
    text: Open the panel's Torrents page.
  - stepId: 31dd3534
    kind: action
    text: Open the Servers list in the sidebar.
  - stepId: 9d3fb399
    kind: verify
    text: The list offers http://localhost:18089, marked as unavailable with a
      warning icon and no torrent count.
  - stepId: ab8b8dec
    kind: verify
    text: http://localhost:18081 and http://localhost:18082 are listed with a count
      of 1 and no warning icon.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 49b5b96e-06e6-463b-8124-1e1db2a6fd3a
  updatedAt: 2026-12-13T16:38:10.974Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# The Servers list keeps the unavailable server with a warning instead of a count

## Preconditions

The panel manages three servers: two working servers (http://localhost:18081 and http://localhost:18082) and http://localhost:18089, where nothing answers. Each working server has exactly one stopped torrent.

## Steps

1. Open the panel's Torrents page.

2. Open the Servers list in the sidebar.

3. **Verify** The list offers http://localhost:18089, marked as unavailable with a warning icon and no torrent count.

4. **Verify** http://localhost:18081 and http://localhost:18082 are listed with a count of 1 and no warning icon.

<!-- qure:generated:end -->
