// The Server settings model: field definitions and row building. Pure, no UI.
// Vocabulary follows GLOSSARY.md (Server, Unavailable server, Server-specific setting).

export type SettingValue = boolean | number | string;

/**
 * One Server's Reported values, keyed by qBittorrent key. A key that is
 * missing means the Server does not support the setting.
 */
export type ServerValues = Partial<Record<string, SettingValue>>;

export type SettingKind =
	| { type: "bool" }
	| { type: "enum"; options: { value: SettingValue; label: string }[] }
	| {
			type: "number";
			unit?: string;
			/**
			 * How many of qBittorrent's API units make one shown unit, e.g. 1024
			 * for a byte-based setting shown in KiB. Values stay in API units;
			 * only showing and typing them converts.
			 */
			scale?: number;
			/**
			 * 0 and every negative value mean "unlimited", so they count as the same
			 * value when a write is checked. The page still shows the actual number.
			 */
			zeroOrLessIsUnlimited?: boolean;
	  }
	| { type: "text" }
	| { type: "password" };

export interface SettingDef {
	/** qBittorrent's preference key, e.g. "listen_port". */
	key: string;
	label: string;
	tab: "Connection" | "Advanced";
	section: string;
	kind: SettingKind;
	/** Compared across Servers but never copied between them. */
	serverSpecific?: boolean;
}

/** A Server's column: its values, or null for an Unavailable server. */
export interface ServerColumn {
	server: string;
	values: ServerValues | null;
}

/**
 * One Server's cell in a row. differs is true when the value is not the row's
 * majority value. A setting the Server did not report is "unsupported"; every
 * cell of an Unavailable server is "unavailable". A password is write-only:
 * the panel never reads it, so its cell is "hidden".
 */
export type Cell =
	| { server: string; state: "value"; value: SettingValue; differs: boolean }
	| { server: string; state: "unsupported"; differs: false }
	| { server: string; state: "unavailable"; differs: false }
	| { server: string; state: "hidden"; differs: false };

export interface Row {
	def: SettingDef;
	cells: Cell[];
	differs: boolean;
}

export interface Section {
	tab: SettingDef["tab"];
	section: string;
	rows: Row[];
	/** How many rows differ between Servers. */
	differCount: number;
	/** "N differ" or "all match". */
	summary: string;
}

function buildRow(def: SettingDef, columns: ServerColumn[]): Row {
	const counts = new Map<SettingValue, number>();
	for (const { values } of columns) {
		const value = values?.[def.key];
		if (value === undefined) continue;
		counts.set(value, (counts.get(value) ?? 0) + 1);
	}
	// The single most common value. A tie has no majority: every cell then differs.
	let majority: SettingValue | undefined;
	let best = 0;
	for (const [value, n] of counts) {
		if (n > best) {
			majority = value;
			best = n;
		} else if (n === best) {
			majority = undefined;
		}
	}
	const differs = counts.size > 1;
	const cells = columns.map(({ server, values }): Cell => {
		if (values === null)
			return { server, state: "unavailable", differs: false };
		if (def.kind.type === "password")
			return { server, state: "hidden", differs: false };
		const value = values[def.key];
		if (value === undefined)
			return { server, state: "unsupported", differs: false };
		return {
			server,
			state: "value",
			value,
			differs: differs && value !== majority,
		};
	});
	return { def, cells, differs };
}

/** Groups the settings into tab › section, each row comparing every Server's value. */
export function buildSections(
	defs: SettingDef[],
	columns: ServerColumn[],
): Section[] {
	const sections: Section[] = [];
	for (const def of defs) {
		let section = sections.find(
			(s) => s.tab === def.tab && s.section === def.section,
		);
		if (!section) {
			section = {
				tab: def.tab,
				section: def.section,
				rows: [],
				differCount: 0,
				summary: "",
			};
			sections.push(section);
		}
		section.rows.push(buildRow(def, columns));
	}
	for (const section of sections) {
		section.differCount = section.rows.filter((r) => r.differs).length;
		section.summary =
			section.differCount > 0 ? `${section.differCount} differ` : "all match";
	}
	return sections;
}

