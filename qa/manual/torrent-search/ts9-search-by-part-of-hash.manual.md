---
title: Searching by part of a torrent's hash finds that torrent
featureId: torrent-search
scenarioId: desktop-search
description: null
preconditions: The panel is opened on a desktop screen. The first working server
  (http://localhost:18081) has two stopped torrents without a category, one
  whose name contains "alpha" and one whose name contains "bravo". The first 12
  characters of the alpha torrent's info hash are known, and the bravo torrent's
  hash does not contain them.
steps:
  - stepId: fed5d24e
    kind: action
    text: Open the panel's Torrents page.
  - stepId: 53638d86
    kind: action
    text: Type the first 12 characters of the alpha torrent's hash into the Search
      torrents box and wait until the list updates.
  - stepId: 337a5af2
    kind: verify
    text: The list shows the alpha torrent and not the bravo torrent.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: c22a1c16-f05a-4098-a3f4-e88e92541bce
  updatedAt: 2026-12-29T16:57:08.203Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# Searching by part of a torrent's hash finds that torrent

## Preconditions

The panel is opened on a desktop screen. The first working server (http://localhost:18081) has two stopped torrents without a category, one whose name contains "alpha" and one whose name contains "bravo". The first 12 characters of the alpha torrent's info hash are known, and the bravo torrent's hash does not contain them.

## Steps

1. Open the panel's Torrents page.

2. Type the first 12 characters of the alpha torrent's hash into the Search torrents box and wait until the list updates.

3. **Verify** The list shows the alpha torrent and not the bravo torrent.

<!-- qure:generated:end -->
