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

/** The warning icon of a Server option (lucide "triangle-alert", older name "alert-triangle"). */
const WARNING_ICON = 'svg[class*="triangle-alert"], svg[class*="alert-triangle"]';

test(
	"C3 The Servers list keeps the unavailable server with a warning instead of a count",
	{ tag: "@qure-case:49b5b96e-06e6-463b-8124-1e1db2a6fd3a" },
	async ({ session, request }) => {
		// Preconditions: two working Servers with exactly one stopped torrent each;
		// UNAVAILABLE_SERVER_URL is always unavailable.
		for (const server of [SERVER_ONE, SERVER_TWO]) {
			await removeAllTorrents(request, server);
		}
		await addStoppedTorrent(request, SERVER_ONE, uniqueName("c3-one"));
		await addStoppedTorrent(request, SERVER_TWO, uniqueName("c3-two"));

		const page = await session({ baseURL: test.info().project.use.baseURL });
		const torrents = new TorrentsPage(page);
		let servers = page.locator("body");

		await action(
			"1. Open the panel's Torrents page.",
			async () => {
				await torrents.open();
			},
			page,
		);

		await action(
			"2. Open the Servers list in the sidebar.",
			async () => {
				servers = await torrents.openFilter("Servers");
			},
			page,
		);

		await verify(
			"3. The list offers http://localhost:18089, marked as unavailable with a warning icon and no torrent count.",
			async () => {
				const option = torrents.option(servers, UNAVAILABLE_SERVER_URL);
				await expect(option).toBeVisible();
				// The accessible name carries the URL and "unavailable", and no count.
				await expect(option).toHaveAccessibleName(`${UNAVAILABLE_SERVER_URL} unavailable`);
				await expect(option.locator(WARNING_ICON)).toHaveCount(1);
			},
			page,
		);

		await verify(
			"4. http://localhost:18081 and http://localhost:18082 are listed with a count of 1 and no warning icon.",
			async () => {
				for (const server of [SERVER_ONE, SERVER_TWO]) {
					const option = torrents.option(servers, server.url);
					await expect(option).toBeVisible();
					await expect(option).toHaveAccessibleName(`${server.url} 1`);
					await expect(option.locator(WARNING_ICON)).toHaveCount(0);
				}
			},
			page,
		);
	},
);
