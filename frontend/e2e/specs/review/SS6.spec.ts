import { expect, type Response } from "@playwright/test";
import { ServerSettingsPage } from "../../support/panel";
import { resetConnectionSettings, SERVER_ONE, SERVER_TWO, setServerSettings } from "../../support/servers";
import { action, test, verify } from "../../support/test";

const PROXY_PASSWORD = "s3cret-proxy-pw";

test("SS6 A proxy password set on a Server is never shown or sent to the page", { tag: "@qure-case:91b9b602-c8e2-4e9d-a447-868fdc8b3036" }, async ({ page, request }) => {
	// Preconditions: both working Servers on qBittorrent's default Connection settings,
	// then the first working Server gets the proxy password through its API.
	await resetConnectionSettings(request);
	await setServerSettings(request, SERVER_ONE, { proxy_password: PROXY_PASSWORD });
	// The Server must really hold the password (qBittorrent returns it in plain text),
	// or the absence checks below would pass without testing anything.
	const stored = await request.get(`${SERVER_ONE.url}/api/v2/app/preferences`, {
		headers: { Authorization: `Bearer ${SERVER_ONE.apiKey}` },
	});
	expect((await stored.json()).proxy_password, "the Server holds the proxy password").toBe(PROXY_PASSWORD);
	try {
		const settings = new ServerSettingsPage(page);
		// Every Server settings response the page gets, from before the page opens.
		const answers: Response[] = [];
		page.on("response", (r) => {
			if (r.url().endsWith("/query") && (r.request().postData() ?? "").includes("GetServerSettings")) answers.push(r);
		});

		await action("1. Open the Server settings page from the sidebar's navigation.", async () => {
			await settings.open();
		}, page);

		await action("2. Open the Proxy server section.", async () => {
			const section = settings.section("Proxy server");
			if (!(await section.evaluate((e) => e.hasAttribute("open")))) {
				await settings.summary("Proxy server").click();
			}
			await expect(section).toHaveAttribute("open", "");
		}, page);

		await verify("3. The Password row is shown, and both working servers' cells read hidden.", async () => {
			const row = settings.row("Password");
			await expect(row).toHaveCount(1);
			await expect(await settings.cell("Password", SERVER_ONE.url)).toContainText("hidden");
			await expect(await settings.cell("Password", SERVER_TWO.url)).toContainText("hidden");
		}, page);

		await verify("4. The text s3cret-proxy-pw appears nowhere on the page.", async () => {
			await expect(page.getByText(PROXY_PASSWORD)).toHaveCount(0);
			const html = await page.content();
			expect(html).not.toContain(PROXY_PASSWORD);
		}, page);

		await verify("5. The panel's answer to the page's Server settings request contains neither s3cret-proxy-pw nor a password field.", async () => {
			expect(answers.length, "the page sent a Server settings request").toBeGreaterThan(0);
			for (const answer of answers) {
				const body = await answer.text();
				expect(body, "the answer contains the proxy password").not.toContain(PROXY_PASSWORD);
				expect(body, "the answer contains a password field").not.toMatch(/password/i);
			}
		}, page);
	} finally {
		await resetConnectionSettings(request);
	}
});
