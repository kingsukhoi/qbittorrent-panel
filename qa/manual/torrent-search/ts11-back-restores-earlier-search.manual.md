---
title: Going back in the browser restores the earlier search
featureId: torrent-search
scenarioId: desktop-search
description: null
preconditions: The panel is opened on a desktop screen. The first working server
  (http://localhost:18081) has two stopped torrents without a category, one
  whose name contains "alpha" and one whose name contains "bravo". No search or
  filter is active.
steps:
  - stepId: b172ffc3
    kind: action
    text: Open the panel's Torrents page.
  - stepId: 97cfc554
    kind: action
    text: Choose the Servers filter http://localhost:18081.
  - stepId: fba584e8
    kind: action
    text: Type "alpha" into the Search torrents box and wait until the list updates.
  - stepId: afd1ff43
    kind: verify
    text: The list shows only the alpha torrent.
  - stepId: af07fb77
    kind: action
    text: Press the browser's Back button.
  - stepId: 9bfa395e
    kind: verify
    text: The Search torrents box is empty and the list shows both torrents.
  - stepId: 8060b0a6
    kind: action
    text: Press the browser's Forward button.
  - stepId: f3da5f40
    kind: verify
    text: The Search torrents box holds "alpha" again and the list shows only the
      alpha torrent.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 98627c82-4584-464d-9b81-990f3b065898
  updatedAt: 2026-12-29T16:57:08.239Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# Going back in the browser restores the earlier search

## Preconditions

The panel is opened on a desktop screen. The first working server (http://localhost:18081) has two stopped torrents without a category, one whose name contains "alpha" and one whose name contains "bravo". No search or filter is active.

## Steps

1. Open the panel's Torrents page.

2. Choose the Servers filter http://localhost:18081.

3. Type "alpha" into the Search torrents box and wait until the list updates.

4. **Verify** The list shows only the alpha torrent.

5. Press the browser's Back button.

6. **Verify** The Search torrents box is empty and the list shows both torrents.

7. Press the browser's Forward button.

8. **Verify** The Search torrents box holds "alpha" again and the list shows only the alpha torrent.

<!-- qure:generated:end -->
