---
title: A failing file list on one server does not empty the torrent list
featureId: unavailable-servers
scenarioId: file-list-fails
description: null
preconditions: "The panel at http://localhost:18090 manages two servers: a
  working server (http://localhost:18081) with one stopped torrent of a known
  name, and http://localhost:18083 with one stopped torrent of a known name,
  whose torrent file lists cannot be fetched (the server answers with an error
  for them)."
steps:
  - stepId: 5114225d
    kind: action
    text: Open the Torrents page of the panel at http://localhost:18090.
  - stepId: "2851e241"
    kind: verify
    text: The page shows no "Failed to load" error.
  - stepId: 608011f9
    kind: verify
    text: The torrent of http://localhost:18081 is listed.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: bf68f3b5-0df3-4b0f-8a1c-27ef5078f2f6
  updatedAt: 2026-12-13T16:54:19.914Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# A failing file list on one server does not empty the torrent list

## Preconditions

The panel at http://localhost:18090 manages two servers: a working server (http://localhost:18081) with one stopped torrent of a known name, and http://localhost:18083 with one stopped torrent of a known name, whose torrent file lists cannot be fetched (the server answers with an error for them).

## Steps

1. Open the Torrents page of the panel at http://localhost:18090.

2. **Verify** The page shows no "Failed to load" error.

3. **Verify** The torrent of http://localhost:18081 is listed.

<!-- qure:generated:end -->
