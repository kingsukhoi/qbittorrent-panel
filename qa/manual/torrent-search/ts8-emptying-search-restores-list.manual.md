---
title: Emptying the search box by hand brings back the full list and hides Clear
  filters
featureId: torrent-search
scenarioId: desktop-search
description: null
preconditions: The panel is opened on a desktop screen. The first working server
  (http://localhost:18081) has two stopped torrents without a category, one
  whose name contains "alpha" and one whose name contains "bravo". No search or
  filter is active.
steps:
  - stepId: 9c8216c2
    kind: action
    text: Open the panel's Torrents page.
  - stepId: ed80fa05
    kind: action
    text: Type "alpha" into the Search torrents box and wait until the list updates.
  - stepId: b2437d4c
    kind: verify
    text: The list shows only the alpha torrent and the Clear button is not grayed
      out.
  - stepId: 14f4f11f
    kind: action
    text: Delete all text in the Search torrents box and wait until the list updates.
  - stepId: 9ad110c3
    kind: verify
    text: The list shows both torrents.
  - stepId: b5f18e49
    kind: verify
    text: The Clear button is grayed out.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 6d8b9706-0cd7-4a2a-89a2-314596ef6e02
  updatedAt: 2026-12-29T17:27:04.177Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# Emptying the search box by hand brings back the full list and hides Clear filters

## Preconditions

The panel is opened on a desktop screen. The first working server (http://localhost:18081) has two stopped torrents without a category, one whose name contains "alpha" and one whose name contains "bravo". No search or filter is active.

## Steps

1. Open the panel's Torrents page.

2. Type "alpha" into the Search torrents box and wait until the list updates.

3. **Verify** The list shows only the alpha torrent and the Clear button is not grayed out.

4. Delete all text in the Search torrents box and wait until the list updates.

5. **Verify** The list shows both torrents.

6. **Verify** The Clear button is grayed out.

<!-- qure:generated:end -->
