import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { addStoppedTorrent, removeAllTorrents, SERVER_ONE, SERVER_TWO, uniqueName } from "../../support/servers";
import { PHONE, PhoneSheets, TorrentsPage } from "../../support/panel";

test.use(PHONE);

test("A search of only spaces counts as no search", { tag: "@qure-case:f25db534-5887-4b4b-b36d-d0be6163e5b9" }, async ({ page, request }) => {
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, SERVER_TWO);
	const alpha = uniqueName("alpha-c14");
	const bravo = uniqueName("bravo-c14");
	await addStoppedTorrent(request, SERVER_ONE, alpha);
	await addStoppedTorrent(request, SERVER_ONE, bravo);

	const torrents = new TorrentsPage(page);
	const sheets = new PhoneSheets(page);

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
		await expect(sheets.row(alpha)).toBeVisible();
		await expect(sheets.row(bravo)).toBeVisible();
	}, page);

	await action("2. Tap the menu button, type three spaces into the Search torrents box and wait two seconds.", async () => {
		await torrents.filtersButton.tap();
		await sheets.expectFiltersOpen();
		await torrents.searchBox.fill("   ");
		await page.waitForTimeout(2000);
	}, page);

	await verify("3. The list behind the drawer shows both torrents.", async () => {
		await expect(torrents.torrent(alpha)).toBeVisible();
		await expect(torrents.torrent(bravo)).toBeVisible();
	}, page);

	await verify("4. The Clear button in the drawer's Filters heading is grayed out.", async () => {
		// Positive sign first: the drawer is open and holds the typed spaces.
		await sheets.expectFiltersOpen();
		await expect(torrents.searchBox).toHaveValue("   ");
		await expect(sheets.filters.getByRole("button", { name: "Clear filters" })).toHaveAttribute("aria-disabled", "true");
	}, page);

	await action("5. Close the menu drawer.", async () => {
		await sheets.filters.getByRole("button", { name: "Close menu" }).tap();
		await expect(sheets.filters).toBeHidden();
	}, page);

	await verify("6. The menu button shows no dot.", async () => {
		// Positive sign first: the Filters button is back on screen.
		await expect(torrents.filtersButton).toBeVisible();
		await expect(torrents.filtersActiveDot).toHaveCount(0);
	}, page);
});
