---
title: Adding a category through the add category dialog creates it on the
  chosen server
featureId: native-dialogs
scenarioId: desktop-dialogs
description: null
preconditions: The panel is opened on a desktop screen. The panel manages the
  two working servers http://localhost:18081 and http://localhost:18082, and
  each has one stopped torrent.
steps:
  - stepId: 984ef52a
    kind: action
    text: Open the panel's Torrents page.
  - stepId: 6c20772a
    kind: action
    text: Open the add category dialog.
  - stepId: 6cda9f60
    kind: action
    text: Enter a new category name, open the server list and choose
      http://localhost:18082.
  - stepId: 7cae959c
    kind: verify
    text: The server list shows above the dialog and the chosen server shows in the
      dialog.
  - stepId: 27ccf921
    kind: action
    text: Create the category.
  - stepId: 540c0edf
    kind: verify
    text: The dialog closes.
  - stepId: 6514cc53
    kind: verify
    text: The server http://localhost:18082 has the new category, and
      http://localhost:18081 does not.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 2dd39491-0499-46fa-a311-67d9610dea32
  updatedAt: 2026-12-13T17:37:27.827Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# Adding a category through the add category dialog creates it on the chosen server

## Preconditions

The panel is opened on a desktop screen. The panel manages the two working servers http://localhost:18081 and http://localhost:18082.

## Steps

1. Open the panel's Torrents page.

2. Open the add category dialog.

3. Enter a new category name, open the server list and choose http://localhost:18082.

4. **Verify** The server list shows above the dialog and the chosen server shows in the dialog.

5. Create the category.

6. **Verify** The dialog closes.

7. **Verify** The server http://localhost:18082 has the new category, and http://localhost:18081 does not.

<!-- qure:generated:end -->
