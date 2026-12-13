---
title: The page follows a server going down and coming back while it is open
featureId: unavailable-servers
scenarioId: server-recovers
description: null
preconditions: "The panel at http://localhost:18090 manages two working servers:
  http://localhost:18081 and http://localhost:18083, each with one stopped
  torrent of a known name. The second one can be stopped and started again
  during the test."
steps:
  - stepId: 594fa779
    kind: action
    text: Open the Torrents page of the panel at http://localhost:18090.
  - stepId: e8904383
    kind: verify
    text: The torrents of both servers are listed and no server warning is shown.
  - stepId: 6c3a5b8f
    kind: action
    text: Stop the server http://localhost:18083 and keep the page open.
  - stepId: a44338b2
    kind: verify
    text: Below the Servers filter, a warning says that server
      http://localhost:18083 is unavailable.
  - stepId: 387d1d7a
    kind: verify
    text: The torrent of http://localhost:18083 is no longer listed, and the torrent
      of http://localhost:18081 still is.
  - stepId: 2f4b7df3
    kind: action
    text: Start the server http://localhost:18083 again and keep the page open.
  - stepId: ee51409d
    kind: verify
    text: The warning about http://localhost:18083 is gone.
  - stepId: e5a1ac16
    kind: verify
    text: The torrent of http://localhost:18083 is listed again.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: af1233ef-25db-40bc-9293-e77114c25994
  updatedAt: 2026-12-13T16:54:19.924Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# The page follows a server going down and coming back while it is open

## Preconditions

The panel at http://localhost:18090 manages two working servers: http://localhost:18081 and http://localhost:18083, each with one stopped torrent of a known name. The second one can be stopped and started again during the test.

## Steps

1. Open the Torrents page of the panel at http://localhost:18090.

2. **Verify** The torrents of both servers are listed and no server warning is shown.

3. Stop the server http://localhost:18083 and keep the page open.

4. **Verify** Below the Servers filter, a warning says that server http://localhost:18083 is unavailable.

5. **Verify** The torrent of http://localhost:18083 is no longer listed, and the torrent of http://localhost:18081 still is.

6. Start the server http://localhost:18083 again and keep the page open.

7. **Verify** The warning about http://localhost:18083 is gone.

8. **Verify** The torrent of http://localhost:18083 is listed again.

<!-- qure:generated:end -->
