import { expect, type Locator } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { addStoppedTorrent, removeAllTorrents, SERVER_ONE, SERVER_TWO, uniqueName } from "../../support/servers";
import { TorrentsPage } from "../../support/panel";

test("A search with spaces before or after the word still finds the torrent", { tag: "@qure-case:93f94ce7-3124-4ed6-9628-ce0635d828e9" }, async ({ page, request }) => {
	// Preconditions: two stopped torrents without a category on the first working Server, one named "alpha-…"
	// and one named "bravo-…"; the second working Server has no torrents. No search or filter is active in a fresh page.
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, SERVER_TWO);
	const alphaName = uniqueName("alpha");
	const bravoName = uniqueName("bravo");
	await addStoppedTorrent(request, SERVER_ONE, alphaName);
	await addStoppedTorrent(request, SERVER_ONE, bravoName);

	const torrents = new TorrentsPage(page);
	let serversList!: Locator;

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
	}, page);

	await action('2. Type " alpha " (a space before and after the word) into the Search torrents box and wait until the list updates.', async () => {
		await torrents.searchBox.fill(" alpha ");
		// The list updates 250 ms after typing. Until then it still shows both torrents, so wait for the bravo torrent to go first.
		await expect(torrents.torrent(bravoName)).toHaveCount(0);
	}, page);

	// Absence check: the alpha torrent is visible first (step 2 waited for it), so the list has the search result before bravo is counted.
	await verify("3. The list shows the alpha torrent and not the bravo torrent.", async () => {
		await expect(torrents.torrent(alphaName)).toBeVisible();
		await expect(torrents.torrent(bravoName)).toHaveCount(0);
	}, page);

	await action("4. Open the Servers list.", async () => {
		serversList = await torrents.openFilter("Servers");
	}, page);

	await verify("5. The Servers list reads All 1 and http://localhost:18081 with 1.", async () => {
		await expect(torrents.option(serversList, "All 1")).toBeVisible();
		await expect(torrents.option(serversList, "http://localhost:18081 1")).toBeVisible();
	}, page);

	await action("6. Close the Servers list and reload the page.", async () => {
		await page.keyboard.press("Escape");
		await expect(serversList).toBeHidden();
		const loaded = page.waitForResponse(
			(r) => r.url().endsWith("/query") && (r.request().postData() ?? "").includes("GetTorrents"),
		);
		await page.reload();
		await loaded;
	}, page);

	// Absence check: the alpha torrent is visible after the reload first, so the list has the data before bravo is counted.
	await verify("7. The list still shows the alpha torrent and not the bravo torrent.", async () => {
		await expect(torrents.torrent(alphaName)).toBeVisible();
		await expect(torrents.torrent(bravoName)).toHaveCount(0);
	}, page);
});
