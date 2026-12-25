package gqlResolvers

import (
	"fmt"
	"sort"

	"github.com/kingsukhoi/qbitorrent-panel/pkg/qbClient"
)

func serverClient(server string) (*qbClient.Client, error) {
	client, found := qbClient.Registry().Get(server)
	if !found {
		return nil, fmt.Errorf("client %s does not exist", server)
	}
	return client, nil
}

// serverClients returns the requested clients (all when servers is empty), sorted by base path.
func serverClients(servers []string) ([]*qbClient.Client, error) {
	var clients []*qbClient.Client
	if len(servers) == 0 {
		clients = qbClient.Registry().All()
	} else {
		for _, s := range servers {
			c, err := serverClient(s)
			if err != nil {
				return nil, err
			}
			clients = append(clients, c)
		}
	}
	sort.Slice(clients, func(i, j int) bool {
		return clients[i].BasePath.String() < clients[j].BasePath.String()
	})
	return clients, nil
}
