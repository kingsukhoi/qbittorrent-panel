---
title: Uploading a torrent into a category works while another server is unavailable
featureId: unavailable-servers
scenarioId: one-server-down
description: null
preconditions: "The panel manages three servers: two working servers
  (http://localhost:18081 and http://localhost:18082) and
  http://localhost:18089, where nothing answers. The first working server has a
  category with a unique name. A .torrent file with a unique name is ready on
  the computer."
steps:
  - stepId: 21b3f3a4
    kind: action
    text: Open the panel's Torrents page.
  - stepId: 838e0ec2
    kind: action
    text: Click Add torrent in the toolbar and choose the .torrent file.
  - stepId: 9c312b53
    kind: action
    text: Choose the first working server's category and click Upload.
  - stepId: 91c5e11d
    kind: verify
    text: The dialog closes without an error.
  - stepId: a8ea25ae
    kind: verify
    text: The uploaded torrent is listed in the torrent list.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 6c779cfa-3aab-46a3-b0a4-85b8db89d80d
  updatedAt: 2026-12-13T16:54:19.889Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# Uploading a torrent into a category works while another server is unavailable

## Preconditions

The panel manages three servers: two working servers (http://localhost:18081 and http://localhost:18082) and http://localhost:18089, where nothing answers. The first working server has a category with a unique name. A .torrent file with a unique name is ready on the computer.

## Steps

1. Open the panel's Torrents page.

2. Click Add torrent in the toolbar and choose the .torrent file.

3. Choose the first working server's category and click Upload.

4. **Verify** The dialog closes without an error.

5. **Verify** The uploaded torrent is listed in the torrent list.

<!-- qure:generated:end -->
