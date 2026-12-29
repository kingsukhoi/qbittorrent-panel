import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { PHONE, PhoneSheets, TorrentsPage } from "../../support/panel";

test.use(PHONE);

test("M7 On a phone the Views links close the filters drawer", async ({ page }) => {
	const torrents = new TorrentsPage(page);
	const sheets = new PhoneSheets(page);
	const views = sheets.filters.getByRole("navigation", { name: "Views" });

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
	}, page);

	await action("2. Tap Filters.", async () => {
		await page.getByRole("button", { name: "Menu", exact: true }).tap();
	}, page);

	await verify("3. The filters drawer slides in.", async () => {
		await sheets.expectFiltersOpen();
	}, page);

	await action("4. Tap RSS in the Views list.", async () => {
		await views.getByRole("link", { name: "RSS" }).tap();
	}, page);

	await verify("5. The RSS page opens and the filters drawer is gone within two seconds.", async () => {
		await expect(page).toHaveURL(/\/rss$/);
		await expect(sheets.filters).toBeHidden({ timeout: 2000 });
	}, page);

	await action("6. Tap Filters again.", async () => {
		await page.getByRole("button", { name: "Menu", exact: true }).tap();
	}, page);

	await verify("7. The filters drawer slides in.", async () => {
		await expect(views).toBeInViewport();
	}, page);

	await action("8. Tap Torrents in the Views list.", async () => {
		await views.getByRole("link", { name: "Torrents" }).tap();
	}, page);

	await verify("9. The Torrents page opens and the filters drawer is gone within two seconds.", async () => {
		await expect(page).toHaveURL(/\/torrents/);
		await expect(sheets.filters).toBeHidden({ timeout: 2000 });
	}, page);
});
