import { expect } from "@playwright/test";
import { viewLink } from "../support/panel";
import { test } from "../support/test";

const TORRENTS = "Torrents | QBittorrent Panel";
const RSS = "RSS | QBittorrent Panel";
const SERVER_SETTINGS = "Server settings | QBittorrent Panel";

for (const [path, title] of [
	["/torrents", TORRENTS],
	["/rss", RSS],
	["/server-settings", SERVER_SETTINGS],
]) {
	test(`opening ${path} by URL gives the title "${title}"`, async ({ page }) => {
		await page.goto(path);
		await expect(page).toHaveTitle(title);
	});
}

test("the title follows navigation inside the panel and browser back/forward", async ({ page }) => {
	await page.goto("/");
	await expect(page).toHaveTitle(TORRENTS);

	await viewLink(page, "RSS").click();
	await expect(page).toHaveTitle(RSS);
	await viewLink(page, "Server settings").click();
	await expect(page).toHaveTitle(SERVER_SETTINGS);
	await viewLink(page, "Torrents").click();
	await expect(page).toHaveTitle(TORRENTS);

	await page.goBack();
	await expect(page).toHaveTitle(SERVER_SETTINGS);
	await page.goBack();
	await expect(page).toHaveTitle(RSS);
	await page.goForward();
	await expect(page).toHaveTitle(SERVER_SETTINGS);
});
