---
title: Resume in the toolbar on the Server settings page does not start a
  torrent selected earlier
featureId: server-settings
scenarioId: page-layout
description: null
preconditions: The first working server (http://localhost:18081) has one stopped
  torrent, and the second has none.
steps:
  - stepId: 6cae12c2
    kind: action
    text: Open the panel's Torrents page.
  - stepId: db37cc31
    kind: action
    text: Click the stopped torrent in the list to select it.
  - stepId: 0df9c030
    kind: action
    text: Click Server settings in the sidebar's navigation.
  - stepId: 0d48485e
    kind: action
    text: Click Resume in the toolbar, if it is shown.
  - stepId: a033211a
    kind: verify
    text: The torrent is still stopped on http://localhost:18081 a few seconds later.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: f5ac8016-dcbf-4454-a9bf-1893c11d5278
  updatedAt: 2026-12-17T23:42:01.350Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# Resume in the toolbar on the Server settings page does not start a torrent selected earlier

## Preconditions

The first working server (http://localhost:18081) has one stopped torrent, and the second has none.

## Steps

1. Open the panel's Torrents page.

2. Click the stopped torrent in the list to select it.

3. Click Server settings in the sidebar's navigation.

4. Click Resume in the toolbar, if it is shown.

5. **Verify** The torrent is still stopped on http://localhost:18081 a few seconds later.

<!-- qure:generated:end -->