/** A Reported value as the page shows it. */
export function formatValue(def: SettingDef, value: SettingValue): string {
	const { kind } = def;
	switch (kind.type) {
		case "bool":
			return value ? "On" : "Off";
		case "enum":
			return (
				kind.options.find((o) => o.value === value)?.label ?? String(value)
			);
		case "number": {
			// The actual number, never a label such as "unlimited" or "disabled".
			// A negative value has no unit: "-1 s" would read as minus one second.
			if (typeof value === "number" && value < 0) return String(value);
			const shown =
				kind.scale && typeof value === "number"
					? Math.round((value / kind.scale) * 100) / 100
					: value;
			return kind.unit ? `${shown} ${kind.unit}` : String(shown);
		}
		default:
			return String(value);
	}
}

/**
 * A Reported value as a number, text or password input offers it for editing,
 * in the unit the page shows. Exact, not rounded, so keeping it unchanged
 * gives back the same value.
 */
export function toInputValue(def: SettingDef, value: SettingValue): string {
	const { kind } = def;
	if (kind.type === "number" && kind.scale && typeof value === "number") {
		return String(value / kind.scale);
	}
	return String(value);
}

/**
 * What a number, text or password input holds, as the value to draft: a
 * number in the page's unit becomes qBittorrent's API unit, rounded to whole
 * bytes. null when there is nothing to draft: an invalid number (see
 * inputError), or an empty password.
 */
export function fromInputValue(
	def: SettingDef,
	typed: string,
): SettingValue | null {
	const { kind } = def;
	switch (kind.type) {
		case "number": {
			const n = Number(typed);
			if (typed.trim() === "" || !Number.isFinite(n)) return null;
			if (kind.scale) return Math.round(n * kind.scale);
			// qBittorrent's API units are whole numbers; one fraction would make
			// the Server's whole Apply fail.
			return Number.isInteger(n) ? n : null;
		}
		case "password":
			return typed === "" ? null : typed;
		default:
			return typed;
	}
}

/**
 * How to fix what a number, text or password input holds, or null when it is
 * valid. Only numbers can be invalid: text may be empty, and an empty password
 * means "keep the old one".
 */
export function inputError(def: SettingDef, typed: string): string | null {
	const { kind } = def;
	if (kind.type !== "number" || fromInputValue(def, typed) !== null) {
		return null;
	}
	return `Enter a ${kind.scale ? "number" : "whole number"}, or press Esc to cancel.`;
}

const bool = (key: string, label: string, section: string): SettingDef => ({
	key,
	label,
	tab: "Connection",
	section,
	kind: { type: "bool" },
});
const number = (
	key: string,
	label: string,
	section: string,
	extra: Partial<Extract<SettingKind, { type: "number" }>> = {},
): SettingDef => ({
	key,
	label,
	tab: "Connection",
	section,
	kind: { type: "number", ...extra },
});
const text = (key: string, label: string, section: string): SettingDef => ({
	key,
	label,
	tab: "Connection",
	section,
	kind: { type: "text" },
});
const serverSpecific = (def: SettingDef): SettingDef => ({
	...def,
	serverSpecific: true,
});

/**
 * The settings of qBittorrent 5.3.1's WebUI Connection tab, in its order.
 * See "Field list (verified)" in .scratch/server-settings/spec.md.
 */
