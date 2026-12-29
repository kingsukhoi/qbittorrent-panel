---
title: On a phone the menu button is marked while a search or filter is active
featureId: torrent-search
scenarioId: phone-search
description: null
preconditions: The panel is opened on a phone screen. The first working server
  (http://localhost:18081) has a new category with one stopped torrent whose
  name contains "alpha", and one stopped torrent without a category whose name
  contains "bravo". No search or filter is active.
steps:
  - stepId: 6aef9f93
    kind: action
    text: Open the panel's Torrents page.
  - stepId: 1eb0b584
    kind: verify
    text: The menu button in the toolbar shows a hamburger icon and no dot, and a
      screen reader hears no note that filters are active.
  - stepId: 7831103d
    kind: action
    text: Tap the menu button, type "alpha" into the Search torrents box and wait
      until the list updates.
  - stepId: 040c1c4d
    kind: verify
    text: The Clear button in the drawer's Filters heading is not grayed out.
  - stepId: 763e0c02
    kind: action
    text: Close the menu drawer.
  - stepId: da1c4629
    kind: verify
    text: The menu button shows an accent dot, and a screen reader hears a note that
      filters are active.
  - stepId: adefad4c
    kind: action
    text: Tap the menu button and tap Clear filters.
  - stepId: dac61330
    kind: verify
    text: The menu drawer closes and the list shows both torrents.
  - stepId: 3b83abb3
    kind: verify
    text: The menu button shows no dot.
  - stepId: "705e7073"
    kind: action
    text: Tap the menu button, open the Categories list and choose the new category.
  - stepId: 0cb0f851
    kind: verify
    text: The menu button shows an accent dot again.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: c6039158-85c7-47e0-ae70-7030df1edaff
  updatedAt: 2026-12-29T18:32:43.957Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# On a phone the menu button is marked while a search or filter is active

## Preconditions

The panel is opened on a phone screen. The first working server (http://localhost:18081) has a new category with one stopped torrent whose name contains "alpha", and one stopped torrent without a category whose name contains "bravo". No search or filter is active.

## Steps

1. Open the panel's Torrents page.

2. **Verify** The menu button in the toolbar shows a hamburger icon and no dot, and a screen reader hears no note that filters are active.

3. Tap the menu button, type "alpha" into the Search torrents box and wait until the list updates.

4. **Verify** The Clear button in the drawer's Filters heading is not grayed out.

5. Close the menu drawer.

6. **Verify** The menu button shows an accent dot, and a screen reader hears a note that filters are active.

7. Tap the menu button and tap Clear filters.

8. **Verify** The menu drawer closes and the list shows both torrents.

9. **Verify** The menu button shows no dot.

10. Tap the menu button, open the Categories list and choose the new category.

11. **Verify** The menu button shows an accent dot again.

<!-- qure:generated:end -->
