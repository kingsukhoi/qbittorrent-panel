---
title: The search box is not shown on the RSS and Server settings views
featureId: torrent-search
scenarioId: other-views
description: null
preconditions: The panel is opened on a desktop screen. The first working server
  (http://localhost:18081) has one stopped torrent.
steps:
  - stepId: ba250825
    kind: action
    text: Open the panel's Torrents page.
  - stepId: 1d1bca51
    kind: verify
    text: The Search torrents box is shown in the filter sidebar.
  - stepId: 0a6746c8
    kind: action
    text: Click RSS in the sidebar's Views.
  - stepId: 4da3ce74
    kind: verify
    text: No Search torrents box is shown anywhere on the page.
  - stepId: 40689a9c
    kind: action
    text: Click Server settings in the sidebar's Views.
  - stepId: 9a4bca39
    kind: verify
    text: No Search torrents box is shown anywhere on the page.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 695b6a2b-6373-4942-9b6c-b0f74eae15ef
  updatedAt: 2026-12-29T16:53:42.165Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# The search box is not shown on the RSS and Server settings views

## Preconditions

The panel is opened on a desktop screen. The first working server (http://localhost:18081) has one stopped torrent.

## Steps

1. Open the panel's Torrents page.

2. **Verify** The Search torrents box is shown in the filter sidebar.

3. Click RSS in the sidebar's Views.

4. **Verify** No Search torrents box is shown anywhere on the page.

5. Click Server settings in the sidebar's Views.

6. **Verify** No Search torrents box is shown anywhere on the page.

<!-- qure:generated:end -->