export const CONNECTION_SETTINGS: SettingDef[] = [
	{
		key: "bittorrent_protocol",
		label: "Peer connection protocol",
		tab: "Connection",
		section: "Listening port",
		kind: {
			type: "enum",
			options: [
				{ value: 0, label: "TCP and μTP" },
				{ value: 1, label: "TCP" },
				{ value: 2, label: "μTP" },
			],
		},
	},
	serverSpecific(
		number(
			"listen_port",
			"Port used for incoming connections",
			"Listening port",
		),
	),
	bool(
		"upnp",
		"Use UPnP / NAT-PMP port forwarding from my router",
		"Listening port",
	),
	number(
		"max_connec",
		"Global maximum number of connections",
		"Connections limits",
		{
			zeroOrLessIsUnlimited: true,
		},
	),
	number(
		"max_connec_per_torrent",
		"Maximum number of connections per torrent",
		"Connections limits",
		{
			zeroOrLessIsUnlimited: true,
		},
	),
	number(
		"max_uploads",
		"Global maximum number of upload slots",
		"Connections limits",
		{
			zeroOrLessIsUnlimited: true,
		},
	),
	number(
		"max_uploads_per_torrent",
		"Maximum number of upload slots per torrent",
		"Connections limits",
		{
			zeroOrLessIsUnlimited: true,
		},
	),
	bool("i2p_enabled", "I2P (experimental)", "I2P"),
	serverSpecific(text("i2p_address", "Host", "I2P")),
	serverSpecific(number("i2p_port", "Port", "I2P")),
	bool("i2p_mixed_mode", "Mixed mode", "I2P"),
	bool("i2p_pex_enabled", "Enable PeX for I2P torrents", "I2P"),
	{
		key: "proxy_type",
		label: "Type",
		tab: "Connection",
		section: "Proxy server",
		kind: {
			type: "enum",
			options: [
				{ value: "None", label: "(None)" },
				{ value: "SOCKS4", label: "SOCKS4" },
				{ value: "SOCKS5", label: "SOCKS5" },
				{ value: "HTTP", label: "HTTP" },
			],
		},
	},
	text("proxy_ip", "Host", "Proxy server"),
	number("proxy_port", "Port", "Proxy server"),
	bool("proxy_auth_enabled", "Authentication", "Proxy server"),
	text("proxy_username", "Username", "Proxy server"),
	{
		key: "proxy_password",
		label: "Password",
		tab: "Connection",
		section: "Proxy server",
		kind: { type: "password" },
	},
	bool(
		"proxy_hostname_lookup",
		"Perform hostname lookup via proxy",
		"Proxy server",
	),
	bool("proxy_bittorrent", "Use proxy for BitTorrent purposes", "Proxy server"),
	bool(
		"proxy_peer_connections",
		"Use proxy for peer connections",
		"Proxy server",
	),
	bool("proxy_rss", "Use proxy for RSS purposes", "Proxy server"),
	bool("proxy_misc", "Use proxy for general purposes", "Proxy server"),
	bool("ip_filter_enabled", "IP Filtering", "IP filtering"),
	serverSpecific(
		text("ip_filter_path", "Filter path (.dat, .p2p, .p2b)", "IP filtering"),
	),
	bool("ip_filter_trackers", "Apply to trackers", "IP filtering"),
	text("banned_IPs", "Manually banned IP addresses", "IP filtering"),
];

const KIB = 1024;
const MIB = 1024 * 1024;

const enumOf = (
	key: string,
	label: string,
	section: string,
	options: [SettingValue, string][],
): SettingDef => ({
	key,
	label,
	tab: "Connection",
	section,
	kind: {
		type: "enum",
		options: options.map(([value, label]) => ({ value, label })),
	},
});

const QBT = "qBittorrent";
const LT = "libtorrent";
const DISK_IO_MODES: [SettingValue, string][] = [
	[0, "Disable OS cache"],
	[1, "Enable OS cache"],
];

/**
 * The settings of qBittorrent 5.3.1's WebUI Advanced tab, in its order. Rows
 * the WebUI hides with libtorrent 2.1 on Linux are left out: disk_cache,
 * disk_cache_ttl, enable_coalesce_read_write, memory_working_set_limit and
 * mark_of_the_web. See "Field list (verified)" in .scratch/server-settings/spec.md.
 */
