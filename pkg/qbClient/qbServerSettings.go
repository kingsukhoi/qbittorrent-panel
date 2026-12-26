package qbClient

import (
	"context"
	"encoding/json"
	"net/url"
)

// ServerSettings holds the Server settings the panel compares: qBittorrent's WebUI Connection tab.
// Each field is nil when qBittorrent did not return its key, so a missing setting reads as "not supported",
// never as zero or false.
// proxy_password has no field on purpose: qBittorrent returns it in plain text, and it is dropped on read.
// omitempty only matters for writing (see ServerSettingsPatch): a nil field is left out of the patch.
type ServerSettings struct {
	BittorrentProtocol   *int    `json:"bittorrent_protocol,omitempty"`
	ListenPort           *int    `json:"listen_port,omitempty"`
	Upnp                 *bool   `json:"upnp,omitempty"`
	MaxConnec            *int    `json:"max_connec,omitempty"`
	MaxConnecPerTorrent  *int    `json:"max_connec_per_torrent,omitempty"`
	MaxUploads           *int    `json:"max_uploads,omitempty"`
	MaxUploadsPerTorrent *int    `json:"max_uploads_per_torrent,omitempty"`
	I2pEnabled           *bool   `json:"i2p_enabled,omitempty"`
	I2pAddress           *string `json:"i2p_address,omitempty"`
	I2pPort              *int    `json:"i2p_port,omitempty"`
	I2pMixedMode         *bool   `json:"i2p_mixed_mode,omitempty"`
	I2pPexEnabled        *bool   `json:"i2p_pex_enabled,omitempty"`
	ProxyType            *string `json:"proxy_type,omitempty"`
	ProxyIP              *string `json:"proxy_ip,omitempty"`
	ProxyPort            *int    `json:"proxy_port,omitempty"`
	ProxyAuthEnabled     *bool   `json:"proxy_auth_enabled,omitempty"`
	ProxyUsername        *string `json:"proxy_username,omitempty"`
	ProxyHostnameLookup  *bool   `json:"proxy_hostname_lookup,omitempty"`
	ProxyBittorrent      *bool   `json:"proxy_bittorrent,omitempty"`
	ProxyPeerConnections *bool   `json:"proxy_peer_connections,omitempty"`
	ProxyRss             *bool   `json:"proxy_rss,omitempty"`
	ProxyMisc            *bool   `json:"proxy_misc,omitempty"`
	IPFilterEnabled      *bool   `json:"ip_filter_enabled,omitempty"`
	IPFilterPath         *string `json:"ip_filter_path,omitempty"`
	IPFilterTrackers     *bool   `json:"ip_filter_trackers,omitempty"`
	BannedIPs            *string `json:"banned_IPs,omitempty"`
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

// ServerSettingsPatch is a write of Server settings: only the non-nil fields are sent.
// ProxyPassword is write-only: set it only to send a new password.
type ServerSettingsPatch struct {
	ServerSettings
	ProxyPassword *string `json:"proxy_password,omitempty"`
}

// SetServerSettings writes only the fields set in patch, as the json form value of setPreferences.
func (c *Client) SetServerSettings(ctx context.Context, patch ServerSettingsPatch) error {
	encoded, err := json.Marshal(patch)
	if err != nil {
		return err
	}
	if string(encoded) == "{}" {
		return nil
	}
	return c.post(ctx, "/api/v2/app/setPreferences", url.Values{"json": {string(encoded)}})
}
