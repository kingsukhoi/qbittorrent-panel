import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { addStoppedTorrent, removeAllTorrents, SERVER_ONE, SERVER_TWO, uniqueName } from "../../support/servers";
import { PHONE, PhoneSheets, TorrentsPage } from "../../support/panel";

test.use(PHONE);

test("M2 On a phone Close details closes the sheet and the list can be used again", { tag: "@qure-case:d473bbad-5b9d-48ee-a1e2-f06a7787bdf3" }, async ({ page, request }) => {
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, SERVER_TWO);
	const name = uniqueName("m2");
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

	await verify("3. The Torrent details sheet is open.", async () => {
		await sheets.expectDetailsOpen();
	}, page);

	await action("4. Tap Close details.", async () => {
		await sheets.details.getByRole("button", { name: "Close details" }).tap();
	}, page);

	await verify("5. The Torrent details sheet is gone within two seconds.", async () => {
		await expect(sheets.details).toBeHidden({ timeout: 2000 });
	}, page);

	await verify("6. The torrent list can be tapped again: tapping the torrent opens its details sheet.", async () => {
		await sheets.row(name).tap({ timeout: 5000 });
		await sheets.expectDetailsOpen();
	}, page);
});
