import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { TorrentsPage } from "../../support/panel";
import {
	addStoppedMagnet,
	addStoppedTorrent,
	removeAllTorrents,
	SERVER_ONE,
	SERVER_TWO,
	uniqueName,
} from "../../support/servers";

test("C6 A torrent still fetching its metadata does not empty the torrent list", { tag: "@qure-case:843daa94-5dad-44be-ba76-941a23f26ed9" }, async ({ page, request }) => {
	// Preconditions: the panel manages SERVER_ONE, SERVER_TWO and the unavailable Server (see panel.e2e.yaml).
	for (const server of [SERVER_ONE, SERVER_TWO]) {
		await removeAllTorrents(request, server);
	}
	const fileName = uniqueName("c6-file");
	const magnetName = uniqueName("c6-magnet");
	await addStoppedTorrent(request, SERVER_ONE, fileName);
	await addStoppedMagnet(request, SERVER_TWO, magnetName);

	const torrents = new TorrentsPage(page);

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
	}, page);

	// The page loads torrents in polls. Wait for the first working Server's torrent before the absence check.
	await verify("2. The page shows no \"Failed to load\" error.", async () => {
		await expect(torrents.torrent(fileName)).toBeVisible();
		await expect(torrents.loadError).toHaveCount(0);
	}, page);

	await verify("3. The first working server's torrent is listed.", async () => {
		await expect(torrents.torrent(fileName)).toBeVisible();
	}, page);

	await verify("4. The torrent added by magnet link is listed under the name given in its link.", async () => {
		await expect(torrents.torrent(magnetName)).toBeVisible();
	}, page);
});