export const ADVANCED_SETTINGS: SettingDef[] = [
	enumOf("resume_data_storage_type", "Resume data storage type", QBT, [
		["Legacy", "Fastresume files"],
		["SQLite", "SQLite database (experimental)"],
	]),
	enumOf(
		"torrent_content_remove_option",
		"Torrent content removing mode",
		QBT,
		[
			["Delete", "Delete files permanently"],
			["MoveToTrash", "Move files to trash (if possible)"],
		],
	),
	serverSpecific(text("current_network_interface", "Network interface", QBT)),
	serverSpecific(
		text("current_interface_address", "Optional IP address to bind to", QBT),
	),
	number("save_resume_data_interval", "Save resume data interval", QBT, {
		unit: "min",
	}),
	number("save_statistics_interval", "Save statistics interval", QBT, {
		unit: "min",
	}),
	number("torrent_file_size_limit", ".torrent file size limit", QBT, {
		unit: "MiB",
		scale: MIB,
	}),
	bool("confirm_torrent_recheck", "Confirm torrent recheck", QBT),
	bool("recheck_completed_torrents", "Recheck torrents on completion", QBT),
	serverSpecific(
		text("app_instance_name", "Customize application instance name", QBT),
	),
	number("refresh_interval", "Refresh interval", QBT, { unit: "ms" }),
	bool("resolve_peer_host_names", "Resolve peer host names", QBT),
	bool("resolve_peer_countries", "Resolve peer countries", QBT),
	bool("confirm_remove_all_tags", "Confirm removal of all tags", QBT),
	bool(
		"confirm_remove_tracker_from_all_torrents",
		"Confirm removal of tracker from all torrents",
		QBT,
	),
	bool(
		"reannounce_when_address_changed",
		"Reannounce to all trackers when IP or port changed",
		QBT,
	),
	bool("enable_embedded_tracker", "Enable embedded tracker", QBT),
	serverSpecific(number("embedded_tracker_port", "Embedded tracker port", QBT)),
	bool(
		"embedded_tracker_port_forwarding",
		"Enable port forwarding for embedded tracker",
		QBT,
	),
	bool("ignore_ssl_errors", "Ignore SSL errors", QBT),
	text("python_executable_path", "Python executable path", QBT),
	bool("start_paused", "Start BitTorrent session in paused state", QBT),
	number("shutdown_timeout", "BitTorrent session shutdown timeout", QBT, {
		unit: "s",
	}),

	number("bdecode_depth_limit", "Bdecode depth limit", LT),
	number("bdecode_token_limit", "Bdecode token limit", LT),
	number("async_io_threads", "Asynchronous I/O threads", LT),
	number("hashing_threads", "Hashing threads", LT),
	number("file_pool_size", "File pool size", LT),
	number(
		"checking_memory_use",
		"Outstanding memory when checking torrents",
		LT,
		{
			unit: "MiB",
		},
	),
	number("disk_queue_size", "Disk queue size", LT, { unit: "KiB", scale: KIB }),
	enumOf("disk_io_type", "Disk IO type", LT, [
		[0, "Default"],
		[1, "Memory mapped files"],
		[2, "POSIX-compliant"],
		[3, "Simple pread/pwrite"],
		[4, "Pread/pwrite"],
	]),
	enumOf("disk_io_read_mode", "Disk IO read mode", LT, DISK_IO_MODES),
	enumOf("disk_io_write_mode", "Disk IO write mode", LT, [
		...DISK_IO_MODES,
		[2, "Write-through"],
	]),
	bool("enable_piece_extent_affinity", "Use piece extent affinity", LT),
	bool("enable_upload_suggestions", "Send upload piece suggestions", LT),
	number("send_buffer_watermark", "Send buffer watermark", LT, { unit: "KiB" }),
	number("send_buffer_low_watermark", "Send buffer low watermark", LT, {
		unit: "KiB",
	}),
	number("send_buffer_watermark_factor", "Send buffer watermark factor", LT, {
		unit: "%",
	}),
	number("connection_speed", "Outgoing connections per second", LT),
	bool(
		"seeding_outgoing_connections",
		"Make outgoing connections for seeding torrents",
		LT,
	),
	number("socket_send_buffer_size", "Socket send buffer size", LT, {
		unit: "KiB",
		scale: KIB,
	}),
	number("socket_receive_buffer_size", "Socket receive buffer size", LT, {
		unit: "KiB",
		scale: KIB,
	}),
	number("socket_backlog_size", "Socket backlog size", LT),
	number("outgoing_ports_min", "Outgoing ports (Min)", LT),
	number("outgoing_ports_max", "Outgoing ports (Max)", LT),
	number("upnp_lease_duration", "UPnP lease duration", LT, {
		unit: "s",
	}),
	number("peer_tos", "Differentiated Services Code Point (DSCP)", LT),
	enumOf("utp_tcp_mixed_mode", "μTP-TCP mixed mode algorithm", LT, [
		[0, "Prefer TCP"],
		[1, "Peer proportional (throttles TCP)"],
	]),
	number(
		"hostname_cache_ttl",
		"Internal hostname resolver cache expiry interval",
		LT,
		{ unit: "s" },
	),
	bool(
		"idn_support_enabled",
		"Support internationalized domain name (IDN)",
		LT,
	),
	bool(
		"enable_multi_connections_from_same_ip",
		"Allow multiple connections from the same IP address",
		LT,
	),
	bool(
		"enable_multi_connections_from_same_peer_id",
		"Allow multiple connections from the same peer ID",
		LT,
	),
	bool(
		"validate_https_tracker_certificate",
		"Validate HTTPS tracker certificates",
		LT,
	),
	bool("ssrf_mitigation", "Server-side request forgery (SSRF) mitigation", LT),
	bool(
		"block_peers_on_privileged_ports",
		"Disallow connection to peers on privileged ports",
		LT,
	),
	enumOf("upload_slots_behavior", "Upload slots behavior", LT, [
		[0, "Fixed slots"],
		[1, "Upload rate based"],
	]),
	enumOf("upload_choking_algorithm", "Upload choking algorithm", LT, [
		[0, "Round-robin"],
		[1, "Fastest upload"],
		[2, "Anti-leech"],
	]),
	bool(
		"announce_to_all_trackers",
		"Always announce to all trackers in a tier",
		LT,
	),
	bool("announce_to_all_tiers", "Always announce to all tiers", LT),
	serverSpecific(text("announce_ip", "IP address reported to trackers", LT)),
	serverSpecific(number("announce_port", "Port reported to trackers", LT)),
	number("max_concurrent_http_announces", "Max concurrent HTTP announces", LT),
	number("stop_tracker_timeout", "Stop tracker timeout", LT, {
		unit: "s",
	}),
	number("peer_turnover", "Peer turnover disconnect percentage", LT, {
		unit: "%",
	}),
	number("peer_turnover_cutoff", "Peer turnover threshold percentage", LT, {
		unit: "%",
	}),
	number("peer_turnover_interval", "Peer turnover disconnect interval", LT, {
		unit: "s",
	}),
	number(
		"request_queue_size",
		"Maximum outstanding requests to a single peer",
		LT,
	),
	number(
		"max_outstanding_block_requests",
		"Maximum outstanding block requests",
		LT,
	),
	text("dht_bootstrap_nodes", "DHT bootstrap nodes", LT),
	text("webtorrent_stun_server", "WebTorrent STUN server", LT),
	number("i2p_inbound_quantity", "I2P inbound quantity", LT),
	number("i2p_outbound_quantity", "I2P outbound quantity", LT),
	number("i2p_inbound_length", "I2P inbound length", LT),
	number("i2p_outbound_length", "I2P outbound length", LT),
	number("i2p_inbound_length_variance", "I2P inbound length variance", LT),
	number("i2p_outbound_length_variance", "I2P outbound length variance", LT),
].map((def) => ({ ...def, tab: "Advanced" }));

