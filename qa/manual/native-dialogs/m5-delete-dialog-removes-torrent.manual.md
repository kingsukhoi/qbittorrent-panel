---
title: Deleting a torrent through the delete dialog removes it from the list
featureId: native-dialogs
scenarioId: desktop-dialogs
description: null
preconditions: The panel is opened on a desktop screen. The first working server
  (http://localhost:18081) has two stopped torrents.
steps:
  - stepId: 17be7b0a
    kind: action
    text: Open the panel's Torrents page.
  - stepId: a521be79
    kind: action
    text: Tick the checkbox of the first torrent.
  - stepId: 0f277779
    kind: action
    text: Click Delete in the toolbar.
  - stepId: 1f6abce1
    kind: verify
    text: The dialog "Delete 1 torrent?" opens and lists the first torrent.
  - stepId: "65e99776"
    kind: action
    text: Confirm the deletion in the dialog.
  - stepId: "6e247776"
    kind: verify
    text: The dialog closes.
  - stepId: 57a4797f
    kind: verify
    text: The first torrent is no longer in the list and the second torrent still is.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 4fa8e27e-525e-41f6-a6ce-1a3cf342d448
  updatedAt: 2026-12-13T17:37:27.817Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# Deleting a torrent through the delete dialog removes it from the list

## Preconditions

The panel is opened on a desktop screen. The first working server (http://localhost:18081) has two stopped torrents.

## Steps

1. Open the panel's Torrents page.

2. Tick the checkbox of the first torrent.

3. Click Delete in the toolbar.

4. **Verify** The dialog "Delete 1 torrent?" opens and lists the first torrent.

5. Confirm the deletion in the dialog.

6. **Verify** The dialog closes.

7. **Verify** The first torrent is no longer in the list and the second torrent still is.

<!-- qure:generated:end -->
