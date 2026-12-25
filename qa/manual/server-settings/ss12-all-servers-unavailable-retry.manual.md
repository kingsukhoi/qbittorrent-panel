---
title: When every Server is unavailable, the page shows an error with a Retry
  button that recovers
featureId: server-settings
scenarioId: unavailable-server
description: null
preconditions: The fourth panel (http://localhost:18092) manages only the stub
  server (http://localhost:18083). The stub server is switched to refuse
  connections, so every server of this panel is unavailable.
steps:
  - stepId: 171e8c07
    kind: action
    text: Open the fourth panel's Server settings page from its sidebar's navigation.
  - stepId: "02595986"
    kind: verify
    text: The page shows an error that the settings could not be loaded.
  - stepId: a9872af0
    kind: verify
    text: A Retry button is shown with the error.
  - stepId: 9762a90c
    kind: action
    text: Switch the stub server back to working.
  - stepId: fac2c455
    kind: action
    text: Click Retry.
  - stepId: 4966f429
    kind: verify
    text: The error is gone and the table shows the Listening port section with a
      column for http://localhost:18083.
customFields: []
metadata:
  schemaVersion: 4
  manualTestId: 1e062a53-4947-460e-b20f-e6647e85895d
  updatedAt: 2026-12-17T23:42:01.335Z
  tags: []
  caseDetailsTags: null
  owner: null
  status: null
---

<!-- qure:generated:start -->

# When every Server is unavailable, the page shows an error with a Retry button that recovers

## Preconditions

The fourth panel (http://localhost:18092) manages only the stub server (http://localhost:18083). The stub server is switched to refuse connections, so every server of this panel is unavailable.

## Steps

1. Open the fourth panel's Server settings page from its sidebar's navigation.

2. **Verify** The page shows an error that the settings could not be loaded.

3. **Verify** A Retry button is shown with the error.

4. Switch the stub server back to working.

5. Click Retry.

6. **Verify** The error is gone and the table shows the Listening port section with a column for http://localhost:18083.

<!-- qure:generated:end -->
