---
title: Searching from the filter sidebar narrows the torrent list and survives a
  reload
featureId: torrent-search
scenarioId: desktop-search
description: null
preconditions: The panel is opened on a desktop screen. The first working server
  (http://localhost:18081) has two stopped torrents without a category, one
  whose name contains "alpha" and one whose name contains "bravo". No search or
  filter is active.
steps:
  - stepId: a950146b
    kind: action
    text: Open the panel's Torrents page.
  - stepId: 9e38d1fc
    kind: verify
    text: Both torrents are listed.
  - stepId: f9b91ac8
    kind: action
    text: Type "alpha" into the Search torrents box in the filter sidebar and wait
      until the list updates.
  - stepId: 39fa1bc2
    kind: verify
    text: The list shows the alpha torrent and not the bravo torrent.
  - stepId: b5e7cfa9
    kind: action
    text: Reload the page.
  - stepId: "87064908"
    kind: verify
    text: The Search torrents box still holds "alpha" and the list still shows only
      the alpha torrent.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: e5bc55da-4a53-4510-93ec-dc6c9e0152a3
  updatedAt: 2026-12-29T16:57:08.050Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# Searching from the filter sidebar narrows the torrent list and survives a reload

## Preconditions

The panel is opened on a desktop screen. The first working server (http://localhost:18081) has two stopped torrents without a category, one whose name contains "alpha" and one whose name contains "bravo". No search or filter is active.

## Steps

1. Open the panel's Torrents page.

2. **Verify** Both torrents are listed.

3. Type "alpha" into the Search torrents box in the filter sidebar and wait until the list updates.

4. **Verify** The list shows the alpha torrent and not the bravo torrent.

5. Reload the page.

6. **Verify** The Search torrents box still holds "alpha" and the list still shows only the alpha torrent.

<!-- qure:generated:end -->
