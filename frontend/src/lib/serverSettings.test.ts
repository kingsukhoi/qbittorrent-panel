import { describe, expect, it } from "vitest";
import {
	buildApplyPlan,
	buildSections,
	copyServerValues,
	draftOnEveryServer,
	draftSummary,
	formatValue,
	reconcile,
	type ServerPlan,
	type SettingDef,
	setDraft,
	undoDraft,
} from "./serverSettings";

const upnp: SettingDef = {
	key: "upnp",
	label: "Use UPnP / NAT-PMP port forwarding",
	tab: "Connection",
	section: "Listening port",
	kind: { type: "bool" },
};

describe("buildSections", () => {
	it("marks the cell that differs from the majority value", () => {
		const [section] = buildSections(
			[upnp],
			[
				{ server: "http://a", values: { upnp: true } },
				{ server: "http://b", values: { upnp: false } },
				{ server: "http://c", values: { upnp: true } },
			],
		);

		const row = section.rows[0];
		expect(row.differs).toBe(true);
		expect(row.cells.map((c) => [c.server, c.differs])).toEqual([
			["http://a", false],
			["http://b", true],
			["http://c", false],
		]);
	});

	it("marks every cell when no value has a majority", () => {
		const [section] = buildSections(
			[upnp],
			[
				{ server: "http://a", values: { upnp: true } },
				{ server: "http://b", values: { upnp: false } },
			],
		);

		expect(section.rows[0].cells.map((c) => c.differs)).toEqual([true, true]);
	});

	it("shows a key the Server did not report as not supported, without counting it as a difference", () => {
		const [section] = buildSections(
			[upnp],
			[
				{ server: "http://a", values: { upnp: true } },
				{ server: "http://old", values: {} },
				{ server: "http://c", values: { upnp: true } },
			],
		);

		expect(section.rows[0].cells).toEqual([
			{ server: "http://a", state: "value", value: true, differs: false },
			{ server: "http://old", state: "unsupported", differs: false },
			{ server: "http://c", state: "value", value: true, differs: false },
		]);
		expect(section.summary).toBe("all match");
	});

	it("gives an Unavailable server an empty cell that is never a difference", () => {
		const [section] = buildSections(
			[upnp],
			[
				{ server: "http://a", values: { upnp: true } },
				{ server: "http://down", values: null },
			],
		);

		expect(section.rows[0].cells[1]).toEqual({
			server: "http://down",
			state: "unavailable",
			differs: false,
		});
		expect(section.summary).toBe("all match");
	});

	it("shows the proxy password as hidden on every available Server", () => {
		const password: SettingDef = {
			key: "proxy_password",
			label: "Password",
			tab: "Connection",
			section: "Proxy server",
			kind: { type: "password" },
		};

		const [section] = buildSections(
			[password],
			[
				{ server: "http://a", values: {} },
				{ server: "http://down", values: null },
			],
		);

		expect(section.rows[0].cells.map((c) => c.state)).toEqual([
			"hidden",
			"unavailable",
		]);
		expect(section.summary).toBe("all match");
	});

	it("summarizes each section as 'N differ' or 'all match'", () => {
		const listenPort: SettingDef = {
			key: "listen_port",
			label: "Port used for incoming connections",
			tab: "Connection",
			section: "Listening port",
			kind: { type: "number" },
			serverSpecific: true,
		};
		const maxConnec: SettingDef = {
			key: "max_connec",
			label: "Global maximum number of connections",
			tab: "Connection",
			section: "Connections limits",
			kind: { type: "number", zeroOrLessIsUnlimited: true },
		};

		const sections = buildSections(
			[upnp, listenPort, maxConnec],
			[
				{
					server: "http://a",
					values: { upnp: true, listen_port: 6881, max_connec: 500 },
				},
				{
					server: "http://b",
					values: { upnp: false, listen_port: 6882, max_connec: 500 },
				},
			],
		);

		expect(sections.map((s) => [s.tab, s.section, s.summary])).toEqual([
			["Connection", "Listening port", "2 differ"],
			["Connection", "Connections limits", "all match"],
		]);
	});
});

