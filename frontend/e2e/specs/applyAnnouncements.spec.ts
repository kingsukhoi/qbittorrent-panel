import { expect, type Locator, type Page } from "@playwright/test";
import { ServerSettingsPage } from "../support/panel";
import {
	getServerSettings,
	resetConnectionSettings,
	SERVER_ONE,
	SERVER_TWO,
	UNAVAILABLE_SERVER_URL,
} from "../support/servers";
import { test } from "../support/test";

const UPNP = "Use UPnP / NAT-PMP port forwarding from my router";

test.beforeEach(({ request }) => resetConnectionSettings(request));
test.afterEach(({ request }) => resetConnectionSettings(request));

/**
 * Holds every request of one GraphQL operation until release() is called.
 * release("abort") makes them fail.
 */
async function hold(page: Page, operation: string) {
	let release!: (how: "continue" | "abort") => void;
	const released = new Promise<"continue" | "abort">((resolve) => {
		release = resolve;
	});
	const handler: Parameters<Page["route"]>[1] = async (route) => {
		if (!(route.request().postData() ?? "").includes(operation)) return route.fallback();
		return (await released) === "abort" ? route.abort() : route.continue();
	};
	await page.route("**/query", handler);
	return { release, stop: () => page.unroute("**/query", handler) };
}

/** Marks the region's element, to tell later whether it is still the same one. */
const mark = (region: Locator) => region.evaluate((e) => e.setAttribute("data-e2e-mark", ""));

const apply = (settings: ServerSettingsPage) =>
	settings.confirmation.getByRole("button", { name: "Apply", exact: true }).click();

test("each Server's live region exists before Apply and announces its result by name", async ({ page }) => {
	const settings = new ServerSettingsPage(page);
	await settings.open();
	await settings.openSection("Listening port");
	await settings.control(UPNP, SERVER_ONE.url).uncheck();
	await settings.control(UPNP, SERVER_TWO.url).uncheck();
	await settings.choose(UPNP, UNAVAILABLE_SERVER_URL, "Off");
	await settings.reviewAndApply.click();

	const servers = [SERVER_ONE.url, SERVER_TWO.url, UNAVAILABLE_SERVER_URL];
	for (const url of servers) {
		// By role, so it is in the accessibility tree.
		await expect(settings.resultFor(url)).toHaveCount(1);
		await expect(settings.resultFor(url)).toBeEmpty();
		await mark(settings.resultFor(url));
		// No gap: the space below the changes is the card's own padding and border.
		const gap = await settings.planFor(url).evaluate((card) => {
			const changes = card.querySelector("ul") as HTMLElement;
			const style = getComputedStyle(card);
			return (
				card.getBoundingClientRect().bottom -
				changes.getBoundingClientRect().bottom -
				Number.parseFloat(style.paddingBottom) -
				Number.parseFloat(style.borderBottomWidth)
			);
		});
		expect(Math.abs(gap)).toBeLessThan(1);
	}

	const writes = await hold(page, "SetServerSettings");
	await apply(settings);
	for (const url of servers) {
		await expect(settings.planFor(url).getByText("Applying…")).toBeVisible();
		await expect(settings.resultFor(url)).toBeEmpty();
	}
	writes.release("continue");

	await expect(settings.resultFor(SERVER_ONE.url)).toHaveText(`${SERVER_ONE.url}: Applied`);
	await expect(settings.resultFor(SERVER_TWO.url)).toHaveText(`${SERVER_TWO.url}: Applied`);
	const failed = settings.resultFor(UNAVAILABLE_SERVER_URL);
	await expect(failed).toContainText(`${UNAVAILABLE_SERVER_URL}: Failed: `);
	for (const url of servers) {
		await expect(settings.resultFor(url)).toHaveAttribute("data-e2e-mark");
		await expect(settings.planFor(url).getByText("Applying…")).toHaveCount(0);
	}
	await expect(settings.planFor(UNAVAILABLE_SERVER_URL).getByRole("button", { name: "Retry", exact: true })).toBeVisible();
	await expect(failed.getByRole("button")).toHaveCount(0);
});

test("an Unapplied change is announced with its Server", async ({ page, request }) => {
	const settings = new ServerSettingsPage(page);
	await settings.open();
	await settings.openSection("Proxy server");
	// The proxy port is 16-bit in qBittorrent: a larger number does not stay as sent.
	await settings.typeValue("Port", SERVER_ONE.url, "70000", "Proxy server");
	await settings.reviewAndApply.click();
	await apply(settings);

	const result = settings.resultFor(SERVER_ONE.url);
	await expect(result).toContainText(`${SERVER_ONE.url}: Applied`);
	const reported = (await getServerSettings(request, SERVER_ONE)).proxy_port;
	await expect(result).toContainText(`Unapplied change: Port sent 70000, server reports ${reported}`);
});

test("a stale result is announced, and Refresh announces the new one", async ({ page }) => {
	const settings = new ServerSettingsPage(page);
	await settings.open();
	await settings.openSection("Listening port");
	await settings.control(UPNP, SERVER_ONE.url).uncheck();
	await settings.reviewAndApply.click();
	const result = settings.resultFor(SERVER_ONE.url);
	await mark(result);

	// The write works; reading the Server again fails.
	const reads = await hold(page, "GetServerSettings");
	reads.release("abort");
	await apply(settings);
	await expect(result).toHaveText(
		`${SERVER_ONE.url}: Applied, but the Server could not be read again: values may be stale`,
	);
	const refresh = settings.planFor(SERVER_ONE.url).getByRole("button", { name: "Refresh", exact: true });
	await expect(refresh).toBeVisible();
	await expect(result.getByRole("button")).toHaveCount(0);

	await reads.stop();
	await refresh.click();
	await expect(result).toHaveText(`${SERVER_ONE.url}: Applied`);
	await expect(result).toHaveAttribute("data-e2e-mark");
});

test("every settings table is named after its section", async ({ page }) => {
	const settings = new ServerSettingsPage(page);
	await settings.open();
	const sections = await page.locator("summary span[id]").allTextContents();
	expect(sections).toContain("Connections limits");
	expect(sections).toContain("libtorrent");
	for (const section of sections) {
		await settings.openSection(section);
		await expect(settings.table(section)).toHaveCount(1);
	}
	await expect(page.getByRole("table")).toHaveCount(sections.length);
	await expect(settings.summaries).toHaveCount(sections.length);
});
