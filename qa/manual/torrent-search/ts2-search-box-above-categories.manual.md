---
title: The search box sits above Categories with a visible label and is gone
  from the toolbar
featureId: torrent-search
scenarioId: desktop-search
description: null
preconditions: The panel is opened on a desktop screen. The first working server
  (http://localhost:18081) has one stopped torrent. No search or filter is
  active.
steps:
  - stepId: 913ba0cf
    kind: action
    text: Open the panel's Torrents page.
  - stepId: 96f5e4ac
    kind: verify
    text: A "Filters" heading sits below the Views links and above the search box,
      with a Clear button at its right end.
  - stepId: 6373a881
    kind: verify
    text: The filter sidebar shows a search box with the visible label "Search
      torrents" above it.
  - stepId: 2f30cdb6
    kind: verify
    text: The empty search box shows the hint "Name, hash, path…".
  - stepId: "05408841"
    kind: verify
    text: The search box is placed above the Categories filter.
  - stepId: a39699c8
    kind: verify
    text: The left and right edges of the search box line up with those of the
      Categories control.
  - stepId: c17295f2
    kind: verify
    text: The toolbar at the top of the page has no search box.
  - stepId: a9f475e8
    kind: verify
    text: The Reset sort button is the last control at the right end of the toolbar.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 86718cb7-8a82-4e75-939c-3d5d0de84479
  updatedAt: 2026-12-29T17:27:04.061Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# The search box sits above Categories with a visible label and is gone from the toolbar

## Preconditions

The panel is opened on a desktop screen. The first working server (http://localhost:18081) has one stopped torrent. No search or filter is active.

## Steps

1. Open the panel's Torrents page.

2. **Verify** A "Filters" heading sits below the Views links and above the search box, with a Clear button at its right end.

3. **Verify** The filter sidebar shows a search box with the visible label "Search torrents" above it.

4. **Verify** The empty search box shows the hint "Name, hash, path…".

5. **Verify** The search box is placed above the Categories filter.

6. **Verify** The left and right edges of the search box line up with those of the Categories control.

7. **Verify** The toolbar at the top of the page has no search box.

8. **Verify** The Reset sort button is the last control at the right end of the toolbar.

<!-- qure:generated:end -->
