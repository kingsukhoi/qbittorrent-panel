import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { addStoppedTorrent, removeAllTorrents, SERVER_ONE, SERVER_TWO, uniqueName } from "../../support/servers";
import { TorrentsPage } from "../../support/panel";

const TRACKER = "http://tracker.example.invalid/announce";

test("C8 The trackers of a torrent on a working server show while another server is unavailable", { tag: "@qure-case:a43cf9f4-101f-4a4f-a33d-eb7161e5af83" }, async ({ page, request }) => {
	// Preconditions: an empty list on both working Servers, then one stopped torrent with the tracker on the first working Server.
	// The unavailable Server (http://localhost:18089) is never added to any setup: nothing answers there.
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, SERVER_TWO);
	const name = uniqueName("c8-tracked");
	await addStoppedTorrent(request, SERVER_ONE, name, { tracker: TRACKER });

	const torrents = new TorrentsPage(page);
	const details = () => page.getByRole("tablist", { name: "Torrent details" });

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
		await expect(torrents.torrent(name)).toBeVisible();
	}, page);

	await action("2. Click the first working server's torrent in the list.", async () => {
		await torrents.torrent(name).click();
		await expect(details()).toBeVisible();
	}, page);

	await action("3. Open the Trackers tab of the details panel.", async () => {
		await details().getByRole("tab", { name: "Trackers" }).click();
		await expect(details().getByRole("tab", { name: "Trackers" })).toHaveAttribute("aria-selected", "true");
	}, page);

	await verify("4. The Trackers tab lists http://tracker.example.invalid/announce.", async () => {
		await expect(page.getByRole("tabpanel").getByText(TRACKER, { exact: true })).toBeVisible();
	}, page);
});