/** Every Server setting the page shows: the Connection tab, then the Advanced tab. */
export const SERVER_SETTINGS: SettingDef[] = [
	...CONNECTION_SETTINGS,
	...ADVANCED_SETTINGS,
];

/**
 * The GraphQL field that carries a setting: qBittorrent's key in PascalCase,
 * e.g. "listen_port" → "ListenPort", "banned_IPs" → "BannedIPs".
 */
export function graphqlField(key: string): string {
	return key
		.split("_")
		.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
		.join("");
}

/** A Server's GraphQL settings entry as ServerValues: a null field is a setting the Server does not support. */
export function toServerValues(
	defs: SettingDef[],
	entry: Record<string, SettingValue | null | undefined>,
): ServerValues {
	const values: ServerValues = {};
	for (const def of defs) {
		const value = entry[graphqlField(def.key)];
		if (value !== null && value !== undefined) values[def.key] = value;
	}
	return values;
}

/** Drafts by Server, then by qBittorrent key: values edited but not yet applied. */
export type Drafts = Partial<
	Record<string, Partial<Record<string, SettingValue>>>
>;

/**
 * Sets one Server's Draft for a setting. A value equal to the Reported value
 * is no change, so it removes the Draft instead.
 */
export function setDraft(
	drafts: Drafts,
	server: string,
	key: string,
	value: SettingValue,
	reported: SettingValue | undefined,
): Drafts {
	if (value === reported) return undoDraft(drafts, server, key);
	return { ...drafts, [server]: { ...drafts[server], [key]: value } };
}

