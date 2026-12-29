import { type Dialog, expect, type Page } from "@playwright/test";
import { PHONE, PhoneSheets, ServerSettingsPage } from "../support/panel";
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

/** Opens the page with the section of the UPnP setting open. */
async function openSettings(page: Page): Promise<ServerSettingsPage> {
	const settings = new ServerSettingsPage(page);
	await settings.open();
	await settings.openSection("Listening port");
	return settings;
}

/** Browser back/forward. Not page.goBack(): that waits for a navigation to finish, and these are held. */
function traverse(page: Page, delta: -1 | 1): Promise<void> {
	return page.evaluate((d) => history.go(d), delta);
}

/** Accepts the browser's own leave prompts and records their types. */
function recordPrompts(page: Page): string[] {
	const prompts: string[] = [];
	page.on("dialog", (dialog: Dialog) => {
		prompts.push(dialog.type());
		return dialog.accept();
	});
	return prompts;
}

test("following a link with Drafts asks first: staying keeps them, leaving opens the link", async ({ page }) => {
	const settings = await openSettings(page);
	await settings.control(UPNP, SERVER_ONE.url).uncheck();
	await settings.viewLink("RSS").click();
	await expect(settings.leaveConfirmation).toContainText("1 change will be lost.");
	await expect(settings.stay).toBeFocused();
	await settings.stay.click();
	await expect(settings.leaveConfirmation).toBeHidden();

	await settings.control(UPNP, SERVER_TWO.url).uncheck();
	await settings.viewLink("RSS").click();
	await expect(settings.leaveConfirmation).toContainText("2 changes will be lost.");
	await page.keyboard.press("Escape");
	await expect(settings.leaveConfirmation).toBeHidden();
	await expect(page).toHaveURL(/\/server-settings$/);
	await expect(settings.draftSummary).toHaveText("2 changes on 2 servers");
	await expect(settings.control(UPNP, SERVER_ONE.url)).not.toBeChecked();
	await expect(settings.control(UPNP, SERVER_TWO.url)).not.toBeChecked();

	// A link to the page itself loses nothing.
	await settings.navLink.click();
	await expect(settings.leaveConfirmation).toBeHidden();
	await expect(settings.draftSummary).toHaveText("2 changes on 2 servers");

	await settings.viewLink("RSS").click();
	await settings.leave.click();
	await expect(page).toHaveURL(/\/rss$/);
	await expect(settings.heading).toHaveCount(0);
});

test("browser back and forward with Drafts ask first", async ({ page }) => {
	const settings = await openSettings(page);
	// Leave an entry on both sides: Torrents, Server settings, RSS.
	await settings.viewLink("RSS").click();
	await expect(page).toHaveURL(/\/rss$/);
	await traverse(page, -1);
	await expect(settings.heading).toBeVisible();
	await settings.openSection("Listening port");
	await settings.control(UPNP, SERVER_ONE.url).uncheck();

	for (const delta of [-1, 1] as const) {
		await traverse(page, delta);
		await expect(settings.leaveConfirmation).toContainText("1 change will be lost.");
		await expect(settings.stay).toBeFocused();
		await settings.stay.click();
		await expect(settings.leaveConfirmation).toBeHidden();
		await expect(page).toHaveURL(/\/server-settings$/);
		await expect(settings.draftSummary).toHaveText("1 change on 1 server");
	}

	// Going back and returning before answering withdraws the question.
	await traverse(page, -1);
	await expect(settings.leaveConfirmation).toBeVisible();
	await traverse(page, 1);
	await expect(settings.leaveConfirmation).toBeHidden();
	await expect(page).toHaveURL(/\/server-settings$/);
	await expect(settings.draftSummary).toHaveText("1 change on 1 server");

	await traverse(page, 1);
	await settings.leave.click();
	await expect(page).toHaveURL(/\/rss$/);
	await expect(settings.heading).toHaveCount(0);

	await traverse(page, -1);
	await expect(settings.heading).toBeVisible();
	await settings.openSection("Listening port");
	await settings.control(UPNP, SERVER_ONE.url).uncheck();
	await traverse(page, -1);
	await settings.leave.click();
	await expect(page).toHaveURL(/\/torrents$/);
	await expect(settings.heading).toHaveCount(0);
});

test("reloading or closing the tab with Drafts shows the browser's own prompt", async ({ page }) => {
	const prompts = recordPrompts(page);
	const settings = await openSettings(page);
	await settings.control(UPNP, SERVER_ONE.url).uncheck();
	await page.reload();
	expect(prompts).toEqual(["beforeunload"]);

	await settings.openSection("Listening port");
	await settings.control(UPNP, SERVER_ONE.url).uncheck();
	const closed = page.waitForEvent("close");
	await page.close({ runBeforeUnload: true });
	await closed;
	expect(prompts).toEqual(["beforeunload", "beforeunload"]);
});

