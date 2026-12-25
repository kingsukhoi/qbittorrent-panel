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
	'SS10 A setting one Server does not report shows "not supported" and is not counted as a difference',
	{ tag: "@qure-case:4913a56e-4576-4768-a1d7-08fd41388f11" },
	async ({ page, request }) => {
		// Preconditions: both working Servers have the default Connection settings. The second panel
		// manages SERVER_ONE and the stub Server; the stub forwards to SERVER_TWO, which is reset too.
		// The stub is switched so that its settings leave out the UPnP setting.
		await resetConnectionSettings(request);
		await setStubMode(request, "prefs-no-upnp");

		const settings = new ServerSettingsPage(page, STUB_PANEL_URL);
		const upnpLabel = "Use UPnP / NAT-PMP port forwarding from my router";
		const listenLabel = "Port used for incoming connections";
		const bannedLabel = "Manually banned IP addresses";

		await action(
			"1. Open the second panel's Server settings page from its sidebar's navigation",
			async () => {
				await settings.open();
			},
			page,
		);

		await verify(
			"2. In the Use UPnP / NAT-PMP port forwarding from my router row, the stub server's cell reads not supported, not Off, not 0 and not empty",
			async () => {
				const cell = await settings.cell(upnpLabel, STUB_SERVER_URL);
				await expect(cell).toHaveText("not supported");
			},
			page,
		);

		await verify(
			"3. In the same row, the first working server's cell reads On",
			async () => {
				const cell = await settings.cell(upnpLabel, SERVER_ONE.url);
				await expect(cell).toHaveText("On");
			},
			page,
		);

		await verify(
			"4. Neither cell of that row is highlighted as differing",
			async () => {
				const stubCell = await settings.cell(upnpLabel, STUB_SERVER_URL);
				const oneCell = await settings.cell(upnpLabel, SERVER_ONE.url);
				await expect(settings.differsMarker(stubCell)).toHaveCount(0);
				await expect(settings.differsMarker(oneCell)).toHaveCount(0);
			},
			page,
		);

		await verify(
			"5. The Listening port section heading reads 1 differ, counting only the listen port",
			async () => {
				await expect(settings.summary("Listening port").getByText("1 differ", { exact: true })).toBeVisible();
			},
			page,
		);

		await verify(
			"6. In the IP filtering section, the Manually banned IP addresses row reads empty for both servers, not not supported",
			async () => {
				// The IP filtering section has no differences, so the page keeps it closed: open it to read its rows.
				const section = settings.section("IP filtering");
				if (!(await section.evaluate((d) => (d as HTMLDetailsElement).open))) {
					await settings.summary("IP filtering").click();
				}
				await expect(settings.row(bannedLabel)).toBeVisible();
				await expect(await settings.cell(bannedLabel, SERVER_ONE.url)).toHaveText("empty");
				await expect(await settings.cell(bannedLabel, STUB_SERVER_URL)).toHaveText("empty");
			},
			page,
		);

		await action(
			"7. Tick Differences only",
			async () => {
				await settings.differencesOnly.check();
			},
			page,
		);

		await verify(
			"8. The Use UPnP / NAT-PMP port forwarding from my router row is not shown",
			async () => {
				// Positive sign first: the box is ticked and the table has re-rendered with a row that differs.
				await expect(settings.differencesOnly).toBeChecked();
				await expect(settings.row(listenLabel)).toBeVisible();
				await expect(settings.row(upnpLabel)).toHaveCount(0);
			},
			page,
		);
	},
);
