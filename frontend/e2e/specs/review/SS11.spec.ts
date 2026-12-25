import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { ServerSettingsPage } from "../../support/panel";
import {
	resetConnectionSettings,
	SERVER_ONE,
	SERVER_TWO,
	setServerSettings,
	STUB_SERVER_URL,
	THREE_SERVER_PANEL_URL,
} from "../../support/servers";

test(
	"SS11 With three working Servers, only the odd Server out is highlighted",
	{ tag: "@qure-case:5e5a0fc5-775b-4152-98b0-cbdeb893ab22" },
	async ({ page, request }) => {
		// Preconditions: the third panel manages SERVER_ONE, SERVER_TWO and the stub Server (which
		// forwards to SERVER_TWO, so it reports the same settings). Both real Servers start on the
		// default Connection settings, with listen ports that differ only by the listen-port row.
		// Then SERVER_ONE gets 7 global upload slots; the other two keep 20.
		await resetConnectionSettings(request);
		await setServerSettings(request, SERVER_ONE, { listen_port: 6881 });
		await setServerSettings(request, SERVER_TWO, { listen_port: 6882 });
		await setServerSettings(request, SERVER_ONE, { max_uploads: 7 });

		const settings = new ServerSettingsPage(page, THREE_SERVER_PANEL_URL);
		const sectionName = "Connections limits";
		const uploadLabel = "Global maximum number of upload slots";

		await action(
			"1. Open the third panel's Server settings page from its sidebar's navigation",
			async () => {
				await settings.open();
			},
			page,
		);

		await verify(
			"2. The Connections limits section heading reads 1 differ",
			async () => {
				await expect(settings.summary(sectionName).getByText("1 differ", { exact: true })).toBeVisible();
			},
			page,
		);

		await verify(
			"3. In the Global maximum number of upload slots row, the cell of http://localhost:18081 shows 7 and is highlighted as differing",
			async () => {
				await settings.openSection(sectionName);
				const cell = await settings.cell(uploadLabel, SERVER_ONE.url);
				await expect(cell).toHaveText(/^7( \(differs from majority\))?$/);
				await expect(settings.differsMarker(cell)).toHaveCount(1);
			},
			page,
		);

		await verify(
			"4. In the same row, the cells of http://localhost:18082 and http://localhost:18083 show 20 and are not highlighted",
			async () => {
				await settings.openSection(sectionName);
				const twoCell = await settings.cell(uploadLabel, SERVER_TWO.url);
				const stubCell = await settings.cell(uploadLabel, STUB_SERVER_URL);
				await expect(twoCell).toHaveText("20");
				await expect(stubCell).toHaveText("20");
				await expect(settings.differsMarker(twoCell)).toHaveCount(0);
				await expect(settings.differsMarker(stubCell)).toHaveCount(0);
			},
			page,
		);
	},
);
