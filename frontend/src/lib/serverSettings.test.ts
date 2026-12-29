import { describe, expect, it } from "vitest";
import {
	ADVANCED_SETTINGS,
	buildApplyPlan,
	buildSections,
	copyServerValues,
	draftOnEveryServer,
	draftSummary,
	formatValue,
	fromInputValue,
	inputError,
	reconcile,
	type ServerPlan,
	type SettingDef,
	setDraft,
	toInputValue,
	undoDraft,
} from "./serverSettings";

const upnp: SettingDef = {
	key: "upnp",
	label: "Use UPnP / NAT-PMP port forwarding",
	tab: "Connection",
	section: "Listening port",
	kind: { type: "bool" },
};

/** An Advanced setting's real definition. */
function advanced(key: string): SettingDef {
	const def = ADVANCED_SETTINGS.find((d) => d.key === key);
	if (!def) throw new Error(`No Advanced setting ${key}`);
	return def;
}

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
	it("shows a limit of 0 or less as its actual number", () => {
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
		]).toEqual(["20", "0", "-1"]);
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

	it("shows a byte-based setting in KiB, as qBittorrent's WebUI does", () => {
		expect(formatValue(advanced("disk_queue_size"), 1048576)).toBe("1024 KiB");
	});

	it("shows the .torrent file size limit in MiB", () => {
		expect(formatValue(advanced("torrent_file_size_limit"), 104857600)).toBe(
			"100 MiB",
		);
	});

	it("rounds a byte value that is not a whole KiB to two decimals", () => {
		expect(formatValue(advanced("socket_send_buffer_size"), 1000)).toBe(
			"0.98 KiB",
		);
	});

	it("shows special values as their actual numbers, with no unit when negative", () => {
		expect([
			formatValue(advanced("shutdown_timeout"), -1),
			formatValue(advanced("shutdown_timeout"), 30),
			formatValue(advanced("outgoing_ports_min"), 0),
			formatValue(advanced("outgoing_ports_max"), 0),
			formatValue(advanced("upnp_lease_duration"), 0),
			formatValue(advanced("announce_port"), 0),
			formatValue(advanced("announce_port"), 6881),
			formatValue(advanced("socket_receive_buffer_size"), 0),
			formatValue(advanced("stop_tracker_timeout"), 0),
			formatValue(advanced("save_resume_data_interval"), 0),
		]).toEqual([
			"-1",
			"30 s",
			"0",
			"0",
			"0 s",
			"0",
			"6881",
			"0 KiB",
			"0 s",
			"0 min",
		]);
	});

	it("leaves settings the API already gives in KiB or MiB unconverted", () => {
		expect([
			formatValue(advanced("send_buffer_watermark"), 500),
			formatValue(advanced("checking_memory_use"), 32),
		]).toEqual(["500 KiB", "32 MiB"]);
	});
});

describe("editing a value", () => {
	it("edits a byte-based setting in KiB and sends it as bytes", () => {
		const def = advanced("disk_queue_size");
		expect(toInputValue(def, 1048576)).toBe("1024");
		expect(fromInputValue(def, "2048")).toBe(2097152);
	});

	it("edits the .torrent file size limit in MiB and sends it as bytes", () => {
		const def = advanced("torrent_file_size_limit");
		expect(toInputValue(def, 104857600)).toBe("100");
		expect(fromInputValue(def, "1.5")).toBe(1572864);
	});

	it("rounds a typed value to whole bytes", () => {
		expect(fromInputValue(advanced("socket_send_buffer_size"), "0.0001")).toBe(
			0,
		);
		expect(fromInputValue(advanced("disk_queue_size"), "1.0005")).toBe(1025);
	});

	it("offers the exact value for editing, so keeping it as is gives back the same bytes", () => {
		const def = advanced("socket_receive_buffer_size");
		expect(fromInputValue(def, toInputValue(def, 1000))).toBe(1000);
	});

	it("rejects a number field left empty or not a number", () => {
		const def = advanced("disk_queue_size");
		expect([fromInputValue(def, ""), fromInputValue(def, "abc")]).toEqual([
			null,
			null,
		]);
	});

	it("keeps unconverted numbers and text as typed", () => {
		expect(fromInputValue(advanced("send_buffer_watermark"), "500")).toBe(500);
		expect(fromInputValue(advanced("announce_ip"), " 10.0.0.1")).toBe(
			" 10.0.0.1",
		);
	});
});

describe("inputError", () => {
	const unscaled = advanced("send_buffer_watermark");
	const scaled = advanced("disk_queue_size");

	it("says how to fix a number that is empty or not a number", () => {
		for (const typed of ["", " ", "abc", "-", "Infinity"]) {
			expect(inputError(unscaled, typed)).toContain("Enter a whole number");
			expect(inputError(scaled, typed)).toContain("Enter a number");
		}
	});

	it("accepts decimals only where the unit is converted, and there is nothing to draft otherwise", () => {
		expect(inputError(scaled, "1.5")).toBeNull();
		expect(inputError(unscaled, "1.5")).toContain("Enter a whole number");
		expect(fromInputValue(unscaled, "1.5")).toBeNull();
	});

	it("accepts whole numbers, also zero and negative ones", () => {
		for (const typed of ["0", "-1", "500"]) {
			expect(inputError(unscaled, typed)).toBeNull();
		}
	});

	it("accepts any text and an empty password", () => {
		const password: SettingDef = { ...upnp, kind: { type: "password" } };
		expect(inputError(password, "")).toBeNull();
		expect(inputError(advanced("announce_ip"), "")).toBeNull();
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
