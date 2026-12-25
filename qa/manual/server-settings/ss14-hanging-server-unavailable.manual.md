---
title: A Server that never answers shows as an unavailable column after the wait
featureId: server-settings
scenarioId: unavailable-server
description: null
preconditions: Both working servers have qBittorrent's default Connection
  settings. The second panel (http://localhost:18090) manages the first working
  server (http://localhost:18081) and the stub server (http://localhost:18083).
  The stub server is switched to accept requests and never answer.
steps:
  - stepId: 9dca0f5e
    kind: action
    text: Open the second panel's Server settings page from its sidebar's navigation.
  - stepId: a8672583
    kind: verify
    text: Within ten seconds the table shows a column headed http://localhost:18083
      with an unavailable marker.
  - stepId: 448cbf8f
    kind: verify
    text: The Peer connection protocol row shows TCP and μTP for
      http://localhost:18081 and a dash for http://localhost:18083.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 2585478f-1bb6-40bb-84e2-4fe04d1ff4c3
  updatedAt: 2026-12-17T23:42:01.389Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# A Server that never answers shows as an unavailable column after the wait

## Preconditions

Both working servers have qBittorrent's default Connection settings. The second panel (http://localhost:18090) manages the first working server (http://localhost:18081) and the stub server (http://localhost:18083). The stub server is switched to accept requests and never answer.

## Steps

1. Open the second panel's Server settings page from its sidebar's navigation.

2. **Verify** Within ten seconds the table shows a column headed http://localhost:18083 with an unavailable marker.

3. **Verify** The Peer connection protocol row shows TCP and μTP for http://localhost:18081 and a dash for http://localhost:18083.

<!-- qure:generated:end -->
