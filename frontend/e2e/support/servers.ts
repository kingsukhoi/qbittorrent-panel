import { createHash, randomBytes } from "node:crypto";
import type { APIRequestContext } from "@playwright/test";

/** One qBittorrent Server of the e2e stack, as the panel lists it. */
export interface TestServer {
	/** The address the panel shows for the Server. */
	url: string;
	apiKey: string;
}

// Mirrors e2e/panel.e2e.yaml and e2e/scripts/stack.sh.
export const SERVER_ONE: TestServer = {
	url: "http://localhost:18081",
	apiKey: "qbt_e2eTestKeyServerOne000000000",
};
export const SERVER_TWO: TestServer = {
	url: "http://localhost:18082",
	apiKey: "qbt_e2eTestKeyServerTwo000000000",
};
/** Listed in the panel config, but nothing listens there. */
export const UNAVAILABLE_SERVER_URL = "http://localhost:18089";

/**
 * The second panel (e2e/panel.stub.yaml). It manages SERVER_ONE and the stub
 * Server, and no closed-port Server.
 */
export const STUB_PANEL_URL = "http://localhost:18090";
/**
 * The third panel (e2e/panel.three.yaml): SERVER_ONE, SERVER_TWO and the stub
 * Server, all working. The stub forwards to SERVER_TWO, so it reports
 * SERVER_TWO's settings: three columns where SERVER_TWO and the stub agree.
 */
export const THREE_SERVER_PANEL_URL = "http://localhost:18091";
/**
 * The fourth panel (e2e/panel.stubonly.yaml): only the stub Server. With the
 * stub on "refuse", "hang" or "forbidden", every Server of it is unavailable.
 */
export const STUB_ONLY_PANEL_URL = "http://localhost:18092";
/** The address the stub panel shows for the stub Server. */
export const STUB_SERVER_URL = "http://localhost:18083";
/**
 * Torrents of the stub Server live on SERVER_TWO: the stub forwards to it.
 * Seed them with SERVER_TWO and the helpers below.
 */
export const STUB_BACKEND = SERVER_TWO;

/**
 * How the stub Server behaves for the stub panel:
 * - "proxy": a working Server (forwards to SERVER_TWO)
 * - "refuse": connections are refused (unavailable)
 * - "hang": accepts requests and never answers (the panel gives up after 5 s)
 * - "files-error": works, except each torrent's file list request fails
 * - "prefs-no-upnp": works, except its settings leave out "upnp" (not supported)
 * - "forbidden": answers every request 403, like a rejected sign-in
 * Every test starts in "proxy" (support/test.ts resets it).
 */
export type StubMode = "proxy" | "refuse" | "hang" | "files-error" | "prefs-no-upnp" | "forbidden";

export async function setStubMode(
	request: APIRequestContext,
	mode: StubMode,
): Promise<void> {
	const res = await request.post(`http://localhost:18084/mode?m=${mode}`);
	if (!res.ok()) {
		throw new Error(`Setting the stub to "${mode}" failed: ${res.status()}`);
	}
}

function auth(server: TestServer) {
	return { Authorization: `Bearer ${server.apiKey}` };
}

/**
 * Builds a single-file .torrent (with metadata, unlike a bare magnet link) and
 * returns its bytes and v1 info hash. Random piece bytes make each one unique.
 */
export function makeTorrentFile(
	name: string,
	tracker?: string,
): { bytes: Buffer; hash: string } {
	const str = (b: Buffer) => Buffer.concat([Buffer.from(`${b.length}:`), b]);
	const pieces = randomBytes(20);
	const nameBytes = Buffer.from(name);
	const info = Buffer.concat([
		Buffer.from("d6:lengthi1024e4:name"),
		str(nameBytes),
		Buffer.from("12:piece lengthi16384e6:pieces"),
		str(pieces),
		Buffer.from("e"),
	]);
	const announce = tracker
		? Buffer.concat([Buffer.from("8:announce"), str(Buffer.from(tracker))])
		: Buffer.alloc(0);
	const bytes = Buffer.concat([
		Buffer.from("d"),
		announce,
		Buffer.from("4:info"),
		info,
		Buffer.from("e"),
	]);
	return { bytes, hash: createHash("sha1").update(info).digest("hex") };
}

/**
 * Adds a stopped one-file torrent, so it shows in the panel without
 * downloading anything. Resolves once qBittorrent lists it, with its
 * info hash (40 lowercase hex characters).
 */
export async function addStoppedTorrent(
	request: APIRequestContext,
	server: TestServer,
	name: string,
	options: { category?: string; tracker?: string } = {},
): Promise<string> {
	const { bytes, hash } = makeTorrentFile(name, options.tracker);
	const added = await request.post(`${server.url}/api/v2/torrents/add`, {
		headers: auth(server),
		multipart: {
			torrents: {
				name: `${name}.torrent`,
				mimeType: "application/x-bittorrent",
				buffer: bytes,
			},
			stopped: "true",
			...(options.category ? { category: options.category } : {}),
		},
	});
	if (!added.ok()) {
		throw new Error(`Adding "${name}" to ${server.url} failed: ${added.status()}`);
	}
	await waitUntilListed(request, server, hash, name);
	return hash;
}

