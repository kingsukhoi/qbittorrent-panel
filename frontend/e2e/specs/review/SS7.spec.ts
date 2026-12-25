import { expect, type Locator } from "@playwright/test";
import { ServerSettingsPage } from "../../support/panel";
import { action, test, verify } from "../../support/test";
import {
	CONNECTION_DEFAULTS,
	resetConnectionSettings,
	SERVER_ONE,
	SERVER_TWO,
	setServerSettings,
} from "../../support/servers";

const LIMIT_ROWS = [
	"Global maximum number of connections",
	"Maximum number of connections per torrent",
	"Global maximum number of upload slots",
	"Maximum number of upload slots per torrent",
];

/** The cell's own text, without the hidden "differs from majority" marker. */
async function cellText(cell: Locator): Promise<string> {
	const text = (await cell.textContent()) ?? "";
	return text.replace(/\(\s*differs from majority\s*\)/g, "").replace(/\s+/g, " ").trim();
}

/** The Proxy server "Port" cell of one Server. Its label "Port" also names I2P's port row, so it is found inside the section's table. */
async function proxyPortCell(settings: ServerSettingsPage, serverUrl: string): Promise<Locator> {
	const table = settings.section("Proxy server").locator("table");
	const headers = await table.locator("thead th").allTextContents();
	const index = headers.findIndex((h) => h.includes(serverUrl));
	if (index < 1) throw new Error(`No column for ${serverUrl} in the Proxy server table (headers: ${headers.join(" | ")})`);
	const row = table.locator("tbody tr").filter({ hasText: /^Port/ });
	return row.locator("th, td").nth(index);
}

test("SS7 Connection and upload limits of 0 or less show as unlimited, and a limit of 1 shows as 1", { tag: "@qure-case:c91a5bd0-a591-4616-9ac8-50849f54dd57" }, async ({ page, request }) => {
	// Preconditions: both working Servers on qBittorrent's default Connection settings. Then
	// the first Server gets 0 for the two connection limits and -1 for the two upload limits,
	// and the second Server gets 1 for all four.
	await resetConnectionSettings(request);
	await setServerSettings(request, SERVER_ONE, {
		max_connec: 0,
		max_connec_per_torrent: 0,
		max_uploads: -1,
		max_uploads_per_torrent: -1,
	});
	await setServerSettings(request, SERVER_TWO, {
		max_connec: 1,
		max_connec_per_torrent: 1,
		max_uploads: 1,
		max_uploads_per_torrent: 1,
	});
	const settings = new ServerSettingsPage(page);
	try {
		await action("1. Open the Server settings page from the sidebar's navigation.", async () => {
			await settings.open();
		}, page);

		await verify("2. In the Connections limits section, the first working server's cell reads unlimited in all four rows: Global maximum number of connections, Maximum number of connections per torrent, Global maximum number of upload slots, Maximum number of upload slots per torrent.", async () => {
			for (const label of LIMIT_ROWS) {
				const cell = await settings.cell(label, SERVER_ONE.url);
				expect(await cellText(cell), label).toBe("unlimited");
			}
		}, page);

		await verify("3. The second working server's cell reads 1 in all four rows.", async () => {
			for (const label of LIMIT_ROWS) {
				const cell = await settings.cell(label, SERVER_TWO.url);
				expect(await cellText(cell), label).toBe("1");
			}
		}, page);

		await verify("4. The Proxy server Port row shows 8080 for both working servers, not unlimited.", async () => {
			// The Proxy server section has no differences, so it is closed by default: open it to read its rows.
			await settings.summary("Proxy server").click();
			await expect(settings.section("Proxy server")).toHaveAttribute("open", "");
			for (const server of [SERVER_ONE, SERVER_TWO]) {
				const cell = await proxyPortCell(settings, server.url);
				expect(await cellText(cell), server.url).toBe(String(CONNECTION_DEFAULTS.proxy_port));
			}
		}, page);
	} finally {
		await resetConnectionSettings(request);
	}
});
