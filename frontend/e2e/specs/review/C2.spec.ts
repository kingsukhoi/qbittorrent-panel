import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { TorrentsPage } from "../../support/panel";
import {
	addStoppedTorrent,
	removeAllTorrents,
	SERVER_ONE,
	SERVER_TWO,
	UNAVAILABLE_SERVER_URL,
	uniqueName,
} from "../../support/servers";

test(
	"C2 The Servers filter names the unavailable server and no working server",
	{ tag: "@qure-case:8a8241c3-beef-406b-8e70-f37de911b953" },
	async ({ page, request }) => {
		// Preconditions: two working Servers, each with one stopped torrent; the third Server is unavailable.
		for (const server of [SERVER_ONE, SERVER_TWO]) {
			await removeAllTorrents(request, server);
		}
		await addStoppedTorrent(request, SERVER_ONE, uniqueName("c2-one"));
		await addStoppedTorrent(request, SERVER_TWO, uniqueName("c2-two"));

		const torrents = new TorrentsPage(page);

		await action(
			"1. Open the panel's Torrents page and look at the Servers filter in the sidebar.",
			async () => {
				await torrents.open();
			},
			page,
		);

		await verify(
			`2. Below the Servers filter, a warning says that server ${UNAVAILABLE_SERVER_URL} is unavailable.`,
			async () => {
				await expect(torrents.unavailableWarning(UNAVAILABLE_SERVER_URL)).toBeVisible();
			},
			page,
		);

		await verify(
			`3. No warning names ${SERVER_ONE.url} or ${SERVER_TWO.url}.`,
			async () => {
				// Wait for the positive sign first: the unavailable warning is shown, so the sidebar has the server data.
				await expect(torrents.unavailableWarning(UNAVAILABLE_SERVER_URL)).toBeVisible();
				await expect(torrents.unavailableWarning(SERVER_ONE.url)).toHaveCount(0);
				await expect(torrents.unavailableWarning(SERVER_TWO.url)).toHaveCount(0);
			},
			page,
		);
	},
);
