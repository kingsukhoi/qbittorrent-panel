---
title: The navigation opens the Server settings page with the five Connection
  sections and readable values
featureId: server-settings
scenarioId: page-layout
description: null
preconditions: Both working servers (http://localhost:18081 and
  http://localhost:18082) have qBittorrent's default Connection settings.
steps:
  - stepId: dcc86dec
    kind: action
    text: Open the panel's Torrents page.
  - stepId: 278b6005
    kind: action
    text: Click Server settings in the sidebar's navigation.
  - stepId: 97108de2
    kind: verify
    text: The page heading reads Server settings.
  - stepId: 7e296ec3
    kind: verify
    text: "Under the heading Connection, the sections are listed in this order:
      Listening port, Connections limits, I2P, Proxy server, IP filtering."
  - stepId: 91bcf9f2
    kind: verify
    text: The Peer connection protocol row shows TCP and μTP for both working
      servers, not a number.
  - stepId: c48e806e
    kind: action
    text: Open the Proxy server section.
  - stepId: 327880d7
    kind: verify
    text: The proxy Type row shows (None) for both working servers.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 1b4b7ca9-07e1-43b2-9d27-00dde04ca604
  updatedAt: 2026-12-17T23:29:23.582Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# The navigation opens the Server settings page with the five Connection sections and readable values

## Preconditions

Both working servers (http://localhost:18081 and http://localhost:18082) have qBittorrent's default Connection settings.

## Steps

1. Open the panel's Torrents page.

2. Click Server settings in the sidebar's navigation.

3. **Verify** The page heading reads Server settings.

4. **Verify** Under the heading Connection, the sections are listed in this order: Listening port, Connections limits, I2P, Proxy server, IP filtering.

5. **Verify** The Peer connection protocol row shows TCP and μTP for both working servers, not a number.

6. Open the Proxy server section.

7. **Verify** The proxy Type row shows (None) for both working servers.

<!-- qure:generated:end -->
