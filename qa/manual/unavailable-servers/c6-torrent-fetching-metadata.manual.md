---
title: A torrent still fetching its metadata does not empty the torrent list
featureId: unavailable-servers
scenarioId: metadata-pending
description: null
preconditions: "The panel manages three servers: two working servers
  (http://localhost:18081 and http://localhost:18082) and
  http://localhost:18089, where nothing answers. The first working server has
  one stopped torrent with a known name. The second working server has one
  stopped torrent added by magnet link, which has no file list yet."
steps:
  - stepId: 763d89c2
    kind: action
    text: Open the panel's Torrents page.
  - stepId: ccf859aa
    kind: verify
    text: The page shows no "Failed to load" error.
  - stepId: 01e79f74
    kind: verify
    text: The first working server's torrent is listed.
  - stepId: f5de48c3
    kind: verify
    text: The torrent added by magnet link is listed under the name given in its
      link.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 843daa94-5dad-44be-ba76-941a23f26ed9
  updatedAt: 2026-12-13T16:38:10.996Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# A torrent still fetching its metadata does not empty the torrent list

## Preconditions

The panel manages three servers: two working servers (http://localhost:18081 and http://localhost:18082) and http://localhost:18089, where nothing answers. The first working server has one stopped torrent with a known name. The second working server has one stopped torrent added by magnet link, which has no file list yet.

## Steps

1. Open the panel's Torrents page.

2. **Verify** The page shows no "Failed to load" error.

3. **Verify** The first working server's torrent is listed.

4. **Verify** The torrent added by magnet link is listed under the name given in its link.

<!-- qure:generated:end -->
