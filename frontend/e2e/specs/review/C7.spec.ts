import { expect, type Response } from "@playwright/test";
import { action, test, verify, watchAppearance } from "../../support/test";
import { TorrentsPage } from "../../support/panel";
import {
	addStoppedTorrent,
	removeAllTorrents,
	SERVER_ONE,
	SERVER_TWO,
	UNAVAILABLE_SERVER_URL,
	uniqueName,
} from "../../support/servers";

test("C7 Going back to all servers after choosing the unavailable one shows the torrents again", { tag: "@qure-case:95e62696-6864-4592-a2ec-0d2d699640f4" }, async ({ session, request }) => {
	// Preconditions: two working Servers with one stopped torrent each, the third one unavailable.
	for (const server of [SERVER_ONE, SERVER_TWO]) {
		await removeAllTorrents(request, server);
	}
	const oneName = uniqueName("c7-one");
	const twoName = uniqueName("c7-two");
	await addStoppedTorrent(request, SERVER_ONE, oneName);
	await addStoppedTorrent(request, SERVER_TWO, twoName);

	const page = await session();
	const torrents = new TorrentsPage(page);

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
		await expect(torrents.torrent(oneName)).toBeVisible();
		await expect(torrents.torrent(twoName)).toBeVisible();
	}, page);

	await action("2. In the Servers list, choose http://localhost:18089.", async () => {
		const servers = await torrents.openFilter("Servers");
		await torrents.option(servers, UNAVAILABLE_SERVER_URL).click();
	}, page);

	await verify("3. The torrent list shows a message that server http://localhost:18089 is unavailable.", async () => {
		await expect(torrents.loadError).toBeVisible();
		await expect(torrents.loadError).toContainText(UNAVAILABLE_SERVER_URL);
	}, page);

	// Watch for any alert that appears after choosing All; the refresh that follows is the settled event.
	let watch: Awaited<ReturnType<typeof watchAppearance>> | undefined;
	let refreshed: Promise<Response> | undefined;
	await action("4. In the Servers list, choose All.", async () => {
		watch = await watchAppearance(page, '[role="alert"]');
		refreshed = page.waitForResponse(
			(r) => r.url().endsWith("/query") && (r.request().postData() ?? "").includes("GetTorrents"),
		);
		const servers = await torrents.openFilter("Servers");
		await torrents.option(servers, "All").click();
	}, page);

	await verify("5. The message that no server could be loaded is gone.", async () => {
		// Positive sign first: the working Servers' torrents are listed again.
		await expect(torrents.torrent(oneName)).toBeVisible();
		await expect(torrents.torrent(twoName)).toBeVisible();
		await expect(torrents.loadError).toHaveCount(0);
		const appeared = await watch!.appeared(() => refreshed!);
		expect(appeared.filter((text) => text.includes("Failed to load"))).toEqual([]);
	}, page);

	await verify("6. The torrents of both working servers are listed again.", async () => {
		await expect(torrents.torrent(oneName)).toBeVisible();
		await expect(torrents.torrent(twoName)).toBeVisible();
	}, page);
});
