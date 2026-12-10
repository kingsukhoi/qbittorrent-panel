package helpers

import (
	"context"
	"fmt"

	"github.com/kingsukhoi/qbitorrent-panel/pkg/qbClient"
)

// GetAllCategories merges the categories of every server. It fails if any server is unavailable; use
// CollectCategories to keep the categories of the servers that responded.
func GetAllCategories(ctx context.Context) (map[string]*qbClient.Category, error) {
	categories, _, failures := CollectCategories(ctx, qbClient.Registry().All())
	if len(failures) > 0 {
		return nil, fmt.Errorf("server %s unavailable: %w", failures[0].Server, failures[0].Err)
	}
	return categories, nil
}
