import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { addStoppedTorrent, removeAllTorrents, SERVER_ONE, SERVER_TWO, uniqueName } from "../../support/servers";
import { PHONE, PhoneSheets, TorrentsPage } from "../../support/panel";

test.use(PHONE);

test("M3 On a phone a second torrent opens its details sheet after the first was closed", { tag: "@qure-case:8b696cec-b465-4829-9b8b-acf3b3efb300" }, async ({ page, request }) => {
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, SERVER_TWO);
	const first = uniqueName("m3-first");
	const second = uniqueName("m3-second");
	await addStoppedTorrent(request, SERVER_ONE, first);
	await addStoppedTorrent(request, SERVER_ONE, second);

	const torrents = new TorrentsPage(page);
	const sheets = new PhoneSheets(page);

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
		await expect(sheets.row(first)).toBeVisible();
		await expect(sheets.row(second)).toBeVisible();
	}, page);

	await action("2. Tap the first torrent in the list.", async () => {
		await sheets.row(first).tap();
	}, page);

	await verify("3. The Torrent details sheet is open and shows the first torrent's name.", async () => {
		await sheets.expectDetailsOpen();
		await expect(sheets.details.getByText(first, { exact: true })).toBeInViewport();
	}, page);

	await action("4. Press Esc to close the sheet.", async () => {
		await page.keyboard.press("Escape");
	}, page);

	await verify("5. The Torrent details sheet is gone.", async () => {
		await expect(sheets.details).toBeHidden();
	}, page);

	await action("6. Tap the second torrent in the list.", async () => {
		await sheets.row(second).tap();
	}, page);

	await verify("7. The Torrent details sheet slides up and shows the second torrent's name.", async () => {
		await sheets.expectDetailsOpen();
		await expect(sheets.details.getByText(second, { exact: true })).toBeInViewport();
	}, page);

	await action("8. Wait three seconds without touching the screen.", async () => {
		await page.waitForTimeout(3000);
	}, page);

	await verify("9. The Torrent details sheet is still open and shows the second torrent's name.", async () => {
		await sheets.expectDetailsOpen();
		await expect(sheets.details.getByText(second, { exact: true })).toBeInViewport();
	}, page);
});
