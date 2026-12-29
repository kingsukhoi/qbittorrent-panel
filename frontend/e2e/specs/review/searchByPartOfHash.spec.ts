import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { addStoppedTorrent, removeAllTorrents, SERVER_ONE, SERVER_TWO, uniqueName } from "../../support/servers";
import { TorrentsPage } from "../../support/panel";

test("Searching by part of a torrent's hash finds that torrent", { tag: "@qure-case:c22a1c16-f05a-4098-a3f4-e88e92541bce" }, async ({ page, request }) => {
	// Preconditions: an empty list on both working Servers, then two stopped torrents without a category
	// on the first working Server, one named "alpha" and one named "bravo".
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, SERVER_TWO);
	const alphaName = uniqueName("c10-alpha");
	const bravoName = uniqueName("c10-bravo");
	const alphaHash = await addStoppedTorrent(request, SERVER_ONE, alphaName);
	const bravoHash = await addStoppedTorrent(request, SERVER_ONE, bravoName);
	// The first 12 characters of the alpha torrent's hash; the bravo hash must not contain them.
	const prefix = alphaHash.slice(0, 12);
	if (bravoHash.includes(prefix)) {
		throw new Error(`Precondition broken: the bravo hash ${bravoHash} contains ${prefix}. Rerun the test.`);
	}

	const torrents = new TorrentsPage(page);

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
	}, page);

	await action("2. Type the first 12 characters of the alpha torrent's hash into the Search torrents box and wait until the list updates.", async () => {
		await torrents.search(prefix);
	}, page);

	await verify("3. The list shows the alpha torrent and not the bravo torrent.", async () => {
		await expect(torrents.torrent(alphaName)).toBeVisible();
		await expect(torrents.torrent(bravoName)).toHaveCount(0);
	}, page);
});
