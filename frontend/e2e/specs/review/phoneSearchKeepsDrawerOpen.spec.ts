import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { PHONE, PhoneSheets, TorrentsPage } from "../../support/panel";
import { addStoppedTorrent, removeAllTorrents, SERVER_ONE, SERVER_TWO, uniqueName } from "../../support/servers";

test.use(PHONE);

test("On a phone typing a search in the filters drawer keeps it open and narrows the list", { tag: "@qure-case:47de3859-a3b9-4855-8262-f66a9c89b407" }, async ({ page, request }) => {
	// Preconditions: an empty list on both working Servers, then one stopped torrent without a category
	// whose name contains "alpha" and one whose name contains "bravo", both on the first working Server.
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, SERVER_TWO);
	const alphaName = uniqueName("alpha");
	const bravoName = uniqueName("bravo");
	await addStoppedTorrent(request, SERVER_ONE, alphaName);
	await addStoppedTorrent(request, SERVER_ONE, bravoName);

	const torrents = new TorrentsPage(page);
	const sheets = new PhoneSheets(page);

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
		await expect(torrents.torrent(alphaName)).toBeVisible();
		await expect(torrents.torrent(bravoName)).toBeVisible();
	}, page);

	await verify("2. The toolbar has no search box.", async () => {
		await expect(torrents.anySearchBox).toHaveCount(0);
	}, page);

	await action("3. Tap the menu button.", async () => {
		await torrents.filtersButton.tap();
	}, page);

	await verify("4. The menu drawer slides in with the Search torrents box above the Categories filter.", async () => {
		await sheets.expectFiltersOpen();
		await expect(torrents.searchBox).toBeVisible();
		const search = await torrents.searchBox.boundingBox();
		const categories = await torrents.categoriesButton.boundingBox();
		expect(search, "Search torrents box is rendered").not.toBeNull();
		expect(categories, "Categories filter is rendered").not.toBeNull();
		expect(search!.y + search!.height).toBeLessThanOrEqual(categories!.y);
	}, page);

	await verify("5. The drawer's top bar holds only a close button, and a Filters heading with a Clear button at its right end sits between the Views links and the Search torrents box.", async () => {
		await sheets.expectFiltersOpen();
		const drawer = sheets.filters;
		const views = await drawer.getByRole("navigation", { name: "Views" }).boundingBox();
		const heading = await drawer.getByRole("heading", { name: "Filters", exact: true }).boundingBox();
		const clear = await drawer.getByRole("button", { name: "Clear filters", exact: true }).boundingBox();
		const close = await drawer.getByRole("button", { name: "Close menu", exact: true }).boundingBox();
		const search = await torrents.searchBox.boundingBox();
		expect(views, "Views links are rendered").not.toBeNull();
		expect(heading, "Filters heading is rendered").not.toBeNull();
		expect(clear, "Clear button is rendered").not.toBeNull();
		expect(close, "Close menu button is rendered").not.toBeNull();
		expect(search, "Search torrents box is rendered").not.toBeNull();
		// The top bar: the only button above the Views links is the close button.
		const viewsTop = views!.y;
		const buttonsAbove = await drawer.getByRole("button").evaluateAll(
			(els, top) => els.filter((e) => e.getBoundingClientRect().top < top).length,
			viewsTop,
		);
		expect(buttonsAbove, "buttons above the Views links").toBe(1);
		expect(close!.y + close!.height, "close button sits in the top bar").toBeLessThanOrEqual(viewsTop);
		// The Filters heading sits between the Views links and the Search torrents box.
		expect(views!.y + views!.height, "Views links end above the Filters heading").toBeLessThanOrEqual(heading!.y);
		expect(heading!.y + heading!.height, "Filters heading ends above the Search torrents box").toBeLessThanOrEqual(search!.y);
		// The Clear button is in the heading's row, at its right end.
		expect(clear!.y < heading!.y + heading!.height && heading!.y < clear!.y + clear!.height, "Clear is in the Filters heading's row").toBe(true);
		expect(clear!.x, "Clear is right of the Filters heading").toBeGreaterThanOrEqual(heading!.x + heading!.width);
	}, page);

	await action("6. Type \"alpha\" into the Search torrents box and wait two seconds.", async () => {
		await torrents.search("alpha");
		await page.waitForTimeout(2000);
	}, page);

	await verify("7. The menu drawer is still open and the search box still holds \"alpha\".", async () => {
		await sheets.expectFiltersOpen();
		await expect(torrents.searchBox).toHaveValue("alpha");
	}, page);

	await verify("8. The list behind the drawer already shows the alpha torrent and not the bravo torrent.", async () => {
		// The read waits for the alpha torrent to be listed; only then is the bravo torrent's absence checked.
		await expect(torrents.torrent(alphaName)).toBeVisible();
		await expect(torrents.torrent(bravoName)).toHaveCount(0);
	}, page);

	await action("9. Close the menu drawer.", async () => {
		await sheets.filters.getByRole("button", { name: "Close menu" }).tap();
	}, page);

	await verify("10. The list shows the alpha torrent and not the bravo torrent.", async () => {
		await expect(sheets.filters).toBeHidden();
		// The read waits for the alpha torrent to be listed; only then is the bravo torrent's absence checked.
		await expect(torrents.torrent(alphaName)).toBeVisible();
		await expect(torrents.torrent(bravoName)).toHaveCount(0);
	}, page);
});
