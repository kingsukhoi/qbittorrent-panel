import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { addStoppedTorrent, removeAllTorrents, SERVER_ONE, SERVER_TWO, uniqueName } from "../../support/servers";
import { PHONE, PhoneSheets, TorrentsPage } from "../../support/panel";

test.use(PHONE);

test("M1 On a phone the details sheet stays open after a torrent is tapped", { tag: "@qure-case:d96822a5-2ed7-4e2c-a4d5-285769ea2f6c" }, async ({ page, request }) => {
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, SERVER_TWO);
	const name = uniqueName("m1");
	await addStoppedTorrent(request, SERVER_ONE, name);

	const torrents = new TorrentsPage(page);
	const sheets = new PhoneSheets(page);

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
		await expect(sheets.row(name)).toBeVisible();
	}, page);

	await action("2. Tap the torrent in the list.", async () => {
		await sheets.row(name).tap();
	}, page);

	await verify("3. The Torrent details sheet slides up and shows the torrent's name.", async () => {
		await sheets.expectDetailsOpen();
		await expect(sheets.details.getByText(name, { exact: true })).toBeInViewport();
	}, page);

	await action("4. Wait three seconds without touching the screen.", async () => {
		await page.waitForTimeout(3000);
	}, page);

	await verify("5. The Torrent details sheet is still open and shows the torrent's name.", async () => {
		await sheets.expectDetailsOpen();
		await expect(sheets.details.getByText(name, { exact: true })).toBeInViewport();
	}, page);
});
