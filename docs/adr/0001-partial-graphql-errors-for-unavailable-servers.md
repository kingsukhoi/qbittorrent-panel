# Report unavailable servers with partial GraphQL errors

Queries that read from every Server (`Torrents`, `Categories`) return the data from the servers that responded plus one GraphQL error per Unavailable server, with the server's base URL in `extensions.server`. We chose this over a wrapped result type (`{ Torrents, FailedServers }`) because it leaves the schema and existing callers unchanged, and over a separate server-status query because status and rows must come from the same request to agree. When every server is unavailable, the query fails outright (`data` is null) so the frontend's existing error state applies.

## Consequences

- A response can carry both `data` and `errors`. The frontend `graphqlClient` treats `errors` alongside non-null `data` as a partial result, not a failure.
- Servers are fetched one after another, each with its own 5s timeout, so a slow server delays the response by at most 5s each.
