import type { Locator } from "@playwright/test";
import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { TorrentsPage } from "../../support/panel";
import { addStoppedTorrent, removeAllTorrents, SERVER_ONE, SERVER_TWO, uniqueName } from "../../support/servers";

test("The sidebar filter counts follow the search text", { tag: "@qure-case:95f2855a-e97f-4a74-85ae-4b5648fa7446" }, async ({ page, request }) => {
	// Preconditions: both working Servers start empty. Server one has two stopped torrents with
	// "alpha" in their names, Server two one stopped torrent with "bravo" in its name, no category.
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, SERVER_TWO);
	const alphaOne = uniqueName("alpha-one");
	const alphaTwo = uniqueName("alpha-two");
	const bravo = uniqueName("bravo");
	await addStoppedTorrent(request, SERVER_ONE, alphaOne);
	await addStoppedTorrent(request, SERVER_ONE, alphaTwo);
	await addStoppedTorrent(request, SERVER_TWO, bravo);

	const torrents = new TorrentsPage(page);
	let servers: Locator;

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
	}, page);

	await action("2. Open the Servers list.", async () => {
		servers = await torrents.openFilter("Servers");
	}, page);

	await verify("3. The Servers list reads All 3, http://localhost:18081 with 2 and http://localhost:18082 with 1.", async () => {
		await expect(torrents.option(servers, "All 3")).toBeVisible();
		await expect(torrents.option(servers, `${SERVER_ONE.url} 2`)).toBeVisible();
		await expect(torrents.option(servers, `${SERVER_TWO.url} 1`)).toBeVisible();
	}, page);

	await action("4. Close the Servers list, type \"alpha\" into the Search torrents box and wait until the list updates.", async () => {
		await page.keyboard.press("Escape");
		await expect(servers).toBeHidden();
		await torrents.search("alpha");
		await expect(torrents.torrent(alphaOne)).toBeVisible();
		await expect(torrents.torrent(bravo)).toHaveCount(0);
	}, page);

	await action("5. Open the Servers list again.", async () => {
		servers = await torrents.openFilter("Servers");
	}, page);

	await verify("6. The Servers list reads All 2 and http://localhost:18081 with 2.", async () => {
		await expect(torrents.option(servers, "All 2")).toBeVisible();
		await expect(torrents.option(servers, `${SERVER_ONE.url} 2`)).toBeVisible();
	}, page);

	await verify("7. http://localhost:18082 is not offered in the Servers list.", async () => {
		// Positive sign first: the list already shows the searched counts.
		await expect(torrents.option(servers, "All 2")).toBeVisible();
		await expect(torrents.option(servers, SERVER_TWO.url)).toHaveCount(0);
	}, page);
});
