---
title: On a phone choosing a category closes the filters drawer and filters the list
featureId: native-dialogs
scenarioId: phone-filters-drawer
description: null
preconditions: The panel is opened on a phone screen. The first working server
  (http://localhost:18081) has a new category with one stopped torrent in it,
  and one stopped torrent without a category.
steps:
  - stepId: f551b33c
    kind: action
    text: Open the panel's Torrents page.
  - stepId: 786444b4
    kind: action
    text: Tap the menu button.
  - stepId: b8264909
    kind: verify
    text: The menu drawer slides in.
  - stepId: 740e92d0
    kind: action
    text: Open the Categories list and choose the new category.
  - stepId: 8ad2edd3
    kind: verify
    text: The menu drawer is gone within two seconds.
  - stepId: b4cf2e61
    kind: verify
    text: The list shows the torrent in the category and not the torrent without a
      category.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 92b0b379-986a-4cf6-bdf4-42cf3dde7076
  updatedAt: 2026-12-29T18:32:43.878Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# On a phone choosing a category closes the filters drawer and filters the list

## Preconditions

The panel is opened on a phone screen. The first working server (http://localhost:18081) has a new category with one stopped torrent in it, and one stopped torrent without a category.

## Steps

1. Open the panel's Torrents page.

2. Tap the menu button.

3. **Verify** The menu drawer slides in.

4. Open the Categories list and choose the new category.

5. **Verify** The menu drawer is gone within two seconds.

6. **Verify** The list shows the torrent in the category and not the torrent without a category.

<!-- qure:generated:end -->
