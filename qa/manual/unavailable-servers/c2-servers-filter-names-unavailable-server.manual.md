---
title: The Servers filter names the unavailable server and no working server
featureId: unavailable-servers
scenarioId: one-server-down
description: null
preconditions: "The panel manages three servers: two working servers
  (http://localhost:18081 and http://localhost:18082) and
  http://localhost:18089, where nothing answers. Each working server has one
  stopped torrent."
steps:
  - stepId: 2cbec455
    kind: action
    text: Open the panel's Torrents page and look at the Servers filter in the
      sidebar.
  - stepId: "7138e038"
    kind: verify
    text: Below the Servers filter, a warning says that server
      http://localhost:18089 is unavailable.
  - stepId: ed93a2da
    kind: verify
    text: No warning names http://localhost:18081 or http://localhost:18082.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 8a8241c3-beef-406b-8e70-f37de911b953
  updatedAt: 2026-12-13T16:38:10.957Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# The Servers filter names the unavailable server and no working server

## Preconditions

The panel manages three servers: two working servers (http://localhost:18081 and http://localhost:18082) and http://localhost:18089, where nothing answers. Each working server has one stopped torrent.

## Steps

1. Open the panel's Torrents page and look at the Servers filter in the sidebar.

2. **Verify** Below the Servers filter, a warning says that server http://localhost:18089 is unavailable.

3. **Verify** No warning names http://localhost:18081 or http://localhost:18082.

<!-- qure:generated:end -->
