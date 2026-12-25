import { expect } from "@playwright/test";
import { ServerSettingsPage } from "../support/panel";
import {
	SERVER_ONE,
	SERVER_TWO,
	setServerSettings,
	UNAVAILABLE_SERVER_URL,
} from "../support/servers";
import { test } from "../support/test";

test("a Connection setting changed on one Server is highlighted, and the Unavailable server keeps its column", async ({
	page,
	request,
}) => {
	await setServerSettings(request, SERVER_TWO, { max_uploads: 20 });
	await setServerSettings(request, SERVER_ONE, { max_uploads: 7 });
	try {
		const settings = new ServerSettingsPage(page);
		await settings.open();

		await expect(settings.summary("Connections limits")).toContainText("1 differ");

		const row = settings.row("Global maximum number of upload slots");
		await expect(row).toContainText("7");
		await expect(row).toContainText("20");
		// With two Servers and two values there is no majority: both cells are marked.
		await expect(row.getByText("differs from majority")).toHaveCount(2);
		await expect(settings.row("Global maximum number of connections").getByText("differs from majority")).toHaveCount(0);

		await expect(settings.serverHeader(UNAVAILABLE_SERVER_URL)).toContainText("unavailable");
		await expect(settings.serverHeader(SERVER_ONE.url)).not.toContainText("unavailable");
	} finally {
		await setServerSettings(request, SERVER_ONE, { max_uploads: 20 });
	}
});
