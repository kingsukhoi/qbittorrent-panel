---
title: Going back to all servers after choosing the unavailable one shows the
  torrents again
featureId: unavailable-servers
scenarioId: one-server-down
description: null
preconditions: "The panel manages three servers: two working servers
  (http://localhost:18081 and http://localhost:18082) and
  http://localhost:18089, where nothing answers. Each working server has one
  stopped torrent with a known name."
steps:
  - stepId: bfb315ea
    kind: action
    text: Open the panel's Torrents page.
  - stepId: c956b6dc
    kind: action
    text: In the Servers list, choose http://localhost:18089.
  - stepId: 12c4da95
    kind: verify
    text: The torrent list shows a message that server http://localhost:18089 is
      unavailable.
  - stepId: 2151fb02
    kind: action
    text: In the Servers list, choose All.
  - stepId: bd10c8fb
    kind: verify
    text: The message that no server could be loaded is gone.
  - stepId: 75c785e7
    kind: verify
    text: The torrents of both working servers are listed again.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 95e62696-6864-4592-a2ec-0d2d699640f4
  updatedAt: 2026-12-13T16:40:51.952Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# Going back to all servers after choosing the unavailable one shows the torrents again

## Preconditions

The panel manages three servers: two working servers (http://localhost:18081 and http://localhost:18082) and http://localhost:18089, where nothing answers. Each working server has one stopped torrent with a known name.

## Steps

1. Open the panel's Torrents page.

2. In the Servers list, choose http://localhost:18089.

3. **Verify** The torrent list shows a message that server http://localhost:18089 is unavailable.

4. In the Servers list, choose All.

5. **Verify** The message that no server could be loaded is gone.

6. **Verify** The torrents of both working servers are listed again.

<!-- qure:generated:end -->
