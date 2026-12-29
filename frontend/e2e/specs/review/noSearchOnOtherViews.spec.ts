import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { addStoppedTorrent, removeAllTorrents, SERVER_ONE, SERVER_TWO, uniqueName } from "../../support/servers";
import { ServerSettingsPage, TorrentsPage, viewLink } from "../../support/panel";

test("The search box is not shown on the RSS and Server settings views", { tag: "@qure-case:695b6a2b-6373-4942-9b6c-b0f74eae15ef" }, async ({ page, request }) => {
	// Preconditions: an empty list on both working Servers, then one stopped torrent on the first working Server.
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, SERVER_TWO);
	const name = uniqueName("c6-stopped");
	await addStoppedTorrent(request, SERVER_ONE, name);

	const torrents = new TorrentsPage(page);
	const settings = new ServerSettingsPage(page);

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
	}, page);

	await verify("2. The Search torrents box is shown in the filter sidebar.", async () => {
		await expect(torrents.searchBox).toBeVisible();
	}, page);

	await action("3. Click RSS in the sidebar's Views.", async () => {
		await viewLink(page, "RSS").click();
		await expect(page).toHaveURL(/\/rss$/);
	}, page);

	// Absence check: the URL changed to /rss, so the RSS view is open. The RSS view has no data this test can read,
	// so this is the positive sign the check waits for before it counts the search boxes.
	await verify("4. No Search torrents box is shown anywhere on the page.", async () => {
		await expect(page).toHaveURL(/\/rss$/);
		await expect(torrents.anySearchBox).toHaveCount(0);
		await expect(torrents.searchLabel).toHaveCount(0);
	}, page);

	await action("5. Click Server settings in the sidebar's Views.", async () => {
		await settings.navLink.click();
		await expect(settings.heading).toBeVisible();
	}, page);

	// Absence check: the heading "Server settings" is visible, so the settings page has loaded.
	await verify("6. No Search torrents box is shown anywhere on the page.", async () => {
		await expect(settings.heading).toBeVisible();
		await expect(torrents.anySearchBox).toHaveCount(0);
		await expect(torrents.searchLabel).toHaveCount(0);
	}, page);
});
