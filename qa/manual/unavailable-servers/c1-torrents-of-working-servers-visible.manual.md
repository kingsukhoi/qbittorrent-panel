---
title: Torrents of both working servers stay visible while a third server is
  unavailable
featureId: unavailable-servers
scenarioId: one-server-down
description: null
preconditions: "The panel manages three servers: two working servers
  (http://localhost:18081 and http://localhost:18082) and
  http://localhost:18089, where nothing answers. Each working server has one
  stopped torrent with a known name, added just before the test."
steps:
  - stepId: baf3f526
    kind: action
    text: Open the panel's Torrents page.
  - stepId: b6ba48f9
    kind: verify
    text: The torrent of the first working server is listed.
  - stepId: 0e7c33d1
    kind: verify
    text: The torrent of the second working server is listed.
  - stepId: cac0d40a
    kind: verify
    text: The page shows no "Failed to load" error.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 00d25d84-980f-4df1-9d8e-281e32343821
  updatedAt: 2026-12-13T16:38:10.938Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# Torrents of both working servers stay visible while a third server is unavailable

## Preconditions

The panel manages three servers: two working servers (http://localhost:18081 and http://localhost:18082) and http://localhost:18089, where nothing answers. Each working server has one stopped torrent with a known name, added just before the test.

## Steps

1. Open the panel's Torrents page.

2. **Verify** The torrent of the first working server is listed.

3. **Verify** The torrent of the second working server is listed.

4. **Verify** The page shows no "Failed to load" error.

<!-- qure:generated:end -->
