package helpers

import (
	"context"
	"errors"
	"fmt"
	"log/slog"
	"time"

	"github.com/99designs/gqlgen/graphql"
	"github.com/kingsukhoi/qbitorrent-panel/pkg/qbClient"
	"github.com/vektah/gqlparser/v2/gqlerror"
)

// ServerTimeout bounds each per-server request so one unavailable server cannot stall a whole query.
var ServerTimeout = 5 * time.Second

// ServerResult is the value one server returned.
type ServerResult[T any] struct {
	Client *qbClient.Client
	Value  T
}

// ServerFailure records why one server was unavailable for a request.
type ServerFailure struct {
	Server string
	Err    error
}

// FetchFromEachServer calls fetch on each client one after another, each with its own ServerTimeout.
// A failing server does not stop the others: its error is returned in failures instead.
func FetchFromEachServer[T any](
	ctx context.Context,
	clients []*qbClient.Client,
	fetch func(*qbClient.Client, context.Context) (T, error),
) (results []ServerResult[T], failures []ServerFailure) {
	for _, client := range clients {
		value, err := fetchWithTimeout(ctx, client, fetch)
		if err != nil {
			server := client.BasePath.String()
			slog.DebugContext(ctx, "Server unavailable", "server", server, "error", err)
			failures = append(failures, ServerFailure{Server: server, Err: err})
			continue
		}
		results = append(results, ServerResult[T]{Client: client, Value: value})
	}
	return results, failures
}

func fetchWithTimeout[T any](
	ctx context.Context,
	client *qbClient.Client,
	fetch func(*qbClient.Client, context.Context) (T, error),
) (T, error) {
	ctx, cancel := context.WithTimeout(ctx, ServerTimeout)
	defer cancel()
	return fetch(client, ctx)
}

// CollectCategories merges the categories of every server that responded, by name. responded counts the servers
// that answered, including those with no categories.
func CollectCategories(ctx context.Context, clients []*qbClient.Client) (categories map[string]*qbClient.Category, responded int, failures []ServerFailure) {
	results, failures := FetchFromEachServer(ctx, clients, (*qbClient.Client).GetCategories)

	categories = make(map[string]*qbClient.Category)
	for _, result := range results {
		for _, v := range result.Value {
			curr, exist := categories[v.Name]
			if !exist {
				curr = &qbClient.Category{Name: v.Name, SavePath: v.SavePath}
				categories[v.Name] = curr
			}
			curr.Servers = append(curr.Servers, result.Client.BasePath.String())
		}
	}
	return categories, len(results), failures
}

// ReportUnavailableServers adds one partial GraphQL error per unavailable server, with the server's base URL in
// extensions.server. If servers failed and none responded, it instead returns an error that fails the whole field.
// See docs/adr/0001-partial-graphql-errors-for-unavailable-servers.md.
func ReportUnavailableServers(ctx context.Context, responded int, failures []ServerFailure) error {
	if len(failures) == 0 {
		return nil
	}

	if responded == 0 {
		errs := make([]error, 0, len(failures))
		for _, f := range failures {
			errs = append(errs, fmt.Errorf("%s: %w", f.Server, f.Err))
		}
		return fmt.Errorf("all servers unavailable: %w", errors.Join(errs...))
	}

	for _, f := range failures {
		graphql.AddError(ctx, &gqlerror.Error{
			Message:    fmt.Sprintf("server %s unavailable: %v", f.Server, f.Err),
			Path:       graphql.GetPath(ctx),
			Extensions: map[string]any{"server": f.Server},
		})
	}
	return nil
}

// ReportPartialFieldError adds a non-fatal GraphQL error for one field that could not be fetched, so the field can
// return an empty value instead of failing. A failing non-null list field would otherwise null its parent, and a
// single torrent's files or trackers would empty the whole Torrents list. It sets no extensions.server: the
// server answered, so it is not reported as unavailable.
func ReportPartialFieldError(ctx context.Context, server string, err error) {
	slog.DebugContext(ctx, "Field unavailable", "server", server, "error", err)
	graphql.AddError(ctx, &gqlerror.Error{
		Message: fmt.Sprintf("server %s: %v", server, err),
		Path:    graphql.GetPath(ctx),
	})
}
