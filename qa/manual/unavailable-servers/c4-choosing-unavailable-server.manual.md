---
title: Choosing the unavailable server shows a message in the list that it is unavailable
featureId: unavailable-servers
scenarioId: one-server-down
description: null
preconditions: "The panel manages three servers: two working servers
  (http://localhost:18081 and http://localhost:18082) and
  http://localhost:18089, where nothing answers. Each working server has one
  stopped torrent with a known name."
steps:
  - stepId: b6b4f333
    kind: action
    text: Open the panel's Torrents page.
  - stepId: e395c33c
    kind: action
    text: In the Servers list, choose http://localhost:18089.
  - stepId: 0336cca8
    kind: verify
    text: The Servers filter shows http://localhost:18089 as chosen.
  - stepId: 01c8c7da
    kind: verify
    text: The torrent list shows neither of the two working servers' torrents.
  - stepId: 1a7369cb
    kind: verify
    text: The torrent list shows a message that server http://localhost:18089 is
      unavailable.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 570efd0d-31e4-47c1-91cc-eec4f69afe96
  updatedAt: 2026-12-13T16:38:10.982Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# Choosing the unavailable server shows a message in the list that it is unavailable

## Preconditions

The panel manages three servers: two working servers (http://localhost:18081 and http://localhost:18082) and http://localhost:18089, where nothing answers. Each working server has one stopped torrent with a known name.

## Steps

1. Open the panel's Torrents page.

2. In the Servers list, choose http://localhost:18089.

3. **Verify** The Servers filter shows http://localhost:18089 as chosen.

4. **Verify** The torrent list shows neither of the two working servers' torrents.

5. **Verify** The torrent list shows a message that server http://localhost:18089 is unavailable.

<!-- qure:generated:end -->
