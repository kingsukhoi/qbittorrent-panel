import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { ServerSettingsPage } from "../../support/panel";
import {
	resetConnectionSettings,
	UNAVAILABLE_SERVER_URL,
} from "../../support/servers";

test.use({ viewport: { width: 900, height: 800 } });

test(
	"SS9 A narrow window scrolls the table sideways inside its area and never the page",
	{ tag: "@qure-case:649abe87-0765-4caf-b4f9-b17f31468704" },
	async ({ page, request }) => {
		// Preconditions: the browser window is 900 x 800 (test.use above). The stack has two working
		// Servers and one unavailable Server, so the table has three Server columns. Both working
		// Servers start on the default Connection settings.
		await resetConnectionSettings(request);

		try {
			const settings = new ServerSettingsPage(page);
			// The first row of the first section, "Listening port".
			const settingLabel = "Peer connection protocol";

			await action(
				"1. Open the Server settings page from the sidebar's navigation",
				async () => {
					await settings.open();
				},
				page,
			);

			await verify(
				"2. The table area is wider inside than it is on screen, so it can scroll sideways",
				async () => {
					const [scrollWidth, clientWidth] = await settings.scrollAreaWidths();
					expect(scrollWidth).toBeGreaterThan(clientWidth);
				},
				page,
			);

			await verify(
				"3. The page as a whole cannot scroll sideways",
				async () => {
					expect(await settings.pageScrollsSideways()).toBe(false);
				},
				page,
			);

			await action(
				"4. Scroll the table area sideways to its right end",
				async () => {
					await settings.scrollArea.evaluate((area) => {
						area.scrollLeft = area.scrollWidth;
					});
					await expect
						.poll(() =>
							settings.scrollArea.evaluate(
								(area) => Math.ceil(area.scrollLeft + area.clientWidth) >= area.scrollWidth,
							),
						)
						.toBe(true);
				},
				page,
			);

			await verify(
				"5. The http://localhost:18089 column header is visible",
				async () => {
					const header = settings.serverHeader(UNAVAILABLE_SERVER_URL);
					await expect(header).toBeVisible();
					await expect(header).toBeInViewport();
				},
				page,
			);

			await verify(
				"6. The setting names stay visible at the left of the table area",
				async () => {
					// Rows of a closed section are not shown; open it without scrolling the area back.
					await settings.openSection("Listening port");
					await expect(settings.rowHeader(settingLabel)).toBeInViewport();
				},
				page,
			);
		} finally {
			await resetConnectionSettings(request);
		}
	},
);
