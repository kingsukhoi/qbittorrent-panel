---
title: On the Connection tab, only the four Server-specific rows carry the
  server-specific marker
featureId: server-settings
scenarioId: page-layout
description: null
preconditions: Both working servers have qBittorrent's default Connection settings.
steps:
  - stepId: 27ee7a6b
    kind: action
    text: Open the Server settings page from the sidebar's navigation.
  - stepId: 1c665d36
    kind: action
    text: Open every section.
  - stepId: 9b034bdb
    kind: verify
    text: The Port used for incoming connections row is marked server-specific.
  - stepId: c81afc57
    kind: verify
    text: In the I2P section, the Host and Port rows are marked server-specific.
  - stepId: b378543b
    kind: verify
    text: The Filter path (.dat, .p2p, .p2b) row is marked server-specific.
  - stepId: 3b3450e6
    kind: verify
    text: No other row under the Connection heading is marked server-specific, for
      example not Use UPnP / NAT-PMP port forwarding from my router, nor the
      Proxy server Host and Port.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: e2bd505c-3f2d-4ec8-bd22-728e2f143575
  updatedAt: 2026-12-17T23:29:23.663Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# On the Connection tab, only the four Server-specific rows carry the server-specific marker

## Preconditions

Both working servers have qBittorrent's default Connection settings.

## Steps

1. Open the Server settings page from the sidebar's navigation.

2. Open every section.

3. **Verify** The Port used for incoming connections row is marked server-specific.

4. **Verify** In the I2P section, the Host and Port rows are marked server-specific.

5. **Verify** The Filter path (.dat, .p2p, .p2b) row is marked server-specific.

6. **Verify** No other row under the Connection heading is marked server-specific, for example not Use UPnP / NAT-PMP port forwarding from my router, nor the Proxy server Host and Port.

<!-- qure:generated:end -->