/** Removes one Server's Draft for a setting. */
export function undoDraft(drafts: Drafts, server: string, key: string): Drafts {
	const { [key]: _removed, ...rest } = drafts[server] ?? {};
	const { [server]: _server, ...others } = drafts;
	return Object.keys(rest).length > 0 ? { ...others, [server]: rest } : others;
}

/**
 * True when a bulk action may draft the setting on other Servers. A
 * Server-specific setting is never copied; the proxy password is never read,
 * so there is no value to copy.
 */
export function isCopyable(def: SettingDef): boolean {
	return !def.serverSpecific && def.kind.type !== "password";
}

/**
 * "Use this value on every server": drafts the value on every Server in the
 * row. A Server that does not report the setting is skipped; an Unavailable
 * server's values are unknown, so it gets the Draft.
 */
export function draftOnEveryServer(
	drafts: Drafts,
	def: SettingDef,
	columns: ServerColumn[],
	value: SettingValue,
): Drafts {
	if (!isCopyable(def)) return drafts;
	let next = drafts;
	for (const { server, values } of columns) {
		const reported = values?.[def.key];
		if (values !== null && reported === undefined) continue;
		next = setDraft(next, server, def.key, value, reported);
	}
	return next;
}

/**
 * "Copy this server's values to…": drafts the source Server's values, as its
 * column shows them (its Drafts, else its Reported values), on each target,
 * for the settings where they differ. A setting that is not
 * copyable, or that the source or a target does not report, is skipped. An
 * Unavailable server's values are unknown, so it gets every copyable value.
 */
export function copyServerValues(
	drafts: Drafts,
	defs: SettingDef[],
	columns: ServerColumn[],
	source: string,
	targets: string[],
): Drafts {
	const sourceValues = columns.find((c) => c.server === source)?.values;
	if (!sourceValues) return drafts;
	let next = drafts;
	for (const { server, values } of columns) {
		if (server === source || !targets.includes(server)) continue;
		for (const def of defs) {
			if (!isCopyable(def)) continue;
			const sourceReported = sourceValues[def.key];
			if (sourceReported === undefined) continue;
			const value = drafts[source]?.[def.key] ?? sourceReported;
			const reported = values?.[def.key];
			if (values !== null && reported === undefined) continue;
			next = setDraft(next, server, def.key, value, reported);
		}
	}
	return next;
}

