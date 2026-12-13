import { expect } from "@playwright/test";
import { test, action, verify } from "../../support/test";
import { TorrentsPage } from "../../support/panel";
import {
	SERVER_ONE,
	SERVER_TWO,
	addStoppedTorrent,
	createCategory,
	removeAllTorrents,
	uniqueName,
} from "../../support/servers";

test("C5 Categories of the working servers stay available while a third server is unavailable", {
	tag: "@qure-case:48c07b24-566f-44d2-a932-80a3433288be",
}, async ({ page, request }) => {
	const categoryOne = uniqueName("c5-cat-one");
	const categoryTwo = uniqueName("c5-cat-two");
	const torrentOne = uniqueName("c5-torrent-one");
	const torrentTwo = uniqueName("c5-torrent-two");

	// Preconditions: both working Servers start empty, each gets its own category and one stopped torrent in it.
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, SERVER_TWO);
	await createCategory(request, SERVER_ONE, categoryOne);
	await createCategory(request, SERVER_TWO, categoryTwo);
	await addStoppedTorrent(request, SERVER_ONE, torrentOne, { category: categoryOne });
	await addStoppedTorrent(request, SERVER_TWO, torrentTwo, { category: categoryTwo });

	const torrents = new TorrentsPage(page);
	let categories = page.getByRole("listbox");

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
		await expect(torrents.torrent(torrentOne)).toBeVisible();
	}, page);

	await action("2. Open the Categories list in the sidebar.", async () => {
		categories = await torrents.openFilter("Categories");
	}, page);

	await verify("3. The list offers the first working server's category.", async () => {
		await expect(torrents.option(categories, categoryOne)).toBeVisible();
	}, page);

	await verify("4. The list offers the second working server's category.", async () => {
		await expect(torrents.option(categories, categoryTwo)).toBeVisible();
	}, page);
});
