---
title: On a phone a second torrent opens its details sheet after the first was closed
featureId: native-dialogs
scenarioId: phone-details-sheet
description: null
preconditions: The panel is opened on a phone screen. The first working server
  (http://localhost:18081) has two stopped torrents.
steps:
  - stepId: 148f8870
    kind: action
    text: Open the panel's Torrents page.
  - stepId: b5d0eabd
    kind: action
    text: Tap the first torrent in the list.
  - stepId: c818c592
    kind: verify
    text: The Torrent details sheet is open and shows the first torrent's name.
  - stepId: 8d270629
    kind: action
    text: Press Esc to close the sheet.
  - stepId: 7b554284
    kind: verify
    text: The Torrent details sheet is gone.
  - stepId: 79bd7734
    kind: action
    text: Tap the second torrent in the list.
  - stepId: 38cdeb0f
    kind: verify
    text: The Torrent details sheet slides up and shows the second torrent's name.
  - stepId: 17a451a4
    kind: action
    text: Wait three seconds without touching the screen.
  - stepId: 4a1aa8ca
    kind: verify
    text: The Torrent details sheet is still open and shows the second torrent's
      name.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 8b696cec-b465-4829-9b8b-acf3b3efb300
  updatedAt: 2026-12-13T17:37:27.794Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# On a phone a second torrent opens its details sheet after the first was closed

## Preconditions

The panel is opened on a phone screen. The first working server (http://localhost:18081) has two stopped torrents.

## Steps

1. Open the panel's Torrents page.

2. Tap the first torrent in the list.

3. **Verify** The Torrent details sheet is open and shows the first torrent's name.

4. Press Esc to close the sheet.

5. **Verify** The Torrent details sheet is gone.

6. Tap the second torrent in the list.

7. **Verify** The Torrent details sheet slides up and shows the second torrent's name.

8. Wait three seconds without touching the screen.

9. **Verify** The Torrent details sheet is still open and shows the second torrent's name.

<!-- qure:generated:end -->
