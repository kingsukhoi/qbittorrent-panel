---
title: A Server that rejects the panel's sign-in shows as an unavailable column
featureId: server-settings
scenarioId: unavailable-server
description: null
preconditions: Both working servers have qBittorrent's default Connection
  settings. The second panel (http://localhost:18090) manages the first working
  server (http://localhost:18081) and the stub server (http://localhost:18083).
  The stub server is switched to reject every request as forbidden, as
  qBittorrent does for a wrong key.
steps:
  - stepId: 0a0f93bf
    kind: action
    text: Open the second panel's Server settings page from its sidebar's navigation.
  - stepId: 78df3867
    kind: verify
    text: The table shows a column headed http://localhost:18083 with an unavailable
      marker.
  - stepId: 45d8fb6c
    kind: verify
    text: The Peer connection protocol row shows TCP and μTP for
      http://localhost:18081 and a dash for http://localhost:18083, not a value
      and not not supported.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: bad9ba62-0df9-469c-89a2-e3320fdff004
  updatedAt: 2026-12-17T23:42:01.404Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# A Server that rejects the panel's sign-in shows as an unavailable column

## Preconditions

Both working servers have qBittorrent's default Connection settings. The second panel (http://localhost:18090) manages the first working server (http://localhost:18081) and the stub server (http://localhost:18083). The stub server is switched to reject every request as forbidden, as qBittorrent does for a wrong key.

## Steps

1. Open the second panel's Server settings page from its sidebar's navigation.

2. **Verify** The table shows a column headed http://localhost:18083 with an unavailable marker.

3. **Verify** The Peer connection protocol row shows TCP and μTP for http://localhost:18081 and a dash for http://localhost:18083, not a value and not not supported.

<!-- qure:generated:end -->
