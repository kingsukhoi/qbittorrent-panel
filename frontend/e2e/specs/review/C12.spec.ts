import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import {
	addStoppedTorrent,
	removeAllTorrents,
	setStubMode,
	SERVER_ONE,
	STUB_BACKEND,
	STUB_PANEL_URL,
	STUB_SERVER_URL,
	uniqueName,
} from "../../support/servers";
import { TorrentsPage } from "../../support/panel";

test("C12 The page follows a server going down and coming back while it is open", { tag: "@qure-case:af1233ef-25db-40bc-9293-e77114c25994" }, async ({ session, request }) => {
	// Preconditions: an empty list on both working Servers, the stub Server working, then one stopped torrent
	// on http://localhost:18081 (SERVER_ONE) and one on http://localhost:18083 (the stub Server, seeded on its backend).
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, STUB_BACKEND);
	await setStubMode(request, "proxy");
	const oneName = uniqueName("c12-one");
	const stubName = uniqueName("c12-stub");
	await addStoppedTorrent(request, SERVER_ONE, oneName);
	await addStoppedTorrent(request, STUB_BACKEND, stubName);

	// The panel under test is the stub panel at http://localhost:18090, which manages SERVER_ONE and the stub Server.
	const page = await session();
	const torrents = new TorrentsPage(page, STUB_PANEL_URL);

	await action("1. Open the Torrents page of the panel at http://localhost:18090.", async () => {
		await torrents.open();
	}, page);

	await verify("2. The torrents of both servers are listed and no server warning is shown.", async () => {
		await expect(torrents.torrent(oneName)).toBeVisible();
		await expect(torrents.torrent(stubName)).toBeVisible();
		await expect(torrents.unavailableWarning(SERVER_ONE.url)).toHaveCount(0);
		await expect(torrents.unavailableWarning(STUB_SERVER_URL)).toHaveCount(0);
	}, page);

	await action("3. Stop the server http://localhost:18083 and keep the page open.", async () => {
		await setStubMode(request, "refuse");
	}, page);

	await verify("4. Below the Servers filter, a warning says that server http://localhost:18083 is unavailable.", async () => {
		await expect(torrents.unavailableWarning(STUB_SERVER_URL)).toBeVisible();
	}, page);

	await verify("5. The torrent of http://localhost:18083 is no longer listed, and the torrent of http://localhost:18081 still is.", async () => {
		// Positive sign first: the warning is shown and the torrent of the working Server is still listed.
		await expect(torrents.unavailableWarning(STUB_SERVER_URL)).toBeVisible();
		await expect(torrents.torrent(oneName)).toBeVisible();
		await expect(torrents.torrent(stubName)).toHaveCount(0);
	}, page);

	// Watch for the next torrent poll, started after the stub is back, so the page has had a chance to refresh.
	let nextPoll: Promise<unknown> = Promise.resolve();
	await action("6. Start the server http://localhost:18083 again and keep the page open.", async () => {
		nextPoll = page.waitForResponse(
			(r) => r.url().endsWith("/query") && (r.request().postData() ?? "").includes("GetTorrents"),
		);
		await setStubMode(request, "proxy");
	}, page);

	await verify("7. The warning about http://localhost:18083 is gone.", async () => {
		// Absence check: wait for the next torrent poll to answer, then assert the warning is gone.
		await nextPoll;
		await expect(torrents.unavailableWarning(STUB_SERVER_URL)).toHaveCount(0);
	}, page);

	await verify("8. The torrent of http://localhost:18083 is listed again.", async () => {
		await expect(torrents.torrent(stubName)).toBeVisible();
	}, page);
});
