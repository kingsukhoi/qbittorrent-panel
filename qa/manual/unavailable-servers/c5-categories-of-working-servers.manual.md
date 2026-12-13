---
title: Categories of the working servers stay available while a third server is
  unavailable
featureId: unavailable-servers
scenarioId: one-server-down
description: null
preconditions: "The panel manages three servers: two working servers
  (http://localhost:18081 and http://localhost:18082) and
  http://localhost:18089, where nothing answers. The first working server has a
  category with a unique name, the second working server has another category
  with a unique name, and each category holds one stopped torrent."
steps:
  - stepId: 1611c1ff
    kind: action
    text: Open the panel's Torrents page.
  - stepId: b13a35d1
    kind: action
    text: Open the Categories list in the sidebar.
  - stepId: a4532189
    kind: verify
    text: The list offers the first working server's category.
  - stepId: 986c6580
    kind: verify
    text: The list offers the second working server's category.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 48c07b24-566f-44d2-a932-80a3433288be
  updatedAt: 2026-12-13T16:38:10.989Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# Categories of the working servers stay available while a third server is unavailable

## Preconditions

The panel manages three servers: two working servers (http://localhost:18081 and http://localhost:18082) and http://localhost:18089, where nothing answers. The first working server has a category with a unique name, the second working server has another category with a unique name, and each category holds one stopped torrent.

## Steps

1. Open the panel's Torrents page.

2. Open the Categories list in the sidebar.

3. **Verify** The list offers the first working server's category.

4. **Verify** The list offers the second working server's category.

<!-- qure:generated:end -->
