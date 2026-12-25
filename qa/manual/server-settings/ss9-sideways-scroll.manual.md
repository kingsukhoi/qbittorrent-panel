---
title: A narrow window scrolls the table sideways inside its area and never the page
featureId: server-settings
scenarioId: page-layout
description: null
preconditions: The browser window is 900 pixels wide and 800 high. The panel
  manages two working servers and one unavailable server, so the table has three
  server columns.
steps:
  - stepId: af421c78
    kind: action
    text: Open the Server settings page from the sidebar's navigation.
  - stepId: 6700c9af
    kind: verify
    text: The table area is wider inside than it is on screen, so it can scroll
      sideways.
  - stepId: 0a37f218
    kind: verify
    text: The page as a whole cannot scroll sideways.
  - stepId: db1aa143
    kind: action
    text: Scroll the table area sideways to its right end.
  - stepId: 2ddf3b92
    kind: verify
    text: The http://localhost:18089 column header is visible.
  - stepId: dc40c322
    kind: verify
    text: The setting names stay visible at the left of the table area.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 649abe87-0765-4caf-b4f9-b17f31468704
  updatedAt: 2026-12-17T23:29:23.719Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# A narrow window scrolls the table sideways inside its area and never the page

## Preconditions

The browser window is 900 pixels wide and 800 high. The panel manages two working servers and one unavailable server, so the table has three server columns.

## Steps

1. Open the Server settings page from the sidebar's navigation.

2. **Verify** The table area is wider inside than it is on screen, so it can scroll sideways.

3. **Verify** The page as a whole cannot scroll sideways.

4. Scroll the table area sideways to its right end.

5. **Verify** The http://localhost:18089 column header is visible.

6. **Verify** The setting names stay visible at the left of the table area.

<!-- qure:generated:end -->
