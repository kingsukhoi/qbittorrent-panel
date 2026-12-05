package routers

import (
	"errors"
	"io/fs"
	"log/slog"
	"net/http"
	"os"
	"path"

	"github.com/99designs/gqlgen/graphql/handler"
	"github.com/99designs/gqlgen/graphql/playground"
	"github.com/kingsukhoi/qbitorrent-panel/pkg/configuration"
	"github.com/kingsukhoi/qbitorrent-panel/pkg/httpHandlers"
	"github.com/labstack/echo/v5"
	"github.com/labstack/echo/v5/middleware"
)

func NewEchoHandler(gqlHandler *handler.Server) *echo.Echo {

	e := echo.New()

	// Middleware
	e.Use(middleware.RequestLogger())
	e.Use(middleware.Recover())

	// GraphQL endpoint
	e.POST("/query", echo.WrapHandler(gqlHandler))

	// GraphQL playground
	e.GET("/playground", echo.WrapHandler(playground.Handler("GraphQL Playground", "/query")))

	// Health check endpoint
	e.GET("/health", httpHandlers.HealthCheck)
	e.GET("/healthz", httpHandlers.HealthCheck)

	e.POST("/uploadTorrent", httpHandlers.TorrentUpload)

	config := configuration.MustGetConfig()

	fePathExists, err := pathExist(config.FrontEndPath)
	if err != nil {
		slog.Error("Error checking frontend path", "path", config.FrontEndPath, "error", err)
		fePathExists = false
	}

	if fePathExists {
		e.Use(func(next echo.HandlerFunc) echo.HandlerFunc {
			return func(c *echo.Context) error {
				// SPA documents (/, /index.html, and client routes like /torrents
				// that fall back to index.html) must revalidate so deploys are
				// picked up. no-cache rather than no-store keeps bfcache working.
				// Hashed files under /assets/ are left cacheable.
				p := c.Request().URL.Path
				if c.Request().Method == http.MethodGet && (p == "/index.html" || path.Ext(p) == "") {
					c.Response().Header().Set("Cache-Control", "no-cache")
				}
				return next(c)
			}
		})
		e.Use(middleware.StaticWithConfig(middleware.StaticConfig{
			Root:  config.FrontEndPath,
			Index: "index.html",
			HTML5: true,
		}))
	} else {
		e.GET("/", echo.WrapHandler(playground.Handler("GraphQL Playground", "/query")))
	}

	return e
}

func pathExist(path string) (bool, error) {
	_, err := os.Stat(path)
	if err == nil {
		return true, nil
	}
	if errors.Is(err, fs.ErrNotExist) {
		return false, nil
	}
	return false, err
}
