import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { addStoppedTorrent, createCategory, removeAllTorrents, SERVER_ONE, SERVER_TWO, uniqueName } from "../../support/servers";
import { PHONE, PhoneSheets, TorrentsPage } from "../../support/panel";

test.use(PHONE);

test("M4 On a phone choosing a category closes the filters drawer and filters the list", { tag: "@qure-case:92b0b379-986a-4cf6-bdf4-42cf3dde7076" }, async ({ page, request }) => {
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, SERVER_TWO);
	const category = uniqueName("m4-cat");
	await createCategory(request, SERVER_ONE, category);
	const inCategory = uniqueName("m4-in");
	const uncategorized = uniqueName("m4-out");
	await addStoppedTorrent(request, SERVER_ONE, inCategory, { category });
	await addStoppedTorrent(request, SERVER_ONE, uncategorized);

	const torrents = new TorrentsPage(page);
	const sheets = new PhoneSheets(page);

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
		await expect(sheets.row(inCategory)).toBeVisible();
		await expect(sheets.row(uncategorized)).toBeVisible();
	}, page);

	await action("2. Tap the menu button.", async () => {
		await page.getByRole("button", { name: "Menu", exact: true }).tap();
	}, page);

	await verify("3. The menu drawer slides in.", async () => {
		await sheets.expectFiltersOpen();
	}, page);

	await action("4. Open the Categories list and choose the new category.", async () => {
		await sheets.filters.getByRole("button", { name: "Show categories" }).tap();
		const list = page.getByRole("listbox");
		await list.waitFor();
		await torrents.option(list, category).tap();
	}, page);

	await verify("5. The menu drawer is gone within two seconds.", async () => {
		await expect(sheets.filters).toBeHidden({ timeout: 2000 });
	}, page);

	await verify("6. The list shows the torrent in the category and not the torrent without a category.", async () => {
		await expect(sheets.row(inCategory)).toBeVisible();
		await expect(sheets.row(uncategorized)).toHaveCount(0);
	}, page);
});
