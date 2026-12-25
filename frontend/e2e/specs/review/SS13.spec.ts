import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { ServerSettingsPage, TorrentsPage } from "../../support/panel";
import {
	addStoppedTorrent,
	removeAllTorrents,
	resetConnectionSettings,
	SERVER_ONE,
	SERVER_TWO,
	uniqueName,
	type TestServer,
} from "../../support/servers";
import type { APIRequestContext } from "@playwright/test";

/** The state qBittorrent reports for one torrent of a Server, by name. */
async function torrentState(request: APIRequestContext, server: TestServer, name: string): Promise<string | undefined> {
	const res = await request.get(`${server.url}/api/v2/torrents/info`, {
		headers: { Authorization: `Bearer ${server.apiKey}` },
	});
	const torrents = (await res.json()) as { name: string; state: string }[];
	return torrents.find((t) => t.name === name)?.state;
}

test("SS13 Resume in the toolbar on the Server settings page does not start a torrent selected earlier", { tag: "@qure-case:f5ac8016-dcbf-4454-a9bf-1893c11d5278" }, async ({ page, request }) => {
	// Preconditions: the first working Server has one stopped torrent, the second has none.
	await resetConnectionSettings(request);
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, SERVER_TWO);
	const name = uniqueName("ss13-stopped");
	await addStoppedTorrent(request, SERVER_ONE, name);

	const torrents = new TorrentsPage(page);
	const settings = new ServerSettingsPage(page);

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
		await expect(torrents.torrent(name)).toBeVisible();
	}, page);

	await action("2. Click the stopped torrent in the list to select it.", async () => {
		await torrents.torrent(name).click();
	}, page);

	await action("3. Click Server settings in the sidebar's navigation.", async () => {
		await settings.navLink.click();
		await expect(settings.heading).toBeVisible();
	}, page);

	await action("4. Click Resume in the toolbar, if it is shown.", async () => {
		const resume = page.getByRole("button", { name: "Resume", exact: true });
		// The Resume button is shown on wide screens only; it is disabled while nothing is selected.
		const usable = (await resume.isVisible()) && (await resume.isEnabled());
		console.log(`SS13 step 4: Resume usable=${usable}`);
		if (!usable) return;
		const answered = page.waitForResponse(
			(r) => r.url().endsWith("/query") && (r.request().postData() ?? "").includes("ResumeTorrents"),
		);
		await resume.click();
		await answered;
	}, page);

	await verify("5. The torrent is still stopped on http://localhost:18081 a few seconds later.", async () => {
		await page.waitForTimeout(3_000);
		const state = await torrentState(request, SERVER_ONE, name);
		expect(["stoppedDL", "stoppedUP"]).toContain(state);
	}, page);
});
