---
title: A search with spaces before or after the word still finds the torrent
featureId: torrent-search
scenarioId: desktop-search
description: null
preconditions: The panel is opened on a desktop screen. The first working server
  (http://localhost:18081) has two stopped torrents without a category, one
  whose name contains "alpha" and one whose name contains "bravo". The second
  working server (http://localhost:18082) has no torrents. No search or filter
  is active.
steps:
  - stepId: 04cb7274
    kind: action
    text: Open the panel's Torrents page.
  - stepId: 7f944026
    kind: action
    text: Type " alpha " (a space before and after the word) into the Search
      torrents box and wait until the list updates.
  - stepId: 10e43afb
    kind: verify
    text: The list shows the alpha torrent and not the bravo torrent.
  - stepId: bac03563
    kind: action
    text: Open the Servers list.
  - stepId: a11d21c4
    kind: verify
    text: The Servers list reads All 1 and http://localhost:18081 with 1.
  - stepId: f743b542
    kind: action
    text: Close the Servers list and reload the page.
  - stepId: 424e5d45
    kind: verify
    text: The list still shows the alpha torrent and not the bravo torrent.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 93f94ce7-3124-4ed6-9628-ce0635d828e9
  updatedAt: 2026-12-29T17:20:33.506Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# A search with spaces before or after the word still finds the torrent

## Preconditions

The panel is opened on a desktop screen. The first working server (http://localhost:18081) has two stopped torrents without a category, one whose name contains "alpha" and one whose name contains "bravo". The second working server (http://localhost:18082) has no torrents. No search or filter is active.

## Steps

1. Open the panel's Torrents page.

2. Type " alpha " (a space before and after the word) into the Search torrents box and wait until the list updates.

3. **Verify** The list shows the alpha torrent and not the bravo torrent.

4. Open the Servers list.

5. **Verify** The Servers list reads All 1 and http://localhost:18081 with 1.

6. Close the Servers list and reload the page.

7. **Verify** The list still shows the alpha torrent and not the bravo torrent.

<!-- qure:generated:end -->
