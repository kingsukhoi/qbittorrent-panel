---
title: On a phone typing a search in the filters drawer keeps it open and
  narrows the list
featureId: torrent-search
scenarioId: phone-search
description: null
preconditions: The panel is opened on a phone screen. The first working server
  (http://localhost:18081) has two stopped torrents without a category, one
  whose name contains "alpha" and one whose name contains "bravo". No search or
  filter is active.
steps:
  - stepId: 502eefad
    kind: action
    text: Open the panel's Torrents page.
  - stepId: c12a825f
    kind: verify
    text: The toolbar has no search box.
  - stepId: 415fc5b2
    kind: action
    text: Tap the menu button.
  - stepId: c357b256
    kind: verify
    text: The menu drawer slides in with the Search torrents box above the
      Categories filter.
  - stepId: "41319561"
    kind: verify
    text: The drawer's top bar holds only a close button, and a Filters heading with
      a Clear button at its right end sits between the Views links and the
      Search torrents box.
  - stepId: bd1eeb23
    kind: action
    text: Type "alpha" into the Search torrents box and wait two seconds.
  - stepId: 6be05a96
    kind: verify
    text: The menu drawer is still open and the search box still holds "alpha".
  - stepId: fcec2432
    kind: verify
    text: The list behind the drawer already shows the alpha torrent and not the
      bravo torrent.
  - stepId: 4df2d47a
    kind: action
    text: Close the menu drawer.
  - stepId: d8a2656b
    kind: verify
    text: The list shows the alpha torrent and not the bravo torrent.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 47de3859-a3b9-4855-8262-f66a9c89b407
  updatedAt: 2026-12-29T18:32:43.996Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# On a phone typing a search in the filters drawer keeps it open and narrows the list

## Preconditions

The panel is opened on a phone screen. The first working server (http://localhost:18081) has two stopped torrents without a category, one whose name contains "alpha" and one whose name contains "bravo". No search or filter is active.

## Steps

1. Open the panel's Torrents page.

2. **Verify** The toolbar has no search box.

3. Tap the menu button.

4. **Verify** The menu drawer slides in with the Search torrents box above the Categories filter.

5. **Verify** The drawer's top bar holds only a close button, and a Filters heading with a Clear button at its right end sits between the Views links and the Search torrents box.

6. Type "alpha" into the Search torrents box and wait two seconds.

7. **Verify** The menu drawer is still open and the search box still holds "alpha".

8. **Verify** The list behind the drawer already shows the alpha torrent and not the bravo torrent.

9. Close the menu drawer.

10. **Verify** The list shows the alpha torrent and not the bravo torrent.

<!-- qure:generated:end -->
