---
title: On a phone the details sheet stays open after a torrent is tapped
featureId: native-dialogs
scenarioId: phone-details-sheet
description: null
preconditions: The panel is opened on a phone screen. The first working server
  (http://localhost:18081) has one stopped torrent.
steps:
  - stepId: f223f23d
    kind: action
    text: Open the panel's Torrents page.
  - stepId: b5454864
    kind: action
    text: Tap the torrent in the list.
  - stepId: 05401c32
    kind: verify
    text: The Torrent details sheet slides up and shows the torrent's name.
  - stepId: 9ea585b7
    kind: action
    text: Wait three seconds without touching the screen.
  - stepId: 7ce4fac4
    kind: verify
    text: The Torrent details sheet is still open and shows the torrent's name.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: d96822a5-2ed7-4e2c-a4d5-285769ea2f6c
  updatedAt: 2026-12-13T17:37:27.750Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# On a phone the details sheet stays open after a torrent is tapped

## Preconditions

The panel is opened on a phone screen. The first working server (http://localhost:18081) has one stopped torrent.

## Steps

1. Open the panel's Torrents page.

2. Tap the torrent in the list.

3. **Verify** The Torrent details sheet slides up and shows the torrent's name.

4. Wait three seconds without touching the screen.

5. **Verify** The Torrent details sheet is still open and shows the torrent's name.

<!-- qure:generated:end -->
