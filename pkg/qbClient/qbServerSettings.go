package qbClient

import (
	"context"
	"encoding/json"
	"net/url"
)

// ServerSettings holds the Server settings the panel compares: qBittorrent's WebUI Connection and Advanced tabs.
// Rows the WebUI hides with libtorrent 2.1 on Linux have no field: disk_cache, disk_cache_ttl,
// enable_coalesce_read_write, memory_working_set_limit and mark_of_the_web.
// Each field is nil when qBittorrent did not return its key, so a missing setting reads as "not supported",
// never as zero or false.
// proxy_password has no field on purpose: qBittorrent returns it in plain text, and it is dropped on read.
// omitempty only matters for writing (see ServerSettingsPatch): a nil field is left out of the patch.
type ServerSettings struct {
	BittorrentProtocol                   *int    `json:"bittorrent_protocol,omitempty"`
	ListenPort                           *int    `json:"listen_port,omitempty"`
	Upnp                                 *bool   `json:"upnp,omitempty"`
	MaxConnec                            *int    `json:"max_connec,omitempty"`
	MaxConnecPerTorrent                  *int    `json:"max_connec_per_torrent,omitempty"`
	MaxUploads                           *int    `json:"max_uploads,omitempty"`
	MaxUploadsPerTorrent                 *int    `json:"max_uploads_per_torrent,omitempty"`
	I2pEnabled                           *bool   `json:"i2p_enabled,omitempty"`
	I2pAddress                           *string `json:"i2p_address,omitempty"`
	I2pPort                              *int    `json:"i2p_port,omitempty"`
	I2pMixedMode                         *bool   `json:"i2p_mixed_mode,omitempty"`
	I2pPexEnabled                        *bool   `json:"i2p_pex_enabled,omitempty"`
	ProxyType                            *string `json:"proxy_type,omitempty"`
	ProxyIP                              *string `json:"proxy_ip,omitempty"`
	ProxyPort                            *int    `json:"proxy_port,omitempty"`
	ProxyAuthEnabled                     *bool   `json:"proxy_auth_enabled,omitempty"`
	ProxyUsername                        *string `json:"proxy_username,omitempty"`
	ProxyHostnameLookup                  *bool   `json:"proxy_hostname_lookup,omitempty"`
	ProxyBittorrent                      *bool   `json:"proxy_bittorrent,omitempty"`
	ProxyPeerConnections                 *bool   `json:"proxy_peer_connections,omitempty"`
	ProxyRss                             *bool   `json:"proxy_rss,omitempty"`
	ProxyMisc                            *bool   `json:"proxy_misc,omitempty"`
	IPFilterEnabled                      *bool   `json:"ip_filter_enabled,omitempty"`
	IPFilterPath                         *string `json:"ip_filter_path,omitempty"`
	IPFilterTrackers                     *bool   `json:"ip_filter_trackers,omitempty"`
	BannedIPs                            *string `json:"banned_IPs,omitempty"`
	ResumeDataStorageType                *string `json:"resume_data_storage_type,omitempty"`
	TorrentContentRemoveOption           *string `json:"torrent_content_remove_option,omitempty"`
	CurrentNetworkInterface              *string `json:"current_network_interface,omitempty"`
	CurrentInterfaceAddress              *string `json:"current_interface_address,omitempty"`
	SaveResumeDataInterval               *int    `json:"save_resume_data_interval,omitempty"`
	SaveStatisticsInterval               *int    `json:"save_statistics_interval,omitempty"`
	TorrentFileSizeLimit                 *int    `json:"torrent_file_size_limit,omitempty"`
	ConfirmTorrentRecheck                *bool   `json:"confirm_torrent_recheck,omitempty"`
	RecheckCompletedTorrents             *bool   `json:"recheck_completed_torrents,omitempty"`
	AppInstanceName                      *string `json:"app_instance_name,omitempty"`
	RefreshInterval                      *int    `json:"refresh_interval,omitempty"`
	ResolvePeerHostNames                 *bool   `json:"resolve_peer_host_names,omitempty"`
	ResolvePeerCountries                 *bool   `json:"resolve_peer_countries,omitempty"`
	ConfirmRemoveAllTags                 *bool   `json:"confirm_remove_all_tags,omitempty"`
	ConfirmRemoveTrackerFromAllTorrents  *bool   `json:"confirm_remove_tracker_from_all_torrents,omitempty"`
	ReannounceWhenAddressChanged         *bool   `json:"reannounce_when_address_changed,omitempty"`
	EnableEmbeddedTracker                *bool   `json:"enable_embedded_tracker,omitempty"`
	EmbeddedTrackerPort                  *int    `json:"embedded_tracker_port,omitempty"`
	EmbeddedTrackerPortForwarding        *bool   `json:"embedded_tracker_port_forwarding,omitempty"`
	IgnoreSslErrors                      *bool   `json:"ignore_ssl_errors,omitempty"`
	PythonExecutablePath                 *string `json:"python_executable_path,omitempty"`
	StartPaused                          *bool   `json:"start_paused,omitempty"`
	ShutdownTimeout                      *int    `json:"shutdown_timeout,omitempty"`
	BdecodeDepthLimit                    *int    `json:"bdecode_depth_limit,omitempty"`
	BdecodeTokenLimit                    *int    `json:"bdecode_token_limit,omitempty"`
	AsyncIoThreads                       *int    `json:"async_io_threads,omitempty"`
	HashingThreads                       *int    `json:"hashing_threads,omitempty"`
	FilePoolSize                         *int    `json:"file_pool_size,omitempty"`
	CheckingMemoryUse                    *int    `json:"checking_memory_use,omitempty"`
	DiskQueueSize                        *int    `json:"disk_queue_size,omitempty"`
	DiskIoType                           *int    `json:"disk_io_type,omitempty"`
	DiskIoReadMode                       *int    `json:"disk_io_read_mode,omitempty"`
	DiskIoWriteMode                      *int    `json:"disk_io_write_mode,omitempty"`
	EnablePieceExtentAffinity            *bool   `json:"enable_piece_extent_affinity,omitempty"`
	EnableUploadSuggestions              *bool   `json:"enable_upload_suggestions,omitempty"`
	SendBufferWatermark                  *int    `json:"send_buffer_watermark,omitempty"`
	SendBufferLowWatermark               *int    `json:"send_buffer_low_watermark,omitempty"`
	SendBufferWatermarkFactor            *int    `json:"send_buffer_watermark_factor,omitempty"`
	ConnectionSpeed                      *int    `json:"connection_speed,omitempty"`
	SeedingOutgoingConnections           *bool   `json:"seeding_outgoing_connections,omitempty"`
	SocketSendBufferSize                 *int    `json:"socket_send_buffer_size,omitempty"`
	SocketReceiveBufferSize              *int    `json:"socket_receive_buffer_size,omitempty"`
	SocketBacklogSize                    *int    `json:"socket_backlog_size,omitempty"`
	OutgoingPortsMin                     *int    `json:"outgoing_ports_min,omitempty"`
	OutgoingPortsMax                     *int    `json:"outgoing_ports_max,omitempty"`
	UpnpLeaseDuration                    *int    `json:"upnp_lease_duration,omitempty"`
	PeerTos                              *int    `json:"peer_tos,omitempty"`
	UtpTCPMixedMode                      *int    `json:"utp_tcp_mixed_mode,omitempty"`
	HostnameCacheTTL                     *int    `json:"hostname_cache_ttl,omitempty"`
	IdnSupportEnabled                    *bool   `json:"idn_support_enabled,omitempty"`
	EnableMultiConnectionsFromSameIP     *bool   `json:"enable_multi_connections_from_same_ip,omitempty"`
	EnableMultiConnectionsFromSamePeerID *bool   `json:"enable_multi_connections_from_same_peer_id,omitempty"`
	ValidateHTTPSTrackerCertificate      *bool   `json:"validate_https_tracker_certificate,omitempty"`
	SsrfMitigation                       *bool   `json:"ssrf_mitigation,omitempty"`
	BlockPeersOnPrivilegedPorts          *bool   `json:"block_peers_on_privileged_ports,omitempty"`
	UploadSlotsBehavior                  *int    `json:"upload_slots_behavior,omitempty"`
	UploadChokingAlgorithm               *int    `json:"upload_choking_algorithm,omitempty"`
	AnnounceToAllTrackers                *bool   `json:"announce_to_all_trackers,omitempty"`
	AnnounceToAllTiers                   *bool   `json:"announce_to_all_tiers,omitempty"`
	AnnounceIP                           *string `json:"announce_ip,omitempty"`
	AnnouncePort                         *int    `json:"announce_port,omitempty"`
	MaxConcurrentHTTPAnnounces           *int    `json:"max_concurrent_http_announces,omitempty"`
	StopTrackerTimeout                   *int    `json:"stop_tracker_timeout,omitempty"`
	PeerTurnover                         *int    `json:"peer_turnover,omitempty"`
	PeerTurnoverCutoff                   *int    `json:"peer_turnover_cutoff,omitempty"`
	PeerTurnoverInterval                 *int    `json:"peer_turnover_interval,omitempty"`
	RequestQueueSize                     *int    `json:"request_queue_size,omitempty"`
	MaxOutstandingBlockRequests          *int    `json:"max_outstanding_block_requests,omitempty"`
	DhtBootstrapNodes                    *string `json:"dht_bootstrap_nodes,omitempty"`
	WebtorrentStunServer                 *string `json:"webtorrent_stun_server,omitempty"`
	I2pInboundQuantity                   *int    `json:"i2p_inbound_quantity,omitempty"`
	I2pOutboundQuantity                  *int    `json:"i2p_outbound_quantity,omitempty"`
	I2pInboundLength                     *int    `json:"i2p_inbound_length,omitempty"`
	I2pOutboundLength                    *int    `json:"i2p_outbound_length,omitempty"`
	I2pInboundLengthVariance             *int    `json:"i2p_inbound_length_variance,omitempty"`
	I2pOutboundLengthVariance            *int    `json:"i2p_outbound_length_variance,omitempty"`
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
