---
title: A setting one Server does not report shows "not supported" and is not
  counted as a difference
featureId: server-settings
scenarioId: values
description: null
preconditions: Both working servers have qBittorrent's default Connection
  settings. The second panel (http://localhost:18090) manages the first working
  server (http://localhost:18081) and the stub server (http://localhost:18083).
  The stub server is switched so that its settings leave out the UPnP setting.
steps:
  - stepId: 435826ac
    kind: action
    text: Open the second panel's Server settings page from its sidebar's navigation.
  - stepId: 57ddf6c5
    kind: verify
    text: In the Use UPnP / NAT-PMP port forwarding from my router row, the stub
      server's cell reads not supported, not Off, not 0 and not empty.
  - stepId: "37142110"
    kind: verify
    text: In the same row, the first working server's cell reads On.
  - stepId: 261bee10
    kind: verify
    text: Neither cell of that row is highlighted as differing.
  - stepId: 5d3e9ea7
    kind: verify
    text: The Listening port section heading reads 1 differ, counting only the
      listen port.
  - stepId: 0459b0c8
    kind: verify
    text: In the IP filtering section, the Manually banned IP addresses row reads
      empty for both servers, not not supported.
  - stepId: 9bae428c
    kind: action
    text: Tick Differences only.
  - stepId: db717ab5
    kind: verify
    text: The Use UPnP / NAT-PMP port forwarding from my router row is not shown.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 4913a56e-4576-4768-a1d7-08fd41388f11
  updatedAt: 2026-12-17T23:29:23.731Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# A setting one Server does not report shows "not supported" and is not counted as a difference

## Preconditions

Both working servers have qBittorrent's default Connection settings. The second panel (http://localhost:18090) manages the first working server (http://localhost:18081) and the stub server (http://localhost:18083). The stub server is switched so that its settings leave out the UPnP setting.

## Steps

1. Open the second panel's Server settings page from its sidebar's navigation.

2. **Verify** In the Use UPnP / NAT-PMP port forwarding from my router row, the stub server's cell reads not supported, not Off, not 0 and not empty.

3. **Verify** In the same row, the first working server's cell reads On.

4. **Verify** Neither cell of that row is highlighted as differing.

5. **Verify** The Listening port section heading reads 1 differ, counting only the listen port.

6. **Verify** In the IP filtering section, the Manually banned IP addresses row reads empty for both servers, not not supported.

7. Tick Differences only.

8. **Verify** The Use UPnP / NAT-PMP port forwarding from my router row is not shown.

<!-- qure:generated:end -->
