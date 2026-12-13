import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { addStoppedTorrent, removeAllTorrents, SERVER_ONE, SERVER_TWO, uniqueName } from "../../support/servers";
import { TorrentsPage } from "../../support/panel";

test("M5 Deleting a torrent through the delete dialog removes it from the list", { tag: "@qure-case:4fa8e27e-525e-41f6-a6ce-1a3cf342d448" }, async ({ page, request }) => {
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, SERVER_TWO);
	const first = uniqueName("m5-first");
	const second = uniqueName("m5-second");
	await addStoppedTorrent(request, SERVER_ONE, first);
	await addStoppedTorrent(request, SERVER_ONE, second);

	const torrents = new TorrentsPage(page);
	const dialog = page.getByRole("dialog", { name: "Delete 1 torrent?" });

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
		await expect(torrents.torrent(first)).toBeVisible();
		await expect(torrents.torrent(second)).toBeVisible();
	}, page);

	await action("2. Tick the checkbox of the first torrent.", async () => {
		const box = page.getByRole("checkbox", { name: new RegExp(`^Select ${first}`) }).or(page.getByRole("button", { name: new RegExp(`^Select ${first},`) }));
		await box.click();
	}, page);

	await action("3. Click Delete in the toolbar.", async () => {
		await page.getByRole("button", { name: /^Delete/ }).first().click();
	}, page);

	await verify("4. The dialog \"Delete 1 torrent?\" opens and lists the first torrent.", async () => {
		await expect(dialog).toBeVisible();
		await expect(dialog.getByText(first, { exact: true })).toBeVisible();
	}, page);

	await action("5. Confirm the deletion in the dialog.", async () => {
		await dialog.getByRole("button", { name: "Delete", exact: true }).click();
	}, page);

	await verify("6. The dialog closes.", async () => {
		await expect(dialog).toBeHidden();
	}, page);

	await verify("7. The first torrent is no longer in the list and the second torrent still is.", async () => {
		await expect(torrents.torrent(second)).toBeVisible();
		await expect(torrents.torrent(first)).toHaveCount(0);
	}, page);
});
