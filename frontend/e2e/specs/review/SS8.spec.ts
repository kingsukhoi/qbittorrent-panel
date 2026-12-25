import { expect, type Response } from "@playwright/test";
import { ServerSettingsPage } from "../../support/panel";
import { resetConnectionSettings, SERVER_ONE, SERVER_TWO, UNAVAILABLE_SERVER_URL } from "../../support/servers";
import { action, test, verify, watchAppearance } from "../../support/test";

test("SS8 The Unavailable server keeps a marked column with empty cells while the others show values", { tag: "@qure-case:711f620b-a149-4ae7-a121-3246764987d0" }, async ({ page, request }) => {
	// Preconditions: both working Servers on qBittorrent's default Connection settings.
	// The third Server (http://localhost:18089) is never set up: nothing answers there.
	await resetConnectionSettings(request);

	const settings = new ServerSettingsPage(page);
	let loaded!: Promise<Response>;
	let watch!: Awaited<ReturnType<typeof watchAppearance>>;

	await action("1. Open the Server settings page from the sidebar's navigation.", async () => {
		await page.goto("/torrents");
		// The alert watch starts after the last full load, before the navigation click.
		watch = await watchAppearance(page, '[role="alert"]');
		loaded = page.waitForResponse((r) => r.url().endsWith("/query") && (r.request().postData() ?? "").includes("GetServerSettings"));
		await settings.navLink.click();
		await loaded;
		await expect(settings.heading).toBeVisible();
		await expect(settings.summary("Connections limits")).toBeVisible();
	}, page);

	await verify("2. The page shows no Failed to load error.", async () => {
		const alerts = await watch.appeared(() => loaded);
		expect(alerts.filter((text) => text.includes("Failed to load"))).toEqual([]);
		await expect(page.getByRole("alert").filter({ hasText: "Failed to load" })).toHaveCount(0);
	}, page);

	await verify("3. The table has a column headed http://localhost:18089 with an unavailable marker.", async () => {
		await expect(settings.serverHeader(UNAVAILABLE_SERVER_URL)).toContainText(UNAVAILABLE_SERVER_URL);
		await expect(settings.serverHeader(UNAVAILABLE_SERVER_URL)).toContainText("unavailable");
	}, page);

	await verify("4. The columns of http://localhost:18081 and http://localhost:18082 have no unavailable marker.", async () => {
		for (const server of [SERVER_ONE, SERVER_TWO]) {
			await expect(settings.serverHeader(server.url)).toContainText(server.url);
			await expect(settings.serverHeader(server.url)).not.toContainText("unavailable");
		}
	}, page);

	await verify("5. In the Peer connection protocol row, the unavailable server's cell shows a dash, not a value and not not supported.", async () => {
		// The Listening port section is closed while all its settings match; open it to reach the row.
		const section = settings.section("Listening port");
		if (!(await section.evaluate((d) => (d as HTMLDetailsElement).open))) {
			await settings.summary("Listening port").click();
		}
		const cell = await settings.cell("Peer connection protocol", UNAVAILABLE_SERVER_URL);
		await expect(cell).toContainText("—");
		await expect(cell).not.toContainText("not supported");
		await expect(cell).not.toContainText("TCP");
		await expect(cell).not.toContainText("μTP");
	}, page);

	await verify("6. In the same row, both working servers' cells show TCP and μTP.", async () => {
		for (const server of [SERVER_ONE, SERVER_TWO]) {
			const cell = await settings.cell("Peer connection protocol", server.url);
			await expect(cell).toHaveText("TCP and μTP");
		}
	}, page);

	await verify("7. The Connections limits section heading reads all match.", async () => {
		await expect(settings.summary("Connections limits")).toContainText("all match");
	}, page);
});
