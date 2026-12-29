import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { TorrentsPage } from "../../support/panel";
import {
	addStoppedTorrent,
	createCategory,
	removeAllTorrents,
	SERVER_ONE,
	SERVER_TWO,
	uniqueName,
} from "../../support/servers";

test(
	"Clear filters clicked right after typing clears the typed search",
	{ tag: "@qure-case:aba570ad-f9b5-4ff2-b7a6-69ba2dac8145" },
	async ({ session, request }) => {
		// Preconditions: the first working Server has a new category with a stopped
		// "alpha" torrent in it and a stopped "bravo" torrent without a category.
		// No search or filter is active. The second Server is left empty.
		for (const server of [SERVER_ONE, SERVER_TWO]) {
			await removeAllTorrents(request, server);
		}
		const category = uniqueName("c15-category");
		const alpha = uniqueName("alpha");
		const bravo = uniqueName("bravo");
		await createCategory(request, SERVER_ONE, category);
		await addStoppedTorrent(request, SERVER_ONE, alpha, { category });
		await addStoppedTorrent(request, SERVER_ONE, bravo);

		const page = await session({ baseURL: test.info().project.use.baseURL });
		const torrents = new TorrentsPage(page);

		await action(
			"1. Open the panel's Torrents page.",
			async () => {
				await torrents.open();
			},
			page,
		);

		await action(
			"2. Open the Categories list and choose the new category.",
			async () => {
				const list = await torrents.openFilter("Categories");
				await torrents.option(list, category).click();
				await expect(torrents.torrent(alpha)).toBeVisible();
			},
			page,
		);

		await action(
			"3. Type \"alpha\" into the Search torrents box and click Clear filters at once, before the list updates.",
			async () => {
				// No wait between the two: the search is still waiting out its 250 ms pause.
				await torrents.searchBox.fill("alpha");
				await torrents.clearFilters.click();
			},
			page,
		);

		await action(
			"4. Wait one second.",
			async () => {
				await page.waitForTimeout(1000);
			},
			page,
		);

		await verify(
			"5. The Search torrents box is empty.",
			async () => {
				await expect(torrents.searchBox).toHaveValue("");
			},
			page,
		);

		await verify(
			"6. The list shows both torrents and the Clear button is grayed out.",
			async () => {
				// Positive sign first: both torrents are listed, then the button is grayed out.
				await expect(torrents.torrent(alpha)).toBeVisible();
				await expect(torrents.torrent(bravo)).toBeVisible();
				await expect(torrents.clearFilters).toHaveAttribute("aria-disabled", "true");
			},
			page,
		);
	},
);
