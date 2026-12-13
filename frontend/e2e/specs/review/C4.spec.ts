import { expect, type Locator } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { TorrentsPage } from "../../support/panel";
import {
	addStoppedTorrent,
	removeAllTorrents,
	SERVER_ONE,
	SERVER_TWO,
	UNAVAILABLE_SERVER_URL,
	uniqueName,
} from "../../support/servers";

test("C4 Choosing the unavailable server shows a message in the list that it is unavailable", { tag: "@qure-case:570efd0d-31e4-47c1-91cc-eec4f69afe96" }, async ({ page, request }) => {
	// Preconditions: both working Servers start empty, then each gets one stopped torrent with a known name.
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, SERVER_TWO);
	const torrentOne = uniqueName("c4-one");
	const torrentTwo = uniqueName("c4-two");
	await addStoppedTorrent(request, SERVER_ONE, torrentOne);
	await addStoppedTorrent(request, SERVER_TWO, torrentTwo);

	const torrents = new TorrentsPage(page);
	let list: Locator;

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
	}, page);

	await action("2. In the Servers list, choose http://localhost:18089.", async () => {
		list = await torrents.openFilter("Servers");
		await torrents.option(list, UNAVAILABLE_SERVER_URL).click();
	}, page);

	await verify("3. The Servers filter shows http://localhost:18089 as chosen.", async () => {
		await expect(page).toHaveURL(/[?&]server=/);
		const chosen = new URL(page.url()).searchParams.get("server");
		expect(chosen).toBe(UNAVAILABLE_SERVER_URL);
	}, page);

	await verify("4. The torrent list shows neither of the two working servers' torrents.", async () => {
		// Positive sign first: the page reports that no Server answered, so the list has loaded its answer.
		await expect(torrents.loadError).toBeVisible();
		await expect(torrents.torrent(torrentOne)).toHaveCount(0);
		await expect(torrents.torrent(torrentTwo)).toHaveCount(0);
	}, page);

	await verify("5. The torrent list shows a message that server http://localhost:18089 is unavailable.", async () => {
		await expect(torrents.loadError).toBeVisible();
		await expect(torrents.loadError).toContainText(UNAVAILABLE_SERVER_URL);
	}, page);
});
