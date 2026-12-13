---
title: Choosing the unavailable server never shows the working servers' torrents
featureId: unavailable-servers
scenarioId: one-server-down
description: null
preconditions: "The panel manages three servers: two working servers
  (http://localhost:18081 and http://localhost:18082) and
  http://localhost:18089, where nothing answers. Each working server has one
  stopped torrent with a known name."
steps:
  - stepId: 995c8ca0
    kind: action
    text: Open the panel's Torrents page.
  - stepId: 1ff407a0
    kind: action
    text: In the Servers list, choose http://localhost:18089.
  - stepId: e5cadd00
    kind: verify
    text: From the moment of the choice, the working servers' torrents are not
      shown, until the message that the server is unavailable appears.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 829e5858-1f48-4820-bd78-5a82e19163a2
  updatedAt: 2026-12-13T16:54:19.935Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# Choosing the unavailable server never shows the working servers' torrents

## Preconditions

The panel manages three servers: two working servers (http://localhost:18081 and http://localhost:18082) and http://localhost:18089, where nothing answers. Each working server has one stopped torrent with a known name.

## Steps

1. Open the panel's Torrents page.

2. In the Servers list, choose http://localhost:18089.

3. **Verify** From the moment of the choice, the working servers' torrents are not shown, until the message that the server is unavailable appears.

<!-- qure:generated:end -->