/**
 * Adds a stopped torrent by magnet link. qBittorrent has no metadata for it,
 * so it has no file list. Resolves once qBittorrent lists it.
 */
export async function addStoppedMagnet(
	request: APIRequestContext,
	server: TestServer,
	name: string,
): Promise<void> {
	const hash = randomBytes(20).toString("hex");
	const magnet = `magnet:?xt=urn:btih:${hash}&dn=${encodeURIComponent(name)}`;
	const added = await request.post(`${server.url}/api/v2/torrents/add`, {
		headers: auth(server),
		multipart: { urls: magnet, stopped: "true" },
	});
	if (!added.ok()) {
		throw new Error(`Adding magnet "${name}" to ${server.url} failed: ${added.status()}`);
	}
	await waitUntilListed(request, server, hash, name);
}

/** Creates a category on the Server. */
export async function createCategory(
	request: APIRequestContext,
	server: TestServer,
	category: string,
): Promise<void> {
	const res = await request.post(`${server.url}/api/v2/torrents/createCategory`, {
		headers: auth(server),
		form: { category, savePath: "" },
	});
	if (!res.ok()) {
		throw new Error(`Creating category "${category}" on ${server.url} failed: ${res.status()}`);
	}
}

async function waitUntilListed(
	request: APIRequestContext,
	server: TestServer,
	hash: string,
	name: string,
): Promise<void> {
	for (let i = 0; i < 50; i++) {
		const list = await request.get(`${server.url}/api/v2/torrents/info`, {
			headers: auth(server),
		});
		const torrents = (await list.json()) as { hash: string }[];
		if (torrents.some((t) => t.hash === hash)) return;
		await new Promise((r) => setTimeout(r, 100));
	}
	throw new Error(`"${name}" never appeared on ${server.url}`);
}

/** Removes every torrent from the Server, so a test starts from an empty list. */
export async function removeAllTorrents(
	request: APIRequestContext,
	server: TestServer,
): Promise<void> {
	const res = await request.post(`${server.url}/api/v2/torrents/delete`, {
		headers: auth(server),
		form: { hashes: "all", deleteFiles: "true" },
	});
	if (!res.ok()) {
		throw new Error(`Clearing ${server.url} failed: ${res.status()}`);
	}
}

/** A name no other test or run uses, e.g. uniqueName("c1-one"). */
export function uniqueName(prefix: string): string {
	return `${prefix}-${randomBytes(4).toString("hex")}`;
}

/** Sets Server settings directly through qBittorrent's API, e.g. { max_uploads: 7 }. */
export async function setServerSettings(
	request: APIRequestContext,
	server: TestServer,
	settings: Record<string, boolean | number | string>,
): Promise<void> {
	const res = await request.post(`${server.url}/api/v2/app/setPreferences`, {
		headers: auth(server),
		form: { json: JSON.stringify(settings) },
	});
	if (!res.ok()) {
		throw new Error(`Setting ${Object.keys(settings).join(", ")} on ${server.url} failed: ${res.status()}`);
	}
}

/** A Server's settings as qBittorrent itself reports them, read past the panel. */
export async function getServerSettings(
	request: APIRequestContext,
	server: TestServer,
): Promise<Record<string, unknown>> {
	const res = await request.get(`${server.url}/api/v2/app/preferences`, { headers: auth(server) });
	if (!res.ok()) {
		throw new Error(`Reading the settings of ${server.url} failed: ${res.status()}`);
	}
	return res.json();
}

/**
 * qBittorrent 5.3.1's defaults for every shared Connection setting (all but the
 * Server-specific ones). Set on both Servers, every Connection section but
 * "Listening port" reads "all match": the containers pick different random
 * listen ports.
 */
export const CONNECTION_DEFAULTS: Record<string, boolean | number | string> = {
	bittorrent_protocol: 0,
	upnp: true,
	max_connec: 500,
	max_connec_per_torrent: 100,
	max_uploads: 20,
	max_uploads_per_torrent: 4,
	i2p_enabled: false,
	i2p_mixed_mode: false,
	i2p_pex_enabled: true,
	proxy_type: "None",
	proxy_ip: "",
	proxy_port: 8080,
	proxy_auth_enabled: false,
	proxy_username: "",
	proxy_password: "",
	proxy_hostname_lookup: false,
	proxy_bittorrent: true,
	proxy_peer_connections: false,
	proxy_rss: true,
	proxy_misc: true,
	ip_filter_enabled: false,
	ip_filter_trackers: false,
	banned_IPs: "",
	// Server-specific, but equal on both fresh containers.
	i2p_address: "127.0.0.1",
	i2p_port: 7656,
	ip_filter_path: "",
};

/** Puts both working Servers back on CONNECTION_DEFAULTS. Call it at the start of each Server settings test. */
export async function resetConnectionSettings(request: APIRequestContext): Promise<void> {
	for (const server of [SERVER_ONE, SERVER_TWO]) {
		await setServerSettings(request, server, CONNECTION_DEFAULTS);
	}
}
