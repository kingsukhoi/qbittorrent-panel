---
title: On a phone Close details closes the sheet and the list can be used again
featureId: native-dialogs
scenarioId: phone-details-sheet
description: null
preconditions: The panel is opened on a phone screen. The first working server
  (http://localhost:18081) has one stopped torrent.
steps:
  - stepId: 53c2eb9c
    kind: action
    text: Open the panel's Torrents page.
  - stepId: 52edc39b
    kind: action
    text: Tap the torrent in the list.
  - stepId: 665772df
    kind: verify
    text: The Torrent details sheet is open.
  - stepId: 9477c30f
    kind: action
    text: Tap Close details.
  - stepId: eb93c3e1
    kind: verify
    text: The Torrent details sheet is gone within two seconds.
  - stepId: fbcca50f
    kind: verify
    text: "The torrent list can be tapped again: tapping the torrent opens its
      details sheet."
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: d473bbad-5b9d-48ee-a1e2-f06a7787bdf3
  updatedAt: 2026-12-13T17:37:27.777Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# On a phone Close details closes the sheet and the list can be used again

## Preconditions

The panel is opened on a phone screen. The first working server (http://localhost:18081) has one stopped torrent.

## Steps

1. Open the panel's Torrents page.

2. Tap the torrent in the list.

3. **Verify** The Torrent details sheet is open.

4. Tap Close details.

5. **Verify** The Torrent details sheet is gone within two seconds.

6. **Verify** The torrent list can be tapped again: tapping the torrent opens its details sheet.

<!-- qure:generated:end -->
