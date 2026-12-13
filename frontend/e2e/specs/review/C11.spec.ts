import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { TorrentsPage } from "../../support/panel";
import {
	addStoppedTorrent,
	removeAllTorrents,
	setStubMode,
	SERVER_ONE,
	STUB_BACKEND,
	STUB_PANEL_URL,
	uniqueName,
} from "../../support/servers";

test(
	"C11 A failing file list on one server does not empty the torrent list",
	{ tag: "@qure-case:bf68f3b5-0df3-4b0f-8a1c-27ef5078f2f6" },
	async ({ page, request }) => {
		// Preconditions: the working Server (SERVER_ONE) and the stub Server (its torrents live on
		// STUB_BACKEND) each hold one stopped torrent of a known name; the stub answers every
		// torrent's file list with an error.
		await removeAllTorrents(request, SERVER_ONE);
		await removeAllTorrents(request, STUB_BACKEND);
		const workingName = uniqueName("c11-working");
		const stubName = uniqueName("c11-stub");
		await addStoppedTorrent(request, SERVER_ONE, workingName);
		await addStoppedTorrent(request, STUB_BACKEND, stubName);
		await setStubMode(request, "files-error");

		const torrents = new TorrentsPage(page, STUB_PANEL_URL);

		await action(
			"1. Open the Torrents page of the panel at http://localhost:18090.",
			async () => {
				await torrents.open();
			},
			page,
		);

		await verify(
			'2. The page shows no "Failed to load" error.',
			async () => {
				// Positive sign first: the torrent of the working Server is listed, so the panel has its data.
				await expect(torrents.torrent(workingName)).toBeVisible();
				await expect(torrents.loadError).toHaveCount(0);
			},
			page,
		);

		await verify(
			"3. The torrent of http://localhost:18081 is listed.",
			async () => {
				await expect(torrents.torrent(workingName)).toBeVisible();
			},
			page,
		);
	},
);
