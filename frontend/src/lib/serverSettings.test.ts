import { describe, expect, it } from "vitest";
import { buildSections, formatValue, type SettingDef } from "./serverSettings";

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
