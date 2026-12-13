import { expect } from "@playwright/test";
import { test } from "../support/test";
import {
	addStoppedTorrent,
	removeAllTorrents,
	SERVER_ONE,
	SERVER_TWO,
	UNAVAILABLE_SERVER_URL,
} from "../support/servers";
import { TorrentsPage } from "../support/panel";

test("torrents page loads and reports only the closed-port Server as unavailable", async ({
	page,
	request,
}) => {
	for (const server of [SERVER_ONE, SERVER_TWO]) {
		await removeAllTorrents(request, server);
	}
	await addStoppedTorrent(request, SERVER_ONE, "smoke-one");
	await addStoppedTorrent(request, SERVER_TWO, "smoke-two");

	await page.goto("/");

	await expect(page.getByText("smoke-one")).toBeVisible();
	await expect(page.getByText("smoke-two")).toBeVisible();

	// The sidebar's warning, not the hidden copy inside the closed filters drawer.
	const unavailable = (url: string) => new TorrentsPage(page).unavailableWarning(url);
	await expect(unavailable(UNAVAILABLE_SERVER_URL)).toBeVisible();
	await expect(unavailable(SERVER_ONE.url)).toHaveCount(0);
	await expect(unavailable(SERVER_TWO.url)).toHaveCount(0);
});
