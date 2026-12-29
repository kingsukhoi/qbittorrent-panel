---
title: Clear filters becomes available for a search alone and clears the search and the filters
featureId: torrent-search
scenarioId: clear-filters
description: null
preconditions: The panel is opened on a desktop screen. The first working server
  (http://localhost:18081) has a new category with one stopped torrent whose
  name contains "alpha", and one stopped torrent without a category whose name
  contains "bravo". The second working server (http://localhost:18082) has one
  stopped torrent without a category whose name contains "charlie". No search or
  filter is active.
steps:
  - stepId: e3480be9
    kind: action
    text: Open the panel's Torrents page.
  - stepId: 78e2d057
    kind: verify
    text: The Clear button in the Filters heading is grayed out.
  - stepId: 3fa46f28
    kind: verify
    text: A screen reader still reaches the grayed-out Clear button and hears it as
      unavailable.
  - stepId: b0d2f46f
    kind: action
    text: Click the grayed-out Clear button.
  - stepId: 492f141d
    kind: verify
    text: "Nothing changes: both alpha and bravo are still listed."
  - stepId: bfb6469c
    kind: action
    text: Type "alpha" into the Search torrents box and wait until the list updates.
  - stepId: 4d47368c
    kind: verify
    text: The Clear button is no longer grayed out.
  - stepId: b082a652
    kind: action
    text: Open the Categories list and choose the new category.
  - stepId: "023965e4"
    kind: action
    text: Open the Servers list and choose http://localhost:18081.
  - stepId: c5cfb1e9
    kind: verify
    text: The list shows only the alpha torrent.
  - stepId: 67eb78cc
    kind: action
    text: Click Clear filters.
  - stepId: 5b8ee380
    kind: verify
    text: The Search torrents box is empty.
  - stepId: 94b45f6f
    kind: verify
    text: The Categories filter and the Servers filter both show All again.
  - stepId: "64e95295"
    kind: verify
    text: The list shows all three torrents and the Clear button is grayed out again.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 7c931014-7920-4639-8086-bf661b8241c0
  updatedAt: 2026-12-29T17:27:19.900Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# Clear filters becomes available for a search alone and clears the search and the filters

## Preconditions

The panel is opened on a desktop screen. The first working server (http://localhost:18081) has a new category with one stopped torrent whose name contains "alpha", and one stopped torrent without a category whose name contains "bravo". The second working server (http://localhost:18082) has one stopped torrent without a category whose name contains "charlie". No search or filter is active.

## Steps

1. Open the panel's Torrents page.

2. **Verify** The Clear button in the Filters heading is grayed out.

3. **Verify** A screen reader still reaches the grayed-out Clear button and hears it as unavailable.

4. Click the grayed-out Clear button.

5. **Verify** Nothing changes: both alpha and bravo are still listed.

6. Type "alpha" into the Search torrents box and wait until the list updates.

7. **Verify** The Clear button is no longer grayed out.

8. Open the Categories list and choose the new category.

9. Open the Servers list and choose http://localhost:18081.

10. **Verify** The list shows only the alpha torrent.

11. Click Clear filters.

12. **Verify** The Search torrents box is empty.

13. **Verify** The Categories filter and the Servers filter both show All again.

14. **Verify** The list shows all three torrents and the Clear button is grayed out again.

<!-- qure:generated:end -->
