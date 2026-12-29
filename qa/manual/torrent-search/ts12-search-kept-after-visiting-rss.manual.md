---
title: The search is kept after visiting RSS and coming back to Torrents
featureId: torrent-search
scenarioId: other-views
description: null
preconditions: The panel is opened on a desktop screen. The first working server
  (http://localhost:18081) has two stopped torrents without a category, one
  whose name contains "alpha" and one whose name contains "bravo". No search or
  filter is active.
steps:
  - stepId: 76fe0e0f
    kind: action
    text: Open the panel's Torrents page.
  - stepId: 6a190b5b
    kind: action
    text: Type "alpha" into the Search torrents box and wait until the list updates.
  - stepId: d3f310a4
    kind: action
    text: Click RSS in the sidebar's Views.
  - stepId: 5a7f4da4
    kind: action
    text: Click Torrents in the sidebar's Views.
  - stepId: 17633d69
    kind: verify
    text: The Search torrents box holds "alpha" and the list shows only the alpha
      torrent.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 2b778a38-42c5-4896-a3e3-e243f32b5ee7
  updatedAt: 2026-12-29T16:57:08.258Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# The search is kept after visiting RSS and coming back to Torrents

## Preconditions

The panel is opened on a desktop screen. The first working server (http://localhost:18081) has two stopped torrents without a category, one whose name contains "alpha" and one whose name contains "bravo". No search or filter is active.

## Steps

1. Open the panel's Torrents page.

2. Type "alpha" into the Search torrents box and wait until the list updates.

3. Click RSS in the sidebar's Views.

4. Click Torrents in the sidebar's Views.

5. **Verify** The Search torrents box holds "alpha" and the list shows only the alpha torrent.

<!-- qure:generated:end -->
