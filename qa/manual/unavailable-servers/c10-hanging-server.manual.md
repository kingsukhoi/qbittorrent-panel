---
title: Torrents of a working server show while another server never answers
featureId: unavailable-servers
scenarioId: server-hangs
description: null
preconditions: "The panel at http://localhost:18090 manages two servers: a
  working server (http://localhost:18081) with one stopped torrent of a known
  name, and http://localhost:18083, which accepts connections but never
  answers."
steps:
  - stepId: 18fd9c9c
    kind: action
    text: Open the Torrents page of the panel at http://localhost:18090.
  - stepId: c6c776a1
    kind: verify
    text: The working server's torrent is listed within 10 seconds.
  - stepId: fd1bf92c
    kind: verify
    text: Below the Servers filter, a warning says that server
      http://localhost:18083 is unavailable.
  - stepId: 47f86301
    kind: verify
    text: The page shows no "Failed to load" error.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 3432607d-7c1c-49d0-9610-7c6800fc0f2c
  updatedAt: 2026-12-13T16:54:19.902Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# Torrents of a working server show while another server never answers

## Preconditions

The panel at http://localhost:18090 manages two servers: a working server (http://localhost:18081) with one stopped torrent of a known name, and http://localhost:18083, which accepts connections but never answers.

## Steps

1. Open the Torrents page of the panel at http://localhost:18090.

2. **Verify** The working server's torrent is listed within 10 seconds.

3. **Verify** Below the Servers filter, a warning says that server http://localhost:18083 is unavailable.

4. **Verify** The page shows no "Failed to load" error.

<!-- qure:generated:end -->
