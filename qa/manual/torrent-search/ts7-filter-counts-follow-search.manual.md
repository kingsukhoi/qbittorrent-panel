---
title: The sidebar filter counts follow the search text
featureId: torrent-search
scenarioId: desktop-search
description: null
preconditions: The panel is opened on a desktop screen. The first working server
  (http://localhost:18081) has two stopped torrents without a category whose
  names contain "alpha". The second working server (http://localhost:18082) has
  one stopped torrent without a category whose name contains "bravo". No search
  or filter is active.
steps:
  - stepId: 5b219c14
    kind: action
    text: Open the panel's Torrents page.
  - stepId: 60c11e30
    kind: action
    text: Open the Servers list.
  - stepId: 7f47e738
    kind: verify
    text: The Servers list reads All 3, http://localhost:18081 with 2 and
      http://localhost:18082 with 1.
  - stepId: 949950fb
    kind: action
    text: Close the Servers list, type "alpha" into the Search torrents box and wait
      until the list updates.
  - stepId: f4e49bac
    kind: action
    text: Open the Servers list again.
  - stepId: 0bbe5504
    kind: verify
    text: The Servers list reads All 2 and http://localhost:18081 with 2.
  - stepId: 0c00870d
    kind: verify
    text: http://localhost:18082 is not offered in the Servers list.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 95f2855a-e97f-4a74-85ae-4b5648fa7446
  updatedAt: 2026-12-29T16:57:08.170Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# The sidebar filter counts follow the search text

## Preconditions

The panel is opened on a desktop screen. The first working server (http://localhost:18081) has two stopped torrents without a category whose names contain "alpha". The second working server (http://localhost:18082) has one stopped torrent without a category whose name contains "bravo". No search or filter is active.

## Steps

1. Open the panel's Torrents page.

2. Open the Servers list.

3. **Verify** The Servers list reads All 3, http://localhost:18081 with 2 and http://localhost:18082 with 1.

4. Close the Servers list, type "alpha" into the Search torrents box and wait until the list updates.

5. Open the Servers list again.

6. **Verify** The Servers list reads All 2 and http://localhost:18081 with 2.

7. **Verify** http://localhost:18082 is not offered in the Servers list.

<!-- qure:generated:end -->
