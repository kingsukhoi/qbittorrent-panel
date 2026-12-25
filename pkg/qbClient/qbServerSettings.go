package qbClient

import (
	"context"
	"encoding/json"
)

// ServerSettings holds the Server settings the panel compares: qBittorrent's WebUI Connection tab.
// Each field is nil when qBittorrent did not return its key, so a missing setting reads as "not supported",
// never as zero or false.
// proxy_password has no field on purpose: qBittorrent returns it in plain text, and it is dropped on read.
type ServerSettings struct {
	BittorrentProtocol   *int    `json:"bittorrent_protocol"`
	ListenPort           *int    `json:"listen_port"`
	Upnp                 *bool   `json:"upnp"`
	MaxConnec            *int    `json:"max_connec"`
	MaxConnecPerTorrent  *int    `json:"max_connec_per_torrent"`
	MaxUploads           *int    `json:"max_uploads"`
	MaxUploadsPerTorrent *int    `json:"max_uploads_per_torrent"`
	I2pEnabled           *bool   `json:"i2p_enabled"`
	I2pAddress           *string `json:"i2p_address"`
	I2pPort              *int    `json:"i2p_port"`
	I2pMixedMode         *bool   `json:"i2p_mixed_mode"`
	I2pPexEnabled        *bool   `json:"i2p_pex_enabled"`
	ProxyType            *string `json:"proxy_type"`
	ProxyIP              *string `json:"proxy_ip"`
	ProxyPort            *int    `json:"proxy_port"`
	ProxyAuthEnabled     *bool   `json:"proxy_auth_enabled"`
	ProxyUsername        *string `json:"proxy_username"`
	ProxyHostnameLookup  *bool   `json:"proxy_hostname_lookup"`
	ProxyBittorrent      *bool   `json:"proxy_bittorrent"`
	ProxyPeerConnections *bool   `json:"proxy_peer_connections"`
	ProxyRss             *bool   `json:"proxy_rss"`
	ProxyMisc            *bool   `json:"proxy_misc"`
	IPFilterEnabled      *bool   `json:"ip_filter_enabled"`
	IPFilterPath         *string `json:"ip_filter_path"`
	IPFilterTrackers     *bool   `json:"ip_filter_trackers"`
	BannedIPs            *string `json:"banned_IPs"`
}

// GetServerSettings reads the Server settings from the application preferences.
func (c *Client) GetServerSettings(ctx context.Context) (*ServerSettings, error) {
	body, err := c.get(ctx, "/api/v2/app/preferences", nil)
	if err != nil {
		return nil, err
	}
	var settings ServerSettings
	if err = json.Unmarshal(body, &settings); err != nil {
		return nil, err
	}
	return &settings, nil
}
