import { expect } from "@playwright/test";
import { ServerSettingsPage } from "../../support/panel";
import {
	resetConnectionSettings,
	SERVER_ONE,
	setStubMode,
	STUB_PANEL_URL,
	STUB_SERVER_URL,
} from "../../support/servers";
import { action, test, verify } from "../../support/test";

test("SS15 A Server that rejects the panel's sign-in shows as an unavailable column", { tag: "@qure-case:bad9ba62-0df9-469c-89a2-e3320fdff004" }, async ({ page, request }) => {
	// Preconditions: both working Servers have qBittorrent's default Connection settings. The second
	// panel (STUB_PANEL_URL) manages SERVER_ONE (http://localhost:18081) and the stub Server
	// (http://localhost:18083). The stub is switched to answer every request 403 (forbidden).
	await resetConnectionSettings(request);
	await setStubMode(request, "forbidden");

	const settings = new ServerSettingsPage(page, STUB_PANEL_URL);
	const peerProtocol = "Peer connection protocol";

	await action("1. Open the second panel's Server settings page from its sidebar's navigation.", async () => {
		await settings.open();
	}, page);

	await verify("2. The table shows a column headed http://localhost:18083 with an unavailable marker.", async () => {
		// The columns live in the section tables: open the first section to see them.
		await settings.openSection("Listening port");
		const header = settings.serverHeader(STUB_SERVER_URL);
		await expect(header).toBeVisible();
		await expect(header).toContainText(STUB_SERVER_URL);
		await expect(header).toContainText("unavailable");
	}, page);

	await verify("3. The Peer connection protocol row shows TCP and μTP for http://localhost:18081 and a dash for http://localhost:18083, not a value and not not supported.", async () => {
		await settings.openSection("Listening port");
		const working = await settings.cell(peerProtocol, SERVER_ONE.url);
		await expect(working).toContainText("TCP and μTP");
		const unavailable = await settings.cell(peerProtocol, STUB_SERVER_URL);
		await expect(unavailable).toContainText("—");
		await expect(unavailable).not.toContainText("TCP");
		await expect(unavailable).not.toContainText("not supported");
	}, page);
});
