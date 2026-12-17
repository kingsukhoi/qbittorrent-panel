package routers

import (
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/labstack/echo/v5"
)

const testIndexHTML = "<!doctype html><title>panel</title>"

func newFrontendServer(t *testing.T) *echo.Echo {
	t.Helper()
	root := t.TempDir()
	if err := os.WriteFile(filepath.Join(root, "index.html"), []byte(testIndexHTML), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := os.Mkdir(filepath.Join(root, "assets"), 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(root, "assets", "index-abc.css"), []byte("body{}"), 0o644); err != nil {
		t.Fatal(err)
	}
	e := echo.New()
	mountFrontend(e, root)
	return e
}

func serve(e *echo.Echo, method, target string) *httptest.ResponseRecorder {
	rec := httptest.NewRecorder()
	e.ServeHTTP(rec, httptest.NewRequest(method, target, nil))
	return rec
}

func TestMountFrontend_MissingAssetIs404(t *testing.T) {
	e := newFrontendServer(t)

	rec := serve(e, http.MethodGet, "/assets/index-old.css")

	if rec.Code != http.StatusNotFound {
		t.Fatalf("status = %d, want 404", rec.Code)
	}
	if strings.Contains(rec.Body.String(), testIndexHTML) {
		t.Fatal("missing asset fell back to index.html")
	}
	if got := rec.Header().Get("Cache-Control"); got != "" {
		t.Fatalf("Cache-Control = %q, want unset", got)
	}
}

func TestMountFrontend_ClientRouteFallsBackToIndex(t *testing.T) {
	e := newFrontendServer(t)

	for _, method := range []string{http.MethodGet, http.MethodHead} {
		rec := serve(e, method, "/torrents")

		if rec.Code != http.StatusOK {
			t.Fatalf("%s status = %d, want 200", method, rec.Code)
		}
		if got := rec.Header().Get("Cache-Control"); got != "no-cache" {
			t.Fatalf("%s Cache-Control = %q, want no-cache", method, got)
		}
		if method == http.MethodGet && rec.Body.String() != testIndexHTML {
			t.Fatalf("body = %q, want index.html", rec.Body.String())
		}
	}
}

func TestMountFrontend_ExistingAssetServedWithItsType(t *testing.T) {
	e := newFrontendServer(t)

	rec := serve(e, http.MethodGet, "/assets/index-abc.css")

	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, want 200", rec.Code)
	}
	if got := rec.Header().Get("Content-Type"); !strings.HasPrefix(got, "text/css") {
		t.Fatalf("Content-Type = %q, want text/css", got)
	}
	if got := rec.Header().Get("Cache-Control"); got != "" {
		t.Fatalf("Cache-Control = %q, want unset", got)
	}
}

func TestMountFrontend_ConditionalRequestForDocumentIsNot304(t *testing.T) {
	e := newFrontendServer(t)

	for _, target := range []string{"/", "/index.html", "/torrents"} {
		req := httptest.NewRequest(http.MethodGet, target, nil)
		// A far-future date: any file mtime is older, so a server that
		// honored it would answer 304.
		req.Header.Set("If-Modified-Since", "Fri, 01 Jan 2100 00:00:00 GMT")
		rec := httptest.NewRecorder()
		e.ServeHTTP(rec, req)

		if rec.Code != http.StatusOK {
			t.Fatalf("%s status = %d, want 200", target, rec.Code)
		}
		if rec.Body.String() != testIndexHTML {
			t.Fatalf("%s body = %q, want index.html", target, rec.Body.String())
		}
	}
}