describe("formatValue", () => {
	it("shows a limit of 0 or less as unlimited", () => {
		const maxUploads: SettingDef = {
			key: "max_uploads",
			label: "Global maximum number of upload slots",
			tab: "Connection",
			section: "Connections limits",
			kind: { type: "number", zeroOrLessIsUnlimited: true },
		};

		expect([
			formatValue(maxUploads, 20),
			formatValue(maxUploads, 0),
			formatValue(maxUploads, -1),
		]).toEqual(["20", "unlimited", "unlimited"]);
	});

	it("shows an enum value by its label", () => {
		const protocol: SettingDef = {
			key: "bittorrent_protocol",
			label: "Peer connection protocol",
			tab: "Connection",
			section: "Connection",
			kind: {
				type: "enum",
				options: [
					{ value: 0, label: "TCP and μTP" },
					{ value: 1, label: "TCP" },
					{ value: 2, label: "μTP" },
				],
			},
		};

		expect(formatValue(protocol, 1)).toBe("TCP");
	});
});

describe("Drafts", () => {
	it("counts Drafts as changes on servers, and undo removes one", () => {
		let drafts = setDraft({}, "http://a", "upnp", false, true);
		drafts = setDraft(drafts, "http://a", "max_connec", 100, 500);
		drafts = setDraft(drafts, "http://b", "upnp", false, true);
		expect(draftSummary(drafts)).toEqual({ changes: 3, servers: 2 });

		drafts = undoDraft(drafts, "http://b", "upnp");
		expect(draftSummary(drafts)).toEqual({ changes: 2, servers: 1 });
		expect(drafts).toEqual({ "http://a": { upnp: false, max_connec: 100 } });
	});

	it("drops a Draft that is set back to the Reported value", () => {
		let drafts = setDraft({}, "http://a", "upnp", false, true);
		drafts = setDraft(drafts, "http://a", "upnp", true, true);

		expect(drafts).toEqual({});
		expect(draftSummary(drafts)).toEqual({ changes: 0, servers: 0 });
	});
});

describe("draftOnEveryServer", () => {
	it("drafts the value on every other Server, skipping one that does not support the setting", () => {
		const drafts = draftOnEveryServer(
			{},
			upnp,
			[
				{ server: "http://a", values: { upnp: false } },
				{ server: "http://b", values: { upnp: true } },
				{ server: "http://old", values: {} },
				{ server: "http://down", values: null },
			],
			false,
		);

		expect(drafts).toEqual({
			"http://b": { upnp: false },
			"http://down": { upnp: false },
		});
	});

	it("drafts nothing for a Server-specific setting or the write-only proxy password", () => {
		const listenPort: SettingDef = {
			key: "listen_port",
			label: "Port used for incoming connections",
			tab: "Connection",
			section: "Listening port",
			kind: { type: "number" },
			serverSpecific: true,
		};
		const password: SettingDef = {
			key: "proxy_password",
			label: "Password",
			tab: "Connection",
			section: "Proxy server",
			kind: { type: "password" },
		};
		const columns = [
			{ server: "http://a", values: { listen_port: 6881 } },
			{ server: "http://b", values: { listen_port: 6882 } },
			{ server: "http://down", values: null },
		];

		expect(draftOnEveryServer({}, listenPort, columns, 6881)).toEqual({});
		expect(draftOnEveryServer({}, password, columns, "s3cret")).toEqual({});
	});
});

