import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { TorrentsPage } from "../../support/panel";
import { addStoppedTorrent, createCategory, removeAllTorrents, SERVER_ONE, uniqueName } from "../../support/servers";

test(
	"A search that matches nothing empties the list and the filter counts",
	{ tag: "@qure-case:3680937a-4b90-4952-b594-7dd450dbe941" },
	async ({ page, request }) => {
		// Preconditions: the first working Server holds only one new category with one stopped torrent
		// whose name contains "alpha". No search or filter is active (a fresh page has none).
		await removeAllTorrents(request, SERVER_ONE);
		const categoryName = uniqueName("search-cat");
		const alphaName = uniqueName("alpha-search");
		await createCategory(request, SERVER_ONE, categoryName);
		await addStoppedTorrent(request, SERVER_ONE, alphaName, { category: categoryName });

		const torrents = new TorrentsPage(page);
		let categories = page.getByRole("listbox");

		await action("1. Open the panel's Torrents page.", async () => {
			await torrents.open();
			await expect(torrents.torrent(alphaName)).toBeVisible();
		}, page);

		await action('2. Type "zzqqxx" into the Search torrents box and wait until the list updates.', async () => {
			await torrents.search("zzqqxx");
			// Positive sign: the torrent that the search does not match leaves the list.
			await expect(torrents.torrent(alphaName)).toHaveCount(0);
		}, page);

		await verify("3. The list shows no torrents.", async () => {
			await expect(torrents.torrent(alphaName)).toHaveCount(0);
			await expect(page.getByText("No torrents found").locator("visible=true")).toBeVisible();
		}, page);

		await action("4. Open the Categories list.", async () => {
			categories = await torrents.openFilter("Categories");
		}, page);

		await verify("5. The Categories list reads All 0 and does not offer the new category.", async () => {
			// Positive sign first: the "All 0" entry is listed, so the list has the search's counts.
			await expect(torrents.option(categories, "All 0")).toBeVisible();
			await expect(torrents.option(categories, categoryName)).toHaveCount(0);
		}, page);

		await action("6. Close the Categories list.", async () => {
			await page.keyboard.press("Escape");
			await expect(categories).toBeHidden();
		}, page);

		await verify("7. The Clear button is not grayed out.", async () => {
			await expect(torrents.clearFilters).toBeVisible();
			await expect(torrents.clearFilters).toHaveAttribute("aria-disabled", "false");
		}, page);
	},
);
