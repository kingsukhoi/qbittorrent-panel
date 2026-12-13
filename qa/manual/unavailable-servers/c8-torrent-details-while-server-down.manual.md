---
title: The trackers of a torrent on a working server show while another server
  is unavailable
featureId: unavailable-servers
scenarioId: one-server-down
description: null
preconditions: "The panel manages three servers: two working servers
  (http://localhost:18081 and http://localhost:18082) and
  http://localhost:18089, where nothing answers. The first working server has
  one stopped torrent whose tracker is http://tracker.example.invalid/announce."
steps:
  - stepId: 4597af92
    kind: action
    text: Open the panel's Torrents page.
  - stepId: 3ee71829
    kind: action
    text: Click the first working server's torrent in the list.
  - stepId: 1c10162d
    kind: action
    text: Open the Trackers tab of the details panel.
  - stepId: 5045f858
    kind: verify
    text: The Trackers tab lists http://tracker.example.invalid/announce.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: a43cf9f4-101f-4a4f-a33d-eb7161e5af83
  updatedAt: 2026-12-13T16:54:19.868Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# The trackers of a torrent on a working server show while another server is unavailable

## Preconditions

The panel manages three servers: two working servers (http://localhost:18081 and http://localhost:18082) and http://localhost:18089, where nothing answers. The first working server has one stopped torrent whose tracker is http://tracker.example.invalid/announce.

## Steps

1. Open the panel's Torrents page.

2. Click the first working server's torrent in the list.

3. Open the Trackers tab of the details panel.

4. **Verify** The Trackers tab lists http://tracker.example.invalid/announce.

<!-- qure:generated:end -->
