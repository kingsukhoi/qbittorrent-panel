import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { TorrentsPage, viewLink } from "../../support/panel";
import { addStoppedTorrent, removeAllTorrents, SERVER_ONE, SERVER_TWO, uniqueName } from "../../support/servers";

test("The search is kept after visiting RSS and coming back to Torrents", { tag: "@qure-case:2b778a38-42c5-4896-a3e3-e243f32b5ee7" }, async ({ page, request }) => {
	// Preconditions: an empty list on both working Servers, then two stopped torrents without a category
	// on the first working Server (SERVER_ONE): one with "alpha" in its name, one with "bravo".
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, SERVER_TWO);
	const alphaName = uniqueName("alpha");
	const bravoName = uniqueName("bravo");
	await addStoppedTorrent(request, SERVER_ONE, alphaName);
	await addStoppedTorrent(request, SERVER_ONE, bravoName);

	const torrents = new TorrentsPage(page);

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
		await expect(torrents.torrent(alphaName)).toBeVisible();
		await expect(torrents.torrent(bravoName)).toBeVisible();
	}, page);

	await action("2. Type \"alpha\" into the Search torrents box and wait until the list updates.", async () => {
		await torrents.search("alpha");
		await expect(torrents.torrent(alphaName)).toBeVisible();
		await expect(torrents.torrent(bravoName)).toHaveCount(0);
	}, page);

	await action("3. Click RSS in the sidebar's Views.", async () => {
		await viewLink(page, "RSS").click();
		await expect(page).toHaveURL(/\/rss/);
	}, page);

	await action("4. Click Torrents in the sidebar's Views.", async () => {
		await viewLink(page, "Torrents").click();
		await expect(page).toHaveURL(/\/torrents/);
	}, page);

	await verify("5. The Search torrents box holds \"alpha\" and the list shows only the alpha torrent.", async () => {
		// The list is read once the alpha torrent is on screen; the absence of bravo is checked after that.
		await expect(torrents.torrent(alphaName)).toBeVisible();
		await expect(torrents.searchBox).toHaveValue("alpha");
		await expect(torrents.torrent(bravoName)).toHaveCount(0);
	}, page);
});