describe("copyServerValues", () => {
	const maxConnec: SettingDef = {
		key: "max_connec",
		label: "Global maximum number of connections",
		tab: "Connection",
		section: "Connections limits",
		kind: { type: "number", zeroOrLessIsUnlimited: true },
	};
	const proxyRss: SettingDef = {
		key: "proxy_rss",
		label: "Use proxy for RSS purposes",
		tab: "Connection",
		section: "Proxy server",
		kind: { type: "bool" },
	};

	it("drafts on each target only the values that differ, skipping a setting the target does not support", () => {
		const drafts = copyServerValues(
			{},
			[upnp, maxConnec, proxyRss],
			[
				{
					server: "http://a",
					values: { upnp: false, max_connec: 100, proxy_rss: true },
				},
				{
					server: "http://b",
					values: { upnp: true, max_connec: 100, proxy_rss: false },
				},
				{ server: "http://old", values: { upnp: false, max_connec: 500 } },
				{ server: "http://untouched", values: { upnp: true } },
			],
			"http://a",
			["http://b", "http://old"],
		);

		expect(drafts).toEqual({
			"http://b": { upnp: false, proxy_rss: true },
			"http://old": { max_connec: 100 },
		});
	});

	it("does not copy a Server-specific setting", () => {
		const listenPort: SettingDef = {
			key: "listen_port",
			label: "Port used for incoming connections",
			tab: "Connection",
			section: "Listening port",
			kind: { type: "number" },
			serverSpecific: true,
		};
		const drafts = copyServerValues(
			{},
			[upnp, listenPort],
			[
				{ server: "http://a", values: { upnp: false, listen_port: 6881 } },
				{ server: "http://b", values: { upnp: true, listen_port: 6882 } },
			],
			"http://a",
			["http://b"],
		);

		expect(drafts).toEqual({ "http://b": { upnp: false } });
	});

	it("drafts every copyable setting on an Unavailable server, whose values are unknown", () => {
		const drafts = copyServerValues(
			{},
			[upnp, maxConnec],
			[
				{ server: "http://a", values: { upnp: false, max_connec: 100 } },
				{ server: "http://down", values: null },
			],
			"http://a",
			["http://down"],
		);

		expect(drafts).toEqual({
			"http://down": { upnp: false, max_connec: 100 },
		});
	});

	it("copies the values the source shows, its Drafts included, and keeps the other Drafts as undoable Drafts", () => {
		const columns = [
			{ server: "http://a", values: { upnp: true, max_connec: 100 } },
			{ server: "http://b", values: { upnp: true, max_connec: 500 } },
		];
		const handMade = {
			"http://a": { upnp: false },
			"http://b": { proxy_rss: true },
		};

		let drafts = copyServerValues(
			handMade,
			[upnp, maxConnec],
			columns,
			"http://a",
			["http://b"],
		);

		expect(drafts).toEqual({
			"http://a": { upnp: false },
			"http://b": { proxy_rss: true, upnp: false, max_connec: 100 },
		});
		expect(draftSummary(drafts)).toEqual({ changes: 4, servers: 2 });
		drafts = undoDraft(drafts, "http://b", "max_connec");
		expect(drafts["http://b"]).toEqual({ proxy_rss: true, upnp: false });
	});
});