/** The toolbar's "N changes on M servers". */
export function draftSummary(drafts: Drafts): {
	changes: number;
	servers: number;
} {
	const counts = Object.values(drafts).map((d) => Object.keys(d ?? {}).length);
	return {
		changes: counts.reduce((a, b) => a + b, 0),
		servers: counts.filter((n) => n > 0).length,
	};
}

/** One setting of a Server's apply plan. old is undefined when it is unknown (password, Unavailable server). */
export interface PlannedChange {
	def: SettingDef;
	old: SettingValue | undefined;
	new: SettingValue;
}

/** What Apply sends to one Server: the patch, and each setting's old → new for the confirmation. */
export interface ServerPlan {
	server: string;
	patch: Record<string, SettingValue>;
	changes: PlannedChange[];
}

/**
 * The apply plan: for each Server with Drafts, in column order, a patch of
 * only its Drafts. A setting an available Server does not report is skipped.
 * An Unavailable server's values are unknown, so all its Drafts are sent.
 */
export function buildApplyPlan(
	defs: SettingDef[],
	columns: ServerColumn[],
	drafts: Drafts,
): ServerPlan[] {
	const plan: ServerPlan[] = [];
	for (const { server, values } of columns) {
		const serverDrafts = drafts[server] ?? {};
		const changes: PlannedChange[] = [];
		for (const def of defs) {
			const value = serverDrafts[def.key];
			if (value === undefined) continue;
			const old = values?.[def.key];
			const supported =
				values === null || def.kind.type === "password" || old !== undefined;
			if (supported) changes.push({ def, old, new: value });
		}
		if (changes.length === 0) continue;
		plan.push({
			server,
			patch: Object.fromEntries(changes.map((c) => [c.def.key, c.new])),
			changes,
		});
	}
	return plan;
}

/** A setting the Server reports differently from the value Apply sent: "sent X, server reports Y". */
export interface UnappliedChange {
	def: SettingDef;
	sent: SettingValue;
	/** undefined when the Server no longer reports the setting. */
	reported: SettingValue | undefined;
}

/**
 * How one Server's write went. reported is the re-read, or null when the write
 * worked but the re-read failed.
 */
export type WriteOutcome =
	{ written: false } | { written: true; reported: ServerValues | null };

/** True when two values of a setting mean the same thing, e.g. 0 and -1 for "unlimited". */
function sameValue(def: SettingDef, a: SettingValue, b: SettingValue): boolean {
	if (a === b) return true;
	return (
		def.kind.type === "number" &&
		def.kind.zeroOrLessIsUnlimited === true &&
		typeof a === "number" &&
		typeof b === "number" &&
		a <= 0 &&
		b <= 0
	);
}

/**
 * After one Server's write: the Drafts to keep, and its Unapplied changes.
 * A successful write clears the Drafts it sent; a failed one keeps them all,
 * so Retry has something to send. The proxy password is never compared.
 */
export function reconcile(
	plan: ServerPlan,
	drafts: Drafts,
	outcome: WriteOutcome,
): { drafts: Drafts; unapplied: UnappliedChange[] } {
	if (!outcome.written) return { drafts, unapplied: [] };
	let kept = drafts;
	for (const { def } of plan.changes)
		kept = undoDraft(kept, plan.server, def.key);
	const { reported } = outcome;
	if (reported === null) return { drafts: kept, unapplied: [] };
	const unapplied: UnappliedChange[] = [];
	for (const { def, new: sent } of plan.changes) {
		if (def.kind.type === "password") continue;
		const value = reported[def.key];
		if (value === undefined || !sameValue(def, sent, value)) {
			unapplied.push({ def, sent, reported: value });
		}
	}
	return { drafts: kept, unapplied };
}
