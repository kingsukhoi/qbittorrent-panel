---
title: Matching sections read "all match", start closed and open and close on click
featureId: server-settings
scenarioId: differences
description: null
preconditions: Both working servers have qBittorrent's default Connection
  settings. Their listen ports differ, so only the Listening port section has a
  difference. The third server (http://localhost:18089) is unavailable.
steps:
  - stepId: f67744db
    kind: action
    text: Open the Server settings page from the sidebar's navigation.
  - stepId: ad11aca4
    kind: verify
    text: The Connections limits, I2P, Proxy server and IP filtering section
      headings each read all match.
  - stepId: 951dfd79
    kind: verify
    text: Those four sections are closed, and their settings are not visible.
  - stepId: be3ecc76
    kind: verify
    text: The Listening port section heading reads 1 differ and the section is open.
  - stepId: 17346f21
    kind: action
    text: Click the I2P section heading.
  - stepId: c8d23c94
    kind: verify
    text: The I2P section is open and its settings are visible.
  - stepId: f2af25cf
    kind: action
    text: Click the Listening port section heading.
  - stepId: a92e2b09
    kind: verify
    text: The Listening port section is closed and its settings are hidden.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 89d78fe4-bfa3-46cd-aa4d-862313bf7849
  updatedAt: 2026-12-17T23:29:23.635Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# Matching sections read "all match", start closed and open and close on click

## Preconditions

Both working servers have qBittorrent's default Connection settings. Their listen ports differ, so only the Listening port section has a difference. The third server (http://localhost:18089) is unavailable.

## Steps

1. Open the Server settings page from the sidebar's navigation.

2. **Verify** The Connections limits, I2P, Proxy server and IP filtering section headings each read all match.

3. **Verify** Those four sections are closed, and their settings are not visible.

4. **Verify** The Listening port section heading reads 1 differ and the section is open.

5. Click the I2P section heading.

6. **Verify** The I2P section is open and its settings are visible.

7. Click the Listening port section heading.

8. **Verify** The Listening port section is closed and its settings are hidden.

<!-- qure:generated:end -->
