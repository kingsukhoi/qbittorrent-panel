import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { ServerSettingsPage } from "../../support/panel";
import {
	resetConnectionSettings,
	SERVER_ONE,
	setStubMode,
	STUB_PANEL_URL,
	STUB_SERVER_URL,
} from "../../support/servers";

test(
	"SS14 A Server that never answers shows as an unavailable column after the wait",
	{ tag: "@qure-case:2585478f-1bb6-40bb-84e2-4fe04d1ff4c3" },
	async ({ page, request }) => {
		// Preconditions: both working Servers have the default Connection settings. The second panel
		// manages SERVER_ONE and the stub Server. The stub is switched to "hang": it accepts requests
		// and never answers, so the panel gives up on it after about 5 s.
		await resetConnectionSettings(request);
		await setStubMode(request, "hang");

		const settings = new ServerSettingsPage(page, STUB_PANEL_URL);
		const protocolLabel = "Peer connection protocol";

		await action(
			"1. Open the second panel's Server settings page from its sidebar's navigation",
			async () => {
				await settings.open();
			},
			page,
		);

		await verify(
			"2. Within ten seconds the table shows a column headed http://localhost:18083 with an unavailable marker",
			async () => {
				// The table's columns are in the sections' tables: open the first section to see them.
				await settings.openSection("Listening port");
				const header = settings.serverHeader(STUB_SERVER_URL);
				await expect(header).toBeVisible({ timeout: 10_000 });
				await expect(header).toContainText(STUB_SERVER_URL);
				await expect(header).toContainText("unavailable");
			},
			page,
		);

		await verify(
			"3. The Peer connection protocol row shows TCP and μTP for http://localhost:18081 and a dash for http://localhost:18083",
			async () => {
				const working = await settings.cell(protocolLabel, SERVER_ONE.url);
				await expect(working).toHaveText("TCP and μTP");
				const unavailable = await settings.cell(protocolLabel, STUB_SERVER_URL);
				await expect(unavailable).toHaveText(/^\s*—\s*unavailable\s*$/);
			},
			page,
		);
	},
);
