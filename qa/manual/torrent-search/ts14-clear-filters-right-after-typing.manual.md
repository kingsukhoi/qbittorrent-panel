---
title: Clear filters clicked right after typing clears the typed search
featureId: torrent-search
scenarioId: clear-filters
description: null
preconditions: The panel is opened on a desktop screen. The first working server
  (http://localhost:18081) has a new category with one stopped torrent whose
  name contains "alpha", and one stopped torrent without a category whose name
  contains "bravo". No search or filter is active.
steps:
  - stepId: 5341a785
    kind: action
    text: Open the panel's Torrents page.
  - stepId: a3582086
    kind: action
    text: Open the Categories list and choose the new category.
  - stepId: 06d0f76c
    kind: action
    text: Type "alpha" into the Search torrents box and click Clear filters at once,
      before the list updates.
  - stepId: 6fa6a4b0
    kind: action
    text: Wait one second.
  - stepId: 5f3d5771
    kind: verify
    text: The Search torrents box is empty.
  - stepId: 69ff9b66
    kind: verify
    text: The list shows both torrents and the Clear button is grayed out.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: aba570ad-f9b5-4ff2-b7a6-69ba2dac8145
  updatedAt: 2026-12-29T17:27:04.289Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# Clear filters clicked right after typing clears the typed search

## Preconditions

The panel is opened on a desktop screen. The first working server (http://localhost:18081) has a new category with one stopped torrent whose name contains "alpha", and one stopped torrent without a category whose name contains "bravo". No search or filter is active.

## Steps

1. Open the panel's Torrents page.

2. Open the Categories list and choose the new category.

3. Type "alpha" into the Search torrents box and click Clear filters at once, before the list updates.

4. Wait one second.

5. **Verify** The Search torrents box is empty.

6. **Verify** The list shows both torrents and the Clear button is grayed out.

<!-- qure:generated:end -->
