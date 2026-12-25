package qbClient

import (
	"context"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/kingsukhoi/qbitorrent-panel/pkg/configuration"
)

// fakeServer starts a stand-in qBittorrent server and returns a client pointed at it.
func fakeServer(t *testing.T, handler http.HandlerFunc) *Client {
	t.Helper()
	srv := httptest.NewServer(handler)
	t.Cleanup(srv.Close)
	client, err := Login(context.Background(), configuration.QbLogin{Path: srv.URL, ApiKey: "key"})
	if err != nil {
		t.Fatal(err)
	}
	return client
}

func TestRecheckTorrentsPostsHashesToRecheckEndpoint(t *testing.T) {
	var gotMethod, gotPath, gotHashes, gotAuth string
	client := fakeServer(t, func(w http.ResponseWriter, r *http.Request) {
		gotMethod = r.Method
		gotPath = r.URL.Path
		gotAuth = r.Header.Get("Authorization")
		if err := r.ParseForm(); err != nil {
			t.Errorf("parse form: %v", err)
		}
		gotHashes = r.PostForm.Get("hashes")
	})

	if err := client.RecheckTorrents(context.Background(), []string{"aaa", "bbb"}); err != nil {
		t.Fatalf("RecheckTorrents: %v", err)
	}

	if gotMethod != http.MethodPost {
		t.Errorf("method = %q, want POST", gotMethod)
	}
	if gotPath != "/api/v2/torrents/recheck" {
		t.Errorf("path = %q, want /api/v2/torrents/recheck", gotPath)
	}
	if gotHashes != "aaa|bbb" {
		t.Errorf("hashes = %q, want aaa|bbb", gotHashes)
	}
	if gotAuth != "Bearer key" {
		t.Errorf("Authorization = %q, want Bearer key", gotAuth)
	}
}

func TestRecheckTorrentsReturnsServerErrorBody(t *testing.T) {
	client := fakeServer(t, func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusForbidden)
		_, _ = w.Write([]byte("Forbidden"))
	})

	err := client.RecheckTorrents(context.Background(), []string{"aaa"})
	if err == nil || err.Error() != "Forbidden" {
		t.Fatalf("err = %v, want Forbidden", err)
	}
}
