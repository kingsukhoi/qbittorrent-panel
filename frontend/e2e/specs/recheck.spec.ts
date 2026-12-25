import { expect } from "@playwright/test";
import { TorrentsPage } from "../support/panel";
import {
	addStoppedTorrent,
	removeAllTorrents,
	SERVER_ONE,
	SERVER_TWO,
	uniqueName,
} from "../support/servers";
import { test } from "../support/test";

test("rechecks the selected torrents on every Server after confirming", async ({
	page,
	request,
}) => {
	for (const server of [SERVER_ONE, SERVER_TWO]) {
		await removeAllTorrents(request, server);
	}
	const one = uniqueName("recheck-one");
	const two = uniqueName("recheck-two");
	await addStoppedTorrent(request, SERVER_ONE, one);
	await addStoppedTorrent(request, SERVER_TWO, two);

	const torrents = new TorrentsPage(page);
	await torrents.open();
	await expect(torrents.torrent(one)).toBeVisible();
	await expect(torrents.torrent(two)).toBeVisible();

	await page.getByRole("checkbox", { name: "Select all torrents" }).check();
	await page.getByRole("button", { name: "Recheck", exact: true }).click();

	const dialog = page.getByRole("dialog", { name: "Recheck 2 torrents?" });
	await expect(dialog).toBeVisible();
	await expect(dialog.getByText(one)).toBeVisible();
	await expect(dialog.getByText(two)).toBeVisible();

	const rechecked = page.waitForResponse(
		(r) =>
			r.url().endsWith("/query") &&
			(r.request().postData() ?? "").includes("RecheckTorrents"),
	);
	await dialog.getByRole("button", { name: "Recheck", exact: true }).click();
	const body = await (await rechecked).json();
	expect(body.errors).toBeUndefined();
	expect(body.data.recheckTorrents.Success).toBe(true);

	await expect(dialog).toBeHidden();
});

test("cancelling the recheck dialog sends nothing", async ({
	page,
	request,
}) => {
	for (const server of [SERVER_ONE, SERVER_TWO]) {
		await removeAllTorrents(request, server);
	}
	const name = uniqueName("recheck-cancel");
	await addStoppedTorrent(request, SERVER_ONE, name);

	const torrents = new TorrentsPage(page);
	await torrents.open();
	await expect(torrents.torrent(name)).toBeVisible();

	let sent = false;
	page.on("request", (r) => {
		if ((r.postData() ?? "").includes("RecheckTorrents")) sent = true;
	});

	await page.getByRole("checkbox", { name: "Select all torrents" }).check();
	await page.getByRole("button", { name: "Recheck", exact: true }).click();
	const dialog = page.getByRole("dialog", { name: "Recheck 1 torrent?" });
	await dialog.getByRole("button", { name: "Cancel" }).click();

	await expect(dialog).toBeHidden();
	// Wait for a later request than the click's, so a stray recheck would have been seen.
	await page.waitForResponse(
		(r) =>
			r.url().endsWith("/query") &&
			(r.request().postData() ?? "").includes("GetTorrents"),
	);
	expect(sent).toBe(false);
});
