import { expect } from "@playwright/test";
import { ServerSettingsPage } from "../../support/panel";
import { resetConnectionSettings } from "../../support/servers";
import { action, test, verify } from "../../support/test";

test("SS5 On the Connection tab, only the four Server-specific rows carry the server-specific marker", { tag: "@qure-case:e2bd505c-3f2d-4ec8-bd22-728e2f143575" }, async ({ page, request }) => {
	// Preconditions: both working Servers have qBittorrent's default Connection settings.
	await resetConnectionSettings(request);

	const settings = new ServerSettingsPage(page);
	// Local to this spec: the I2P and Proxy server sections, to tell their Host and Port rows apart.
	const i2p = settings.section("I2P");
	const proxy = settings.section("Proxy server");
	// The Connection tab's group only: the Advanced tab has Server-specific rows of its own.
	const connectionTab = settings.scrollArea.getByRole("heading", { name: "Connection", exact: true }).locator("xpath=..");
	const markers = connectionTab.getByText("server-specific", { exact: true });
	// Local to this spec: the shared row() ends its regex in \b, which never matches after the ")" of this label.
	const filterPathMarker = page
		.getByRole("row", { name: /^Filter path \(\.dat, \.p2p, \.p2b\)(?=\s|$)/ })
		.getByRole("rowheader")
		.getByText("server-specific", { exact: true });

	await action("1. Open the Server settings page from the sidebar's navigation.", async () => {
		await settings.open();
	}, page);

	await action("2. Open every section.", async () => {
		const count = await settings.summaries.count();
		for (let i = 0; i < count; i++) {
			const details = settings.summaries.nth(i).locator("xpath=..");
			if (!(await details.evaluate((d) => (d as HTMLDetailsElement).open))) {
				await settings.summaries.nth(i).click();
			}
			await expect(details).toHaveJSProperty("open", true);
		}
	}, page);

	await verify("3. The Port used for incoming connections row is marked server-specific.", async () => {
		await expect(settings.serverSpecificMarker("Port used for incoming connections")).toBeVisible();
	}, page);

	await verify("4. In the I2P section, the Host and Port rows are marked server-specific.", async () => {
		const host = i2p.getByRole("row", { name: /^Host\b/ }).getByRole("rowheader");
		const port = i2p.getByRole("row", { name: /^Port\b/ }).getByRole("rowheader");
		await expect(host.getByText("server-specific", { exact: true })).toBeVisible();
		await expect(port.getByText("server-specific", { exact: true })).toBeVisible();
	}, page);

	await verify("5. The Filter path (.dat, .p2p, .p2b) row is marked server-specific.", async () => {
		await expect(filterPathMarker).toBeVisible();
	}, page);

	await verify("6. No other row under the Connection heading is marked server-specific, for example not Use UPnP / NAT-PMP port forwarding from my router, nor the Proxy server Host and Port.", async () => {
		// Exactly four markers on the Connection tab: the four rows checked in steps 3 to 5.
		await expect(markers).toHaveCount(4);
		await expect(settings.rowHeader("Use UPnP / NAT-PMP port forwarding from my router").getByText("server-specific", { exact: true })).toHaveCount(0);
		const proxyHost = proxy.getByRole("row", { name: /^Host\b/ }).getByRole("rowheader");
		const proxyPort = proxy.getByRole("row", { name: /^Port\b/ }).getByRole("rowheader");
		await expect(proxyHost.getByText("server-specific", { exact: true })).toHaveCount(0);
		await expect(proxyPort.getByText("server-specific", { exact: true })).toHaveCount(0);
	}, page);
});
