import { expect } from "@playwright/test";
import { ServerSettingsPage } from "../../support/panel";
import { resetConnectionSettings, setServerSettings, SERVER_ONE } from "../../support/servers";
import { action, test, verify } from "../../support/test";

test("SS4 The Differences only filter hides matching rows and sections, and unticking restores them", { tag: "@qure-case:e583a0b4-d03e-4d64-8a2d-b86e8310c070" }, async ({ page, request }) => {
	// Preconditions: both working Servers on qBittorrent's default Connection settings, then the
	// first working Server gets 7 global upload slots (the second keeps 20).
	await resetConnectionSettings(request);
	await setServerSettings(request, SERVER_ONE, { max_uploads: 7 });

	const settings = new ServerSettingsPage(page);

	try {
		await action("1. Open the Server settings page from the sidebar's navigation.", async () => {
			await settings.open();
		}, page);

		await action('2. Tick "Differences only".', async () => {
			await settings.differencesOnly.check();
		}, page);

		await verify("3. The Connections limits section shows the Global maximum number of upload slots row.", async () => {
			await expect(settings.row("Global maximum number of upload slots")).toBeVisible();
		}, page);

		// Absence check: step 3 already waited until the filtered table showed the differing row.
		await verify("4. The Connections limits section no longer shows the three matching rows.", async () => {
			await expect(settings.row("Global maximum number of connections")).toHaveCount(0);
			await expect(settings.row("Maximum number of connections per torrent")).toHaveCount(0);
			await expect(settings.row("Maximum number of upload slots per torrent")).toHaveCount(0);
		}, page);

		await verify("5. The Listening port section shows only the Port used for incoming connections row.", async () => {
			const listening = settings.section("Listening port");
			await expect(listening.getByRole("rowheader")).toHaveCount(1);
			await expect(listening.getByRole("rowheader")).toContainText("Port used for incoming connections");
		}, page);

		// Absence check: step 3 already waited until the filtered table showed the differing row.
		await verify("6. The I2P, Proxy server and IP filtering sections are not shown.", async () => {
			await expect(settings.summary("I2P")).toHaveCount(0);
			await expect(settings.summary("Proxy server")).toHaveCount(0);
			await expect(settings.summary("IP filtering")).toHaveCount(0);
		}, page);

		await action('7. Untick "Differences only".', async () => {
			await settings.differencesOnly.uncheck();
		}, page);

		await verify("8. All five sections are shown again.", async () => {
			for (const name of ["Listening port", "Connections limits", "I2P", "Proxy server", "IP filtering"]) {
				await expect(settings.summary(name)).toBeVisible();
			}
		}, page);

		await verify("9. The Connections limits section shows all four of its rows again.", async () => {
			await expect(settings.row("Global maximum number of connections")).toBeVisible();
			await expect(settings.row("Maximum number of connections per torrent")).toBeVisible();
			await expect(settings.row("Global maximum number of upload slots")).toBeVisible();
			await expect(settings.row("Maximum number of upload slots per torrent")).toBeVisible();
		}, page);
	} finally {
		await resetConnectionSettings(request);
	}
});
