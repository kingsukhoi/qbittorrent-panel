import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { TorrentsPage } from "../../support/panel";
import {
	addStoppedTorrent,
	removeAllTorrents,
	setStubMode,
	SERVER_ONE,
	STUB_PANEL_URL,
	STUB_SERVER_URL,
	uniqueName,
} from "../../support/servers";

test(
	"C10 Torrents of a working server show while another server never answers",
	{ tag: "@qure-case:3432607d-7c1c-49d0-9610-7c6800fc0f2c" },
	async ({ page, request }) => {
		// Preconditions: the stub panel manages SERVER_ONE (working) and the stub Server (STUB_SERVER_URL).
		// SERVER_ONE has exactly one stopped torrent of a known name; the stub Server never answers.
		await removeAllTorrents(request, SERVER_ONE);
		const torrentName = uniqueName("c10-one");
		await addStoppedTorrent(request, SERVER_ONE, torrentName);
		await setStubMode(request, "hang");

		const torrents = new TorrentsPage(page, STUB_PANEL_URL);

		await action(`1. Open the Torrents page of the panel at ${STUB_PANEL_URL}.`, async () => {
			await torrents.open();
		}, page);

		await verify("2. The working server's torrent is listed within 10 seconds.", async () => {
			await expect(torrents.torrent(torrentName)).toBeVisible({ timeout: 10_000 });
		}, page);

		await verify(
			`3. Below the Servers filter, a warning says that server ${STUB_SERVER_URL} is unavailable.`,
			async () => {
				await expect(torrents.unavailableWarning(STUB_SERVER_URL)).toBeVisible();
			},
			page,
		);

		// Absence check: wait for the working server's torrent first, so the page has loaded its data.
		await verify('4. The page shows no "Failed to load" error.', async () => {
			await expect(torrents.torrent(torrentName)).toBeVisible();
			await expect(torrents.loadError).toHaveCount(0);
		}, page);
	},
);
