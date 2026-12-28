import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { ServerSettingsPage, TorrentsPage } from "../../support/panel";
import { resetConnectionSettings, SERVER_ONE, SERVER_TWO } from "../../support/servers";

test("SS1 The navigation opens the Server settings page with the five Connection sections and readable values", { tag: "@qure-case:1b4b7ca9-07e1-43b2-9d27-00dde04ca604" }, async ({ page, request }) => {
	// Preconditions: both working Servers have qBittorrent's default Connection settings.
	await resetConnectionSettings(request);

	const torrents = new TorrentsPage(page);
	const settings = new ServerSettingsPage(page);

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
	}, page);

	await action("2. Click Server settings in the sidebar's navigation.", async () => {
		await settings.navLink.click();
		await expect(settings.heading).toBeVisible();
	}, page);

	await verify("3. The page heading reads Server settings.", async () => {
		await expect(settings.heading).toHaveText("Server settings");
	}, page);

	await verify("4. Under the heading Connection, the sections are listed in this order: Listening port, Connections limits, I2P, Proxy server, IP filtering.", async () => {
		// The tab heading and the section names, in page order, within the Connection tab's group
		// only: the Advanced tab's sections follow it on the same page.
		const connectionTab = settings.scrollArea.getByRole("heading", { name: "Connection", exact: true }).locator("xpath=..");
		const headings = await connectionTab.locator("h2, summary span.font-medium").allTextContents();
		expect(headings).toEqual(["Connection", "Listening port", "Connections limits", "I2P", "Proxy server", "IP filtering"]);
	}, page);

	await verify("5. The Peer connection protocol row shows TCP and μTP for both working servers, not a number.", async () => {
		// The strict reading: the value is on screen. The Listening port section is closed by default
		// (no differences), so this checks what the page shows without any step opening it.
		for (const server of [SERVER_ONE, SERVER_TWO]) {
			const cell = await settings.cell("Peer connection protocol", server.url);
			await expect(cell).toBeVisible();
			await expect(cell).toHaveText("TCP and μTP");
		}
	}, page);

	await action("6. Open the Proxy server section.", async () => {
		await settings.summary("Proxy server").click();
	}, page);

	await verify("7. The proxy Type row shows (None) for both working servers.", async () => {
		for (const server of [SERVER_ONE, SERVER_TWO]) {
			const cell = await settings.cell("Type", server.url);
			await expect(cell).toBeVisible();
			await expect(cell).toHaveText("(None)");
		}
	}, page);
});
