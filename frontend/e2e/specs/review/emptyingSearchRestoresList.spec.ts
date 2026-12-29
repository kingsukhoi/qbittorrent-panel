import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { TorrentsPage } from "../../support/panel";
import {
	addStoppedTorrent,
	removeAllTorrents,
	SERVER_ONE,
	SERVER_TWO,
	uniqueName,
} from "../../support/servers";

test(
	"Emptying the search box by hand brings back the full list and hides Clear filters",
	{ tag: "@qure-case:6d8b9706-0cd7-4a2a-89a2-314596ef6e02" },
	async ({ page, request }) => {
		// Preconditions: both working Servers empty, then two stopped torrents without a
		// category on the first working Server, one named with "alpha" and one with "bravo".
		for (const server of [SERVER_ONE, SERVER_TWO]) {
			await removeAllTorrents(request, server);
		}
		const alpha = uniqueName("alpha");
		const bravo = uniqueName("bravo");
		await addStoppedTorrent(request, SERVER_ONE, alpha);
		await addStoppedTorrent(request, SERVER_ONE, bravo);

		const torrents = new TorrentsPage(page);

		await action(
			"1. Open the panel's Torrents page.",
			async () => {
				await torrents.open();
			},
			page,
		);

		await action(
			'2. Type "alpha" into the Search torrents box and wait until the list updates.',
			async () => {
				await torrents.search("alpha");
				await expect(torrents.torrent(alpha)).toBeVisible();
				await expect(torrents.torrent(bravo)).toHaveCount(0);
			},
			page,
		);

		await verify(
			"3. The list shows only the alpha torrent and the Clear button is not grayed out.",
			async () => {
				await expect(torrents.torrent(alpha)).toBeVisible();
				await expect(torrents.torrent(bravo)).toHaveCount(0);
				await expect(torrents.clearFilters).toHaveAttribute("aria-disabled", "false");
			},
			page,
		);

		await action(
			"4. Delete all text in the Search torrents box and wait until the list updates.",
			async () => {
				await torrents.searchBox.clear();
				// The list only updates after the panel's 250 ms pause; the bravo row coming back is the sign.
				await expect(torrents.torrent(bravo)).toBeVisible();
			},
			page,
		);

		await verify(
			"5. The list shows both torrents.",
			async () => {
				await expect(torrents.torrent(alpha)).toBeVisible();
				await expect(torrents.torrent(bravo)).toBeVisible();
			},
			page,
		);

		await verify(
			"6. The Clear button is grayed out.",
			async () => {
				// Positive sign first: both torrents are listed, so the page has the cleared search.
				await expect(torrents.torrent(alpha)).toBeVisible();
				await expect(torrents.torrent(bravo)).toBeVisible();
				await expect(torrents.clearFilters).toBeVisible();
				await expect(torrents.clearFilters).toHaveAttribute("aria-disabled", "true");
			},
			page,
		);
	},
);
