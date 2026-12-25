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
	| { type: "number"; unit?: string; zeroOrLessIsUnlimited?: boolean }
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
		case "number":
			if (
				kind.zeroOrLessIsUnlimited &&
				typeof value === "number" &&
				value <= 0
			) {
				return "unlimited";
			}
			return kind.unit ? `${value} ${kind.unit}` : String(value);
		default:
			return String(value);
	}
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