const NO_DRAFTS: Record<string, (settings: ServerSettingsPage) => Promise<void>> = {
	"without any edit": async () => {},
	"after Discard": async (settings) => {
		await settings.control(UPNP, SERVER_ONE.url).uncheck();
		await settings.discard.click();
	},
	"after undoing the last Draft": async (settings) => {
		await settings.control(UPNP, SERVER_ONE.url).uncheck();
		await settings.undo(UPNP, SERVER_ONE.url).click();
	},
	"after a fully successful Apply": async (settings) => {
		await settings.control(UPNP, SERVER_ONE.url).uncheck();
		await settings.reviewAndApply.click();
		await settings.confirmation.getByRole("button", { name: "Apply", exact: true }).click();
		await expect(settings.planFor(SERVER_ONE.url)).toContainText("Applied");
		await settings.confirmation.getByRole("button", { name: "Close", exact: true }).click();
	},
};

for (const [when, prepare] of Object.entries(NO_DRAFTS)) {
	test(`leaving ${when} does not ask`, async ({ page, request }) => {
		const prompts = recordPrompts(page);
		const settings = await openSettings(page);
		await prepare(settings);
		await expect(settings.draftSummary).toHaveCount(0);

		await settings.viewLink("RSS").click();
		await expect(page).toHaveURL(/\/rss$/);
		await expect(settings.heading).toHaveCount(0);

		// The same again for a reload, on a fresh visit.
		await traverse(page, -1);
		await expect(settings.heading).toBeVisible();
		await resetConnectionSettings(request);
		await page.reload();
		await settings.openSection("Listening port");
		await prepare(settings);
		await expect(settings.draftSummary).toHaveCount(0);
		await page.reload();
		await expect(settings.heading).toBeVisible();
		expect(prompts).toEqual([]);
		await resetConnectionSettings(request);
	});
}

test("Drafts kept after a failed Apply still ask", async ({ page, request }) => {
	const prompts = recordPrompts(page);
	const settings = await openSettings(page);
	await settings.control(UPNP, SERVER_ONE.url).uncheck();
	await settings.choose(UPNP, UNAVAILABLE_SERVER_URL, "Off");
	await settings.reviewAndApply.click();
	await settings.confirmation.getByRole("button", { name: "Apply", exact: true }).click();
	await expect(settings.planFor(SERVER_ONE.url)).toContainText("Applied");
	await expect(settings.planFor(UNAVAILABLE_SERVER_URL)).toContainText("Failed");
	await settings.confirmation.getByRole("button", { name: "Close", exact: true }).click();
	expect((await getServerSettings(request, SERVER_ONE)).upnp).toBe(false);

	await settings.viewLink("RSS").click();
	await expect(settings.leaveConfirmation).toContainText("1 change will be lost.");
	await settings.stay.click();
	await expect(settings.undo(UPNP, UNAVAILABLE_SERVER_URL)).toBeVisible();
	await page.reload();
	expect(prompts).toEqual(["beforeunload"]);
	await resetConnectionSettings(request);
});

test("an Apply that finishes behind the confirmation lets the navigation go ahead", async ({ page, request }) => {
	const settings = await openSettings(page);
	await settings.control(UPNP, SERVER_ONE.url).uncheck();
	await settings.reviewAndApply.click();

	// Hold the write until the confirmation is open.
	let release = () => {};
	const held = new Promise<void>((resolve) => {
		release = resolve;
	});
	await page.route("**/query", async (route) => {
		await held;
		await route.continue();
	});
	await settings.confirmation.getByRole("button", { name: "Apply", exact: true }).click();
	await traverse(page, -1);
	await expect(settings.leaveConfirmation).toContainText("1 change will be lost.");
	release();
	await expect(page).toHaveURL(/\/torrents$/);
	await expect(settings.heading).toHaveCount(0);
	expect((await getServerSettings(request, SERVER_ONE)).upnp).toBe(false);
	await resetConnectionSettings(request);
});

test.describe("on a phone", () => {
	test.use(PHONE);

	test("a link in the filters drawer asks first, and the drawer closes behind the question", async ({ page }) => {
		await page.goto("/server-settings");
		const settings = new ServerSettingsPage(page);
		const sheets = new PhoneSheets(page);
		await settings.openSection("Listening port");
		await settings.control(UPNP, SERVER_ONE.url).uncheck();

		await page.getByRole("button", { name: "Filters", exact: true }).tap();
		const rss = sheets.filters.getByRole("navigation", { name: "Views" }).getByRole("link", { name: "RSS" });
		await expect(rss).toBeInViewport();
		await rss.tap();
		await expect(settings.leaveConfirmation).toContainText("1 change will be lost.");
		await expect(page.locator('dialog[aria-label="Filters"]')).not.toHaveAttribute("open");
		await expect(settings.stay).toBeFocused();
		await settings.stay.tap();
		await expect(settings.leaveConfirmation).toBeHidden();
		await expect(settings.draftSummary).toHaveText("1 change on 1 server");
	});
});
