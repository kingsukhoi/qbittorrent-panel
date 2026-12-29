---
title: A search of only spaces counts as no search
featureId: torrent-search
scenarioId: clear-filters
description: null
preconditions: The panel is opened on a phone screen. The first working server
  (http://localhost:18081) has two stopped torrents without a category, one
  whose name contains "alpha" and one whose name contains "bravo". No search or
  filter is active.
steps:
  - stepId: 7b494d31
    kind: action
    text: Open the panel's Torrents page.
  - stepId: 057bbb65
    kind: action
    text: Tap the menu button, type three spaces into the Search torrents box and
      wait two seconds.
  - stepId: d1a1fff8
    kind: verify
    text: The list behind the drawer shows both torrents.
  - stepId: 6e8b5337
    kind: verify
    text: The Clear button in the drawer's Filters heading is grayed out.
  - stepId: 203c7d73
    kind: action
    text: Close the menu drawer.
  - stepId: f23f3003
    kind: verify
    text: The menu button shows no dot.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: f25db534-5887-4b4b-b36d-d0be6163e5b9
  updatedAt: 2026-12-29T18:32:43.916Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# A search of only spaces counts as no search

## Preconditions

The panel is opened on a phone screen. The first working server (http://localhost:18081) has two stopped torrents without a category, one whose name contains "alpha" and one whose name contains "bravo". No search or filter is active.

## Steps

1. Open the panel's Torrents page.

2. Tap the menu button, type three spaces into the Search torrents box and wait two seconds.

3. **Verify** The list behind the drawer shows both torrents.

4. **Verify** The Clear button in the drawer's Filters heading is grayed out.

5. Close the menu drawer.

6. **Verify** The menu button shows no dot.

<!-- qure:generated:end -->
