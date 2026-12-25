import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { ServerSettingsPage } from "../../support/panel";
import {
	resetConnectionSettings,
	setStubMode,
	STUB_ONLY_PANEL_URL,
	STUB_SERVER_URL,
} from "../../support/servers";

test(
	"SS12 When every Server is unavailable, the page shows an error with a Retry button that recovers",
	{ tag: "@qure-case:1e062a53-4947-460e-b20f-e6647e85895d" },
	async ({ page, request }) => {
		// Preconditions: the fourth panel manages only the stub Server, and the stub refuses
		// connections, so every Server of that panel is unavailable. The working Servers are reset
		// as every Server settings test does.
		await resetConnectionSettings(request);
		await setStubMode(request, "refuse");

		const settings = new ServerSettingsPage(page, STUB_ONLY_PANEL_URL);
		const alert = page.getByRole("alert");

		await action(
			"1. Open the fourth panel's Server settings page from its sidebar's navigation.",
			async () => {
				await settings.open();
			},
			page,
		);

		await verify(
			"2. The page shows an error that the settings could not be loaded.",
			async () => {
				await expect(alert).toBeVisible();
				await expect(alert).toContainText("Failed to load");
			},
			page,
		);

		await verify(
			"3. A Retry button is shown with the error.",
			async () => {
				await expect(alert.getByRole("button", { name: "Retry" })).toBeVisible();
			},
			page,
		);

		await action(
			"4. Switch the stub server back to working.",
			async () => {
				await setStubMode(request, "proxy");
			},
			page,
		);

		await action(
			"5. Click Retry.",
			async () => {
				await alert.getByRole("button", { name: "Retry" }).click();
			},
			page,
		);

		await verify(
			"6. The error is gone and the table shows the Listening port section with a column for http://localhost:18083.",
			async () => {
				await expect(alert).toHaveCount(0);
				await expect(settings.summary("Listening port")).toBeVisible();
				// With one Server nothing differs, so every section starts closed and its table header is hidden.
				await settings.openSection("Listening port");
				await expect(settings.serverHeader(STUB_SERVER_URL)).toBeVisible();
			},
			page,
		);
	},
);
