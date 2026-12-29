---
title: A search that matches nothing empties the list and the filter counts
featureId: torrent-search
scenarioId: desktop-search
description: null
preconditions: The panel is opened on a desktop screen. The first working server
  (http://localhost:18081) has a new category with one stopped torrent whose
  name contains "alpha". No search or filter is active.
steps:
  - stepId: 0d1231d6
    kind: action
    text: Open the panel's Torrents page.
  - stepId: ccdbc354
    kind: action
    text: Type "zzqqxx" into the Search torrents box and wait until the list updates.
  - stepId: d93f89da
    kind: verify
    text: The list shows no torrents.
  - stepId: 1187714d
    kind: action
    text: Open the Categories list.
  - stepId: 9c39dd67
    kind: verify
    text: The Categories list reads All 0 and does not offer the new category.
  - stepId: ea80e1f2
    kind: action
    text: Close the Categories list.
  - stepId: 07ab5655
    kind: verify
    text: The Clear button is not grayed out.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 3680937a-4b90-4952-b594-7dd450dbe941
  updatedAt: 2026-12-29T17:27:04.215Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# A search that matches nothing empties the list and the filter counts

## Preconditions

The panel is opened on a desktop screen. The first working server (http://localhost:18081) has a new category with one stopped torrent whose name contains "alpha". No search or filter is active.

## Steps

1. Open the panel's Torrents page.

2. Type "zzqqxx" into the Search torrents box and wait until the list updates.

3. **Verify** The list shows no torrents.

4. Open the Categories list.

5. **Verify** The Categories list reads All 0 and does not offer the new category.

6. Close the Categories list.

7. **Verify** The Clear button is not grayed out.

<!-- qure:generated:end -->
