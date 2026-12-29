import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { TorrentsPage } from "../../support/panel";
import {
	addStoppedTorrent,
	removeAllTorrents,
	SERVER_ONE,
	SERVER_TWO,
	uniqueName,
} from "../../support/servers";

test("Going back in the browser restores the earlier search", { tag: "@qure-case:98627c82-4584-464d-9b81-990f3b065898" }, async ({ page, request }) => {
	// Preconditions: no torrents on the two working Servers except the two seeded here: one stopped torrent
	// named with "alpha" and one named with "bravo", both on http://localhost:18081 (SERVER_ONE), no category.
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, SERVER_TWO);
	const alphaName = uniqueName("ts11-alpha");
	const bravoName = uniqueName("ts11-bravo");
	await addStoppedTorrent(request, SERVER_ONE, alphaName);
	await addStoppedTorrent(request, SERVER_ONE, bravoName);

	const torrents = new TorrentsPage(page);

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
	}, page);

	await action("2. Choose the Servers filter http://localhost:18081.", async () => {
		const list = await torrents.openFilter("Servers");
		await torrents.option(list, SERVER_ONE.url).click();
		await expect(page).toHaveURL(/[?&]server=/);
	}, page);

	await action("3. Type \"alpha\" into the Search torrents box and wait until the list updates.", async () => {
		await torrents.search("alpha");
	}, page);

	await verify("4. The list shows only the alpha torrent.", async () => {
		// Positive sign first: the alpha torrent is listed, then the bravo torrent is absent.
		await expect(torrents.torrent(alphaName)).toBeVisible();
		await expect(torrents.torrent(bravoName)).toHaveCount(0);
	}, page);

	await action("5. Press the browser's Back button.", async () => {
		await page.goBack();
	}, page);

	await verify("6. The Search torrents box is empty and the list shows both torrents.", async () => {
		// Positive sign first: both torrents are listed, then the search box is checked.
		await expect(torrents.torrent(alphaName)).toBeVisible();
		await expect(torrents.torrent(bravoName)).toBeVisible();
		await expect(torrents.searchBox).toHaveValue("");
	}, page);

	await action("7. Press the browser's Forward button.", async () => {
		await page.goForward();
	}, page);

	await verify("8. The Search torrents box holds \"alpha\" again and the list shows only the alpha torrent.", async () => {
		// Positive sign first: the alpha torrent is listed, then the bravo torrent is absent.
		await expect(torrents.searchBox).toHaveValue("alpha");
		await expect(torrents.torrent(alphaName)).toBeVisible();
		await expect(torrents.torrent(bravoName)).toHaveCount(0);
	}, page);
});
