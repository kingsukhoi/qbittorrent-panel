import { expect } from "@playwright/test";
import { ServerSettingsPage } from "../../support/panel";
import { action, test, verify } from "../../support/test";
import { resetConnectionSettings, setServerSettings, SERVER_ONE, SERVER_TWO } from "../../support/servers";

test(
	'SS3 Matching sections read "all match", start closed and open and close on click',
	{ tag: "@qure-case:89d78fe4-bfa3-46cd-aa4d-862313bf7849" },
	async ({ page, request }) => {
		// Preconditions: both working Servers on qBittorrent's default Connection settings, with
		// different listen ports so that only "Listening port" differs. The third Server
		// (http://localhost:18089) is never set up: nothing listens there.
		await resetConnectionSettings(request);
		await setServerSettings(request, SERVER_ONE, { listen_port: 6881 });
		await setServerSettings(request, SERVER_TWO, { listen_port: 6882 });

		const settings = new ServerSettingsPage(page);
		// Sections that have no difference start closed; their settings are not visible.
		const matchingSections = ["Connections limits", "I2P", "Proxy server", "IP filtering"];

		await action("1. Open the Server settings page from the sidebar's navigation.", async () => {
			await settings.open();
		}, page);

		await verify("2. The Connections limits, I2P, Proxy server and IP filtering section headings each read all match.", async () => {
			for (const name of matchingSections) {
				await expect(settings.summary(name), name).toContainText("all match");
			}
		}, page);

		await verify("3. Those four sections are closed, and their settings are not visible.", async () => {
			for (const name of matchingSections) {
				await expect(settings.section(name), name).not.toHaveJSProperty("open", true);
				await expect(settings.section(name).locator("table"), name).toBeHidden();
			}
		}, page);

		await verify("4. The Listening port section heading reads 1 differ and the section is open.", async () => {
			await expect(settings.summary("Listening port")).toContainText("1 differ");
			await expect(settings.section("Listening port")).toHaveJSProperty("open", true);
			// Non-vacuous: the open section's settings are visible.
			await expect(settings.row("Peer connection protocol")).toBeVisible();
		}, page);

		await action("5. Click the I2P section heading.", async () => {
			await settings.summary("I2P").click();
		}, page);

		await verify("6. The I2P section is open and its settings are visible.", async () => {
			await expect(settings.section("I2P")).toHaveJSProperty("open", true);
			// "I2P (experimental)" ends in ")", which the page object's row matcher cannot end on, so use a sibling row.
			await expect(settings.row("Enable PeX for I2P torrents")).toBeVisible();
		}, page);

		await action("7. Click the Listening port section heading.", async () => {
			await settings.summary("Listening port").click();
		}, page);

		await verify("8. The Listening port section is closed and its settings are hidden.", async () => {
			await expect(settings.section("Listening port")).not.toHaveJSProperty("open", true);
			await expect(settings.section("Listening port").locator("table")).toBeHidden();
		}, page);
	},
);
