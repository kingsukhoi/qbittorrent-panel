package helpers

import (
	"context"
	"errors"
	"net/http"
	"net/http/httptest"
	"testing"
	"time"

	"github.com/99designs/gqlgen/graphql"
	"github.com/kingsukhoi/qbitorrent-panel/pkg/configuration"
	"github.com/kingsukhoi/qbitorrent-panel/pkg/qbClient"
)

// fakeServer starts a stand-in qBittorrent server and returns a client pointed at it.
func fakeServer(t *testing.T, handler http.HandlerFunc) *qbClient.Client {
	t.Helper()
	srv := httptest.NewServer(handler)
	t.Cleanup(srv.Close)
	client, err := qbClient.Login(context.Background(), configuration.QbLogin{Path: srv.URL})
	if err != nil {
		t.Fatal(err)
	}
	return client
}

func healthyServer(t *testing.T) *qbClient.Client {
	return fakeServer(t, func(w http.ResponseWriter, r *http.Request) {
		switch r.URL.Path {
		case "/api/v2/torrents/info":
			_, _ = w.Write([]byte(`[{"name":"ubuntu.iso","category":"linux","hash":"abc"}]`))
		case "/api/v2/torrents/categories":
			_, _ = w.Write([]byte(`{"linux":{"name":"linux","savePath":"/data/linux"}}`))
		default:
			http.NotFound(w, r)
		}
	})
}

func failingServer(t *testing.T) *qbClient.Client {
	return fakeServer(t, func(w http.ResponseWriter, _ *http.Request) {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
	})
}

// hangingServer never answers until the request is cancelled.
func hangingServer(t *testing.T) *qbClient.Client {
	return fakeServer(t, func(_ http.ResponseWriter, r *http.Request) {
		<-r.Context().Done()
	})
}

func withShortTimeout(t *testing.T) {
	t.Helper()
	old := ServerTimeout
	ServerTimeout = 50 * time.Millisecond
	t.Cleanup(func() { ServerTimeout = old })
}

func TestFetchFromEachServer_OneServerFails(t *testing.T) {
	healthy := healthyServer(t)
	failing := failingServer(t)

	results, failures := FetchFromEachServer(context.Background(), []*qbClient.Client{healthy, failing}, (*qbClient.Client).GetTorrents)

	if len(results) != 1 || results[0].Client != healthy {
		t.Fatalf("want one result from the healthy server, got %+v", results)
	}
	if len(results[0].Value) != 1 || results[0].Value[0].Name != "ubuntu.iso" {
		t.Fatalf("want the healthy server's torrent, got %+v", results[0].Value)
	}
	if len(failures) != 1 || failures[0].Server != failing.BasePath.String() || failures[0].Err == nil {
		t.Fatalf("want one failure for the failing server, got %+v", failures)
	}
}

func TestFetchFromEachServer_TimesOutHangingServer(t *testing.T) {
	withShortTimeout(t)
	healthy := healthyServer(t)
	hanging := hangingServer(t)

	start := time.Now()
	results, failures := FetchFromEachServer(context.Background(), []*qbClient.Client{hanging, healthy}, (*qbClient.Client).GetTorrents)

	if elapsed := time.Since(start); elapsed > 2*time.Second {
		t.Fatalf("hanging server was not timed out, took %s", elapsed)
	}
	if len(results) != 1 || results[0].Client != healthy {
		t.Fatalf("want one result from the healthy server, got %+v", results)
	}
	if len(failures) != 1 || failures[0].Server != hanging.BasePath.String() {
		t.Fatalf("want one failure for the hanging server, got %+v", failures)
	}
	if !errors.Is(failures[0].Err, context.DeadlineExceeded) {
		t.Fatalf("want a deadline error, got %v", failures[0].Err)
	}
}

func TestCollectCategories_SkipsUnavailableServer(t *testing.T) {
	healthy := healthyServer(t)
	failing := failingServer(t)

	categories, responded, failures := CollectCategories(context.Background(), []*qbClient.Client{healthy, failing})

	if responded != 1 {
		t.Fatalf("want one server to have responded, got %d", responded)
	}
	linux, ok := categories["linux"]
	if !ok || len(categories) != 1 {
		t.Fatalf("want only the linux category, got %+v", categories)
	}
	if len(linux.Servers) != 1 || linux.Servers[0] != healthy.BasePath.String() {
		t.Fatalf("want linux on the healthy server only, got %+v", linux.Servers)
	}
	if len(failures) != 1 || failures[0].Server != failing.BasePath.String() {
		t.Fatalf("want one failure for the failing server, got %+v", failures)
	}
}

func gqlContext() context.Context {
	return graphql.WithResponseContext(context.Background(), graphql.DefaultErrorPresenter, graphql.DefaultRecover)
}

func TestReportUnavailableServers_SomeResponded(t *testing.T) {
	ctx := gqlContext()
	failures := []ServerFailure{{Server: "http://down:8080", Err: errors.New("connection refused")}}

	if err := ReportUnavailableServers(ctx, 1, failures); err != nil {
		t.Fatalf("want no field error when a server responded, got %v", err)
	}

	errs := graphql.GetErrors(ctx)
	if len(errs) != 1 {
		t.Fatalf("want one partial error, got %v", errs)
	}
	if got := errs[0].Extensions["server"]; got != "http://down:8080" {
		t.Fatalf("want extensions.server to name the server, got %v", got)
	}
}

func TestReportUnavailableServers_NoneResponded(t *testing.T) {
	ctx := gqlContext()
	failures := []ServerFailure{
		{Server: "http://a:8080", Err: errors.New("connection refused")},
		{Server: "http://b:8080", Err: errors.New("timeout")},
	}

	if err := ReportUnavailableServers(ctx, 0, failures); err == nil {
		t.Fatal("want a field error when every server is unavailable")
	}
	if errs := graphql.GetErrors(ctx); len(errs) != 0 {
		t.Fatalf("want no partial errors when the whole field fails, got %v", errs)
	}
}

func TestReportUnavailableServers_NoServersConfigured(t *testing.T) {
	ctx := gqlContext()

	if err := ReportUnavailableServers(ctx, 0, nil); err != nil {
		t.Fatalf("want no error when there are no servers at all, got %v", err)
	}
}

func TestCollectCategories_CountsServersWithNoCategories(t *testing.T) {
	empty := fakeServer(t, func(w http.ResponseWriter, _ *http.Request) {
		_, _ = w.Write([]byte(`{}`))
	})
	failing := failingServer(t)

	categories, responded, failures := CollectCategories(context.Background(), []*qbClient.Client{empty, failing})

	if len(categories) != 0 || responded != 1 || len(failures) != 1 {
		t.Fatalf("want 0 categories, 1 responded, 1 failure; got %d, %d, %d", len(categories), responded, len(failures))
	}
}
