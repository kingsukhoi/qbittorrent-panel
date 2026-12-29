import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { addStoppedTorrent, removeAllTorrents, SERVER_ONE, SERVER_TWO, uniqueName } from "../../support/servers";
import { TorrentsPage } from "../../support/panel";

test("Searching from the filter sidebar narrows the torrent list and survives a reload", { tag: "@qure-case:e5bc55da-4a53-4510-93ec-dc6c9e0152a3" }, async ({ page, request }) => {
	// Preconditions: an empty list on both working Servers, then one stopped torrent named "alpha-…"
	// and one named "bravo-…" on the first working Server. No search or filter is active in a fresh page.
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, SERVER_TWO);
	const alphaName = uniqueName("alpha");
	const bravoName = uniqueName("bravo");
	await addStoppedTorrent(request, SERVER_ONE, alphaName);
	await addStoppedTorrent(request, SERVER_ONE, bravoName);

	const torrents = new TorrentsPage(page);

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
	}, page);

	await verify("2. Both torrents are listed.", async () => {
		await expect(torrents.torrent(alphaName)).toBeVisible();
		await expect(torrents.torrent(bravoName)).toBeVisible();
	}, page);

	await action('3. Type "alpha" into the Search torrents box in the filter sidebar and wait until the list updates.', async () => {
		await torrents.search("alpha");
		await expect(torrents.torrent(alphaName)).toBeVisible();
	}, page);

	// Absence check: the alpha torrent is visible first (step 3 waited for it), so the list has the search result before bravo is counted.
	await verify("4. The list shows the alpha torrent and not the bravo torrent.", async () => {
		await expect(torrents.torrent(alphaName)).toBeVisible();
		await expect(torrents.torrent(bravoName)).toHaveCount(0);
	}, page);

	await action("5. Reload the page.", async () => {
		const loaded = page.waitForResponse(
			(r) => r.url().endsWith("/query") && (r.request().postData() ?? "").includes("GetTorrents"),
		);
		await page.reload();
		await loaded;
	}, page);

	// Absence check: the alpha torrent is visible after the reload first, so the list has the data before bravo is counted.
	await verify('6. The Search torrents box still holds "alpha" and the list still shows only the alpha torrent.', async () => {
		await expect(torrents.searchBox).toHaveValue("alpha");
		await expect(torrents.torrent(alphaName)).toBeVisible();
		await expect(torrents.torrent(bravoName)).toHaveCount(0);
	}, page);
});
