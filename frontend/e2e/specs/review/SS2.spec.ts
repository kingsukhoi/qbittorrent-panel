import { expect } from "@playwright/test";
import { ServerSettingsPage } from "../../support/panel";
import {
	resetConnectionSettings,
	SERVER_ONE,
	SERVER_TWO,
	setServerSettings,
	UNAVAILABLE_SERVER_URL,
} from "../../support/servers";
import { action, test, verify } from "../../support/test";

test("SS2 Two settings changed on one Server make their section read \"2 differ\" and highlight both Servers' cells", { tag: "@qure-case:35fc3295-fbdb-46ae-84d7-09679dd7b74e" }, async ({ page, request }) => {
	// Preconditions: both working Servers on qBittorrent's default Connection settings, then
	// SERVER_ONE (http://localhost:18081) gets 300 global connections and 7 upload slots.
	// SERVER_TWO keeps 500 and 20. The Unavailable server (http://localhost:18089) is never set up.
	await resetConnectionSettings(request);
	await setServerSettings(request, SERVER_ONE, { max_connec: 300, max_uploads: 7 });

	const settings = new ServerSettingsPage(page);
	const section = "Connections limits";
	const connections = "Global maximum number of connections";
	const uploads = "Global maximum number of upload slots";
	const perTorrent = "Maximum number of connections per torrent";

	await action("1. Open the Server settings page from the sidebar's navigation.", async () => {
		await settings.open();
	}, page);

	await verify('2. The Connections limits section heading reads "2 differ".', async () => {
		await expect(settings.summary(section)).toContainText("2 differ");
	}, page);

	await verify("3. The Connections limits section is open.", async () => {
		await expect(settings.section(section)).toHaveJSProperty("open", true);
	}, page);

	await verify("4. In the Global maximum number of connections row, the cells of both working servers are highlighted as differing, showing 300 and 500.", async () => {
		const one = await settings.cell(connections, SERVER_ONE.url);
		const two = await settings.cell(connections, SERVER_TWO.url);
		await expect(one).toContainText("300");
		await expect(two).toContainText("500");
		await expect(settings.differsMarker(one)).toHaveCount(1);
		await expect(settings.differsMarker(two)).toHaveCount(1);
	}, page);

	await verify("5. In the Global maximum number of upload slots row, the cells of both working servers are highlighted as differing, showing 7 and 20.", async () => {
		const one = await settings.cell(uploads, SERVER_ONE.url);
		const two = await settings.cell(uploads, SERVER_TWO.url);
		await expect(one).toContainText("7");
		await expect(two).toContainText("20");
		await expect(settings.differsMarker(one)).toHaveCount(1);
		await expect(settings.differsMarker(two)).toHaveCount(1);
	}, page);

	// Absence check: wait until the Unavailable server's column and the working cells are on the page,
	// so a missing highlight is not just a page that has not rendered yet.
	await verify("6. The unavailable server's cells in both rows are not highlighted.", async () => {
		await expect(settings.serverHeader(UNAVAILABLE_SERVER_URL)).toContainText("unavailable");
		await expect(await settings.cell(connections, SERVER_ONE.url)).toContainText("300");
		await expect(await settings.cell(uploads, SERVER_ONE.url)).toContainText("7");
		const unavailableConnections = await settings.cell(connections, UNAVAILABLE_SERVER_URL);
		const unavailableUploads = await settings.cell(uploads, UNAVAILABLE_SERVER_URL);
		await expect(settings.differsMarker(unavailableConnections)).toHaveCount(0);
		await expect(settings.differsMarker(unavailableUploads)).toHaveCount(0);
	}, page);

	// Absence check: wait until both working Servers show their equal per-torrent value,
	// so the empty highlight is read from a rendered row.
	await verify("7. The Maximum number of connections per torrent row, equal on both servers, has no highlighted cell.", async () => {
		await expect(await settings.cell(perTorrent, SERVER_ONE.url)).toContainText("100");
		await expect(await settings.cell(perTorrent, SERVER_TWO.url)).toContainText("100");
		await expect(settings.row(perTorrent).getByText("differs from majority")).toHaveCount(0);
	}, page);
});
