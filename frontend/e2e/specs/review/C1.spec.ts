import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { addStoppedTorrent, removeAllTorrents, SERVER_ONE, SERVER_TWO, uniqueName } from "../../support/servers";
import { TorrentsPage } from "../../support/panel";

test("C1 Torrents of both working servers stay visible while a third server is unavailable", { tag: "@qure-case:00d25d84-980f-4df1-9d8e-281e32343821" }, async ({ page, request }) => {
	// Preconditions: an empty list on both working Servers, then one stopped torrent on each.
	// The third Server (http://localhost:18089) is never added to any setup: nothing answers there.
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, SERVER_TWO);
	const oneName = uniqueName("c1-one");
	const twoName = uniqueName("c1-two");
	await addStoppedTorrent(request, SERVER_ONE, oneName);
	await addStoppedTorrent(request, SERVER_TWO, twoName);

	const torrents = new TorrentsPage(page);

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
	}, page);

	await verify("2. The torrent of the first working server is listed.", async () => {
		await expect(torrents.torrent(oneName)).toBeVisible();
	}, page);

	await verify("3. The torrent of the second working server is listed.", async () => {
		await expect(torrents.torrent(twoName)).toBeVisible();
	}, page);

	// Absence check: steps 2 and 3 already waited for the torrents to be listed, so the page has the data.
	await verify('4. The page shows no "Failed to load" error.', async () => {
		await expect(torrents.loadError).toHaveCount(0);
	}, page);
});
