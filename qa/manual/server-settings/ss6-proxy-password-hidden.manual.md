---
title: A proxy password set on a Server is never shown or sent to the page
featureId: server-settings
scenarioId: values
description: "The password check below the page: the panel's answer to the
  page's Server settings request must not contain the password or any password
  field."
preconditions: Both working servers have qBittorrent's default Connection
  settings. Then the first working server (http://localhost:18081) gets the
  proxy password s3cret-proxy-pw through qBittorrent's API.
steps:
  - stepId: 0dc477eb
    kind: action
    text: Open the Server settings page from the sidebar's navigation.
  - stepId: d8ad09c6
    kind: action
    text: Open the Proxy server section.
  - stepId: 5011c0dd
    kind: verify
    text: The Password row is shown, and both working servers' cells read hidden.
  - stepId: a8000ee7
    kind: verify
    text: The text s3cret-proxy-pw appears nowhere on the page.
  - stepId: 40dcc7f1
    kind: verify
    text: The panel's answer to the page's Server settings request contains neither
      s3cret-proxy-pw nor a password field.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 91b9b602-c8e2-4e9d-a447-868fdc8b3036
  updatedAt: 2026-12-17T23:29:23.677Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# A proxy password set on a Server is never shown or sent to the page

The password check below the page: the panel's answer to the page's Server settings request must not contain the password or any password field.

## Preconditions

Both working servers have qBittorrent's default Connection settings. Then the first working server (http://localhost:18081) gets the proxy password s3cret-proxy-pw through qBittorrent's API.

## Steps

1. Open the Server settings page from the sidebar's navigation.

2. Open the Proxy server section.

3. **Verify** The Password row is shown, and both working servers' cells read hidden.

4. **Verify** The text s3cret-proxy-pw appears nowhere on the page.

5. **Verify** The panel's answer to the page's Server settings request contains neither s3cret-proxy-pw nor a password field.

<!-- qure:generated:end -->
