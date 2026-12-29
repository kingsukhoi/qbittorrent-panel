import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { addStoppedTorrent, createCategory, removeAllTorrents, SERVER_ONE, SERVER_TWO, uniqueName } from "../../support/servers";
import { PHONE, PhoneSheets, TorrentsPage } from "../../support/panel";

test.use(PHONE);

test("On a phone the Filters button is marked while a search or filter is active", { tag: "@qure-case:c6039158-85c7-47e0-ae70-7030df1edaff" }, async ({ page, request }) => {
	// Preconditions: an empty list on both working Servers, then on the first one a new category with
	// one stopped torrent in it ("alpha") and one stopped torrent without a category ("bravo").
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, SERVER_TWO);
	const category = uniqueName("c5-category");
	const alpha = uniqueName("alpha");
	const bravo = uniqueName("bravo");
	await createCategory(request, SERVER_ONE, category);
	await addStoppedTorrent(request, SERVER_ONE, alpha, { category });
	await addStoppedTorrent(request, SERVER_ONE, bravo);

	const torrents = new TorrentsPage(page);
	const sheets = new PhoneSheets(page);

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
		await expect(sheets.row(alpha)).toBeVisible();
		await expect(sheets.row(bravo)).toBeVisible();
	}, page);

	await verify("2. The menu button in the toolbar shows a hamburger icon and no dot, and a screen reader hears no note that filters are active.", async () => {
		// Positive sign first: the page has loaded both torrents (step 1).
		await expect(torrents.filtersButton).toBeVisible();
		await expect(torrents.filtersButton.locator("svg.lucide-menu")).toHaveCount(1);
		await expect(torrents.filtersActiveDot).toHaveCount(0);
		await expect(torrents.filtersButton).not.toHaveAccessibleDescription(/Search or filters active/);
	}, page);

	await action('3. Tap the menu button, type "alpha" into the Search torrents box and wait until the list updates.', async () => {
		await torrents.filtersButton.tap();
		await sheets.expectFiltersOpen();
		await torrents.search("alpha");
		// Wait for the list to drop "bravo" (the panel applies the search after its poll).
		await expect(torrents.torrent(alpha)).toBeVisible();
		await expect(torrents.torrent(bravo)).toHaveCount(0);
	}, page);

	await verify("4. The Clear button in the drawer's Filters heading is not grayed out.", async () => {
		await expect(torrents.clearFilters).toBeVisible();
		await expect(torrents.clearFilters).toHaveAttribute("aria-disabled", "false");
		// The Clear button sits in the Filters heading's row.
		const heading = sheets.filters.getByRole("heading", { name: "Filters", exact: true });
		const clear = await torrents.clearFilters.boundingBox();
		const head = await heading.boundingBox();
		if (!clear || !head) throw new Error("Filters heading or Clear button not rendered");
		expect(clear.y < head.y + head.height && head.y < clear.y + clear.height).toBe(true);
	}, page);

	await action("5. Close the menu drawer.", async () => {
		await sheets.filters.getByRole("button", { name: "Close menu" }).tap();
		await expect(sheets.filters).toBeHidden();
	}, page);

	await verify("6. The menu button shows an accent dot, and a screen reader hears a note that filters are active.", async () => {
		await expect(torrents.filtersActiveDot).toHaveCount(1);
		await expect(torrents.filtersButton).toHaveAccessibleDescription("Search or filters active");
	}, page);

	await action("7. Tap the menu button and tap Clear filters.", async () => {
		await torrents.filtersButton.tap();
		await sheets.expectFiltersOpen();
		await torrents.clearFilters.tap();
	}, page);

	await verify("8. The menu drawer closes and the list shows both torrents.", async () => {
		await expect(sheets.filters).toBeHidden();
		await expect(sheets.row(alpha)).toBeVisible();
		await expect(sheets.row(bravo)).toBeVisible();
	}, page);

	await verify("9. The menu button shows no dot.", async () => {
		// Positive sign first: the drawer is closed and both torrents are listed (step 8).
		await expect(torrents.filtersButton).toBeVisible();
		await expect(torrents.filtersActiveDot).toHaveCount(0);
	}, page);

	await action("10. Tap the menu button, open the Categories list and choose the new category.", async () => {
		await torrents.filtersButton.tap();
		await sheets.expectFiltersOpen();
		const list = await torrents.openFilter("Categories");
		await torrents.option(list, category).click();
		await expect(sheets.filters).toBeHidden();
	}, page);

	await verify("11. The menu button shows an accent dot again.", async () => {
		await expect(torrents.filtersActiveDot).toHaveCount(1);
	}, page);
});