describe("buildApplyPlan", () => {
	const maxConnec: SettingDef = {
		key: "max_connec",
		label: "Global maximum number of connections",
		tab: "Connection",
		section: "Connections limits",
		kind: { type: "number", zeroOrLessIsUnlimited: true },
	};
	const password: SettingDef = {
		key: "proxy_password",
		label: "Password",
		tab: "Connection",
		section: "Proxy server",
		kind: { type: "password" },
	};
	const defs = [upnp, maxConnec, password];

	it("gives each Server with Drafts a patch of only its Drafts, with old and new values", () => {
		const plan = buildApplyPlan(
			defs,
			[
				{ server: "http://a", values: { upnp: true, max_connec: 500 } },
				{ server: "http://b", values: { upnp: true, max_connec: 500 } },
				{ server: "http://c", values: { upnp: true, max_connec: 500 } },
			],
			{
				"http://a": { max_connec: 100 },
				"http://c": { upnp: false, proxy_password: "s3cret" },
			},
		);

		expect(plan).toEqual([
			{
				server: "http://a",
				patch: { max_connec: 100 },
				changes: [{ def: maxConnec, old: 500, new: 100 }],
			},
			{
				server: "http://c",
				patch: { upnp: false, proxy_password: "s3cret" },
				changes: [
					{ def: upnp, old: true, new: false },
					{ def: password, old: undefined, new: "s3cret" },
				],
			},
		]);
	});

	it("skips a setting the Server does not support, and leaves out a Server with nothing left to send", () => {
		const plan = buildApplyPlan(
			defs,
			[
				{ server: "http://a", values: { max_connec: 500 } },
				{ server: "http://old", values: { max_connec: 500 } },
			],
			{
				"http://a": { upnp: false, max_connec: 100 },
				"http://old": { upnp: false },
			},
		);

		expect(plan).toEqual([
			{
				server: "http://a",
				patch: { max_connec: 100 },
				changes: [{ def: maxConnec, old: 500, new: 100 }],
			},
		]);
	});

	it("sends every Draft to an Unavailable server, whose old values are unknown", () => {
		const plan = buildApplyPlan(
			defs,
			[{ server: "http://down", values: null }],
			{ "http://down": { upnp: false } },
		);

		expect(plan).toEqual([
			{
				server: "http://down",
				patch: { upnp: false },
				changes: [{ def: upnp, old: undefined, new: false }],
			},
		]);
	});
});

describe("reconcile", () => {
	const maxConnec: SettingDef = {
		key: "max_connec",
		label: "Global maximum number of connections",
		tab: "Connection",
		section: "Connections limits",
		kind: { type: "number", zeroOrLessIsUnlimited: true },
	};
	const password: SettingDef = {
		key: "proxy_password",
		label: "Password",
		tab: "Connection",
		section: "Proxy server",
		kind: { type: "password" },
	};
	const planForA: ServerPlan = {
		server: "http://a",
		patch: { upnp: false, max_connec: 100, proxy_password: "s3cret" },
		changes: [
			{ def: upnp, old: true, new: false },
			{ def: maxConnec, old: 500, new: 100 },
			{ def: password, old: undefined, new: "s3cret" },
		],
	};
	const drafts = {
		"http://a": { upnp: false, max_connec: 100, proxy_password: "s3cret" },
		"http://b": { upnp: false },
	};

	it("after a successful write, clears the Server's Drafts and lists values reported differently from what was sent", () => {
		const result = reconcile(planForA, drafts, {
			written: true,
			reported: { upnp: false, max_connec: 30 },
		});

		expect(result.drafts).toEqual({ "http://b": { upnp: false } });
		expect(result.unapplied).toEqual([
			{ def: maxConnec, sent: 100, reported: 30 },
		]);
	});

	it("after a failed write, keeps every Draft", () => {
		const result = reconcile(planForA, drafts, { written: false });

		expect(result.drafts).toEqual(drafts);
		expect(result.unapplied).toEqual([]);
	});

	it("after a write whose re-read failed, clears the Drafts but cannot list Unapplied changes", () => {
		const result = reconcile(planForA, drafts, {
			written: true,
			reported: null,
		});

		expect(result.drafts).toEqual({ "http://b": { upnp: false } });
		expect(result.unapplied).toEqual([]);
	});

	it("does not count a different value that means the same unlimited as an Unapplied change", () => {
		const plan: ServerPlan = {
			server: "http://a",
			patch: { max_connec: 0 },
			changes: [{ def: maxConnec, old: 500, new: 0 }],
		};

		const result = reconcile(
			plan,
			{},
			{
				written: true,
				reported: { max_connec: -1 },
			},
		);

		expect(result.unapplied).toEqual([]);
	});
});
