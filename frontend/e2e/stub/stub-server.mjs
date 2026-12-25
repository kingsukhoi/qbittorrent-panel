// A controllable stand-in for a qBittorrent Server, for the e2e tests.
// It listens on STUB_PORT and, by mode, forwards to a real qBittorrent
// (STUB_TARGET) or misbehaves. Tests switch the mode on CONTROL_PORT:
//   POST http://localhost:<CONTROL_PORT>/mode?m=<mode>
// Modes:
//   proxy        forward every request to the real Server
//   refuse       stop listening: connections are refused
//   hang         accept requests and never answer
//   files-error  forward, except /api/v2/torrents/files answers 500
//   prefs-no-upnp  forward, except the "upnp" key is left out of
//                  /api/v2/app/preferences (a setting the Server does not report)
//   forbidden    answer every request 403, as qBittorrent does for a wrong API key
import http from "node:http";

const STUB_PORT = Number(process.env.STUB_PORT ?? 18083);
const CONTROL_PORT = Number(process.env.CONTROL_PORT ?? 18084);
const TARGET = new URL(process.env.STUB_TARGET ?? "http://localhost:18082");
const MODES = new Set(["proxy", "refuse", "hang", "files-error", "prefs-no-upnp", "forbidden"]);

let mode = "proxy";
const hanging = new Set();

/** Forwards a GET of the preferences and drops the "upnp" key from the answer. */
function forwardPrefsWithoutUpnp(req, res) {
	const upstream = http.request(
		{
			hostname: TARGET.hostname,
			port: TARGET.port,
			path: req.url,
			method: req.method,
			// Plain text, so the answer can be edited.
			headers: { ...req.headers, host: TARGET.host, "accept-encoding": "identity" },
		},
		(up) => {
			const chunks = [];
			up.on("data", (c) => chunks.push(c));
			up.on("end", () => {
				let body = Buffer.concat(chunks).toString();
				if (up.statusCode === 200) {
					try {
						const prefs = JSON.parse(body);
						delete prefs.upnp;
						body = JSON.stringify(prefs);
					} catch (err) {
						res.writeHead(502);
						res.end(`stub: preferences not JSON: ${err}`);
						return;
					}
				}
				res.writeHead(up.statusCode ?? 502, { "content-type": "application/json" });
				res.end(body);
			});
		},
	);
	upstream.on("error", (err) => {
		res.writeHead(502);
		res.end(String(err));
	});
	req.pipe(upstream);
}

function forward(req, res) {
	const upstream = http.request(
		{
			hostname: TARGET.hostname,
			port: TARGET.port,
			path: req.url,
			method: req.method,
			headers: { ...req.headers, host: TARGET.host },
		},
		(up) => {
			res.writeHead(up.statusCode ?? 502, up.headers);
			up.pipe(res);
		},
	);
	upstream.on("error", (err) => {
		res.writeHead(502);
		res.end(String(err));
	});
	req.pipe(upstream);
}

const stub = http.createServer((req, res) => {
	if (mode === "hang") {
		hanging.add(res);
		res.on("close", () => hanging.delete(res));
		return;
	}
	if (mode === "files-error" && req.url?.startsWith("/api/v2/torrents/files")) {
		res.writeHead(500);
		res.end("stub: files fail");
		return;
	}
	if (mode === "forbidden") {
		res.writeHead(403);
		res.end("Forbidden");
		return;
	}
	if (mode === "prefs-no-upnp" && req.url?.startsWith("/api/v2/app/preferences")) {
		forwardPrefsWithoutUpnp(req, res);
		return;
	}
	forward(req, res);
});

function listen() {
	return new Promise((resolve) => {
		if (stub.listening) return resolve();
		stub.listen(STUB_PORT, "127.0.0.1", resolve);
	});
}

function stopListening() {
	return new Promise((resolve) => {
		if (!stub.listening) return resolve();
		stub.close(() => resolve());
		stub.closeAllConnections();
	});
}

async function setMode(next) {
	for (const res of hanging) res.destroy();
	hanging.clear();
	mode = next;
	if (next === "refuse") await stopListening();
	else await listen();
}

http
	.createServer(async (req, res) => {
		const url = new URL(req.url ?? "/", "http://control");
		if (url.pathname === "/mode" && req.method === "POST") {
			const next = url.searchParams.get("m") ?? "";
			if (!MODES.has(next)) {
				res.writeHead(400);
				return res.end(`unknown mode ${next}`);
			}
			await setMode(next);
			res.writeHead(200);
			return res.end(next);
		}
		if (url.pathname === "/mode") {
			res.writeHead(200);
			return res.end(mode);
		}
		res.writeHead(404);
		res.end();
	})
	.listen(CONTROL_PORT, "127.0.0.1", async () => {
		await listen();
		console.log(`stub on :${STUB_PORT} -> ${TARGET.href}, control on :${CONTROL_PORT}`);
	});
