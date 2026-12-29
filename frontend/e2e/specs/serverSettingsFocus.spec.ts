import { expect } from "@playwright/test";
import { ServerSettingsPage } from "../support/panel";
import {
	resetConnectionSettings,
	SERVER_ONE,
	SERVER_TWO,
	UNAVAILABLE_SERVER_URL,
} from "../support/servers";
import { test } from "../support/test";

const UPLOAD_SLOTS = "Global maximum number of upload slots";
const UPNP = "Use UPnP / NAT-PMP port forwarding from my router";
const PROTOCOL = "Peer connection protocol";

test.beforeEach(({ request }) => resetConnectionSettings(request));
test.afterEach(({ request }) => resetConnectionSettings(request));

for (const cell of [
	{ kind: "number", label: UPLOAD_SLOTS, section: "Connections limits", typed: "7", shown: "7" },
	{ kind: "text", label: "Username", section: "Proxy server", typed: "someone", shown: "someone" },
	{ kind: "password", label: "Password", section: "Proxy server", typed: "secret", shown: "new password set" },
]) {
	test(`Enter and Esc in a ${cell.kind} cell return focus to its edit button`, async ({ page }) => {
		const settings = new ServerSettingsPage(page);
		await settings.open();
		await settings.openSection(cell.section);
		const edit = settings.editButton(cell.label, SERVER_ONE.url, cell.section);
		const input = settings.control(cell.label, SERVER_ONE.url, cell.section);
		const undo = settings.section(cell.section).locator(settings.undo(cell.label, SERVER_ONE.url));

		await edit.focus();
		await page.keyboard.press("Enter");
		await expect(input).toBeFocused();
		await page.keyboard.type("5");
		await page.keyboard.press("Escape");
		await expect(edit).toBeFocused();
		await expect(input).toHaveCount(0);
		await expect(undo).toHaveCount(0);

		await page.keyboard.press("Enter");
		await expect(input).toBeFocused();
		await input.fill(cell.typed);
		await page.keyboard.press("Enter");
		await expect(edit).toBeFocused();
		await expect(input).toHaveCount(0);
		await expect(undo).toBeVisible();
		await expect(await settings.cell(cell.label, SERVER_ONE.url)).toContainText(cell.shown);

		await undo.focus();
		await page.keyboard.press("Enter");
		await expect(undo).toHaveCount(0);
		await expect(edit).toBeFocused();
	});
}

test("leaving a cell's input keeps the value, and focus stays where the user sent it", async ({ page }) => {
	const settings = new ServerSettingsPage(page);
	await settings.open();
	await settings.openSection("Connections limits");

	await settings.editButton(UPLOAD_SLOTS, SERVER_ONE.url).click();
	await settings.control(UPLOAD_SLOTS, SERVER_ONE.url).fill("7");
	await page.keyboard.press("Tab");
	await expect(settings.undo(UPLOAD_SLOTS, SERVER_ONE.url)).toBeVisible();
	await expect(page.getByRole("button", { name: `Use 7 on every server for ${UPLOAD_SLOTS}` })).toBeFocused();

	await settings.editButton(UPLOAD_SLOTS, SERVER_ONE.url).click();
	await settings.control(UPLOAD_SLOTS, SERVER_ONE.url).fill("8");
	await settings.editButton(UPLOAD_SLOTS, SERVER_TWO.url).click();
	await expect(await settings.cell(UPLOAD_SLOTS, SERVER_ONE.url)).toContainText("8");
	await expect(settings.control(UPLOAD_SLOTS, SERVER_TWO.url)).toBeFocused();
});

test("undoing a Draft focuses the control of a checkbox or list cell", async ({ page }) => {
	const settings = new ServerSettingsPage(page);
	await settings.open();
	await settings.openSection("Listening port");

	await settings.control(UPNP, SERVER_ONE.url).uncheck();
	await settings.undo(UPNP, SERVER_ONE.url).focus();
	await page.keyboard.press("Enter");
	await expect(settings.undo(UPNP, SERVER_ONE.url)).toHaveCount(0);
	await expect(settings.control(UPNP, SERVER_ONE.url)).toBeFocused();

	await settings.choose(PROTOCOL, SERVER_ONE.url, "TCP");
	await settings.undo(PROTOCOL, SERVER_ONE.url).focus();
	await page.keyboard.press("Enter");
	await expect(settings.undo(PROTOCOL, SERVER_ONE.url)).toHaveCount(0);
	await expect(settings.optionsButton(PROTOCOL, SERVER_ONE.url)).toBeFocused();

	// Without a Draft the value is unknown again, so the checkbox becomes a list.
	await settings.choose(UPNP, UNAVAILABLE_SERVER_URL, "Off");
	await expect(settings.control(UPNP, UNAVAILABLE_SERVER_URL)).toBeVisible();
	await settings.undo(UPNP, UNAVAILABLE_SERVER_URL).focus();
	await page.keyboard.press("Enter");
	await expect(settings.optionsButton(UPNP, UNAVAILABLE_SERVER_URL)).toBeFocused();
});

test("Apply, Retry and Refresh keep focus on a control inside the dialog", async ({ page }) => {
	// The first read of one Server, which follows its write, fails: its values are stale.
	let failReread = true;
	await page.route("**/query", async (route) => {
		const { query, variables } = route.request().postDataJSON();
		if (failReread && query.includes("GetServerSettings") && variables?.servers) {
			failReread = false;
			await route.abort();
		} else {
			await route.continue();
		}
	});
	const settings = new ServerSettingsPage(page);
	await settings.open();
	await settings.openSection("Listening port");
	await settings.control(UPNP, SERVER_ONE.url).uncheck();
	await settings.choose(UPNP, UNAVAILABLE_SERVER_URL, "Off");
	await settings.reviewAndApply.click();

	const close = settings.confirmation.getByRole("button", { name: "Close", exact: true });
	await settings.confirmation.getByRole("button", { name: "Apply", exact: true }).focus();
	await page.keyboard.press("Enter");
	await expect(close).toBeFocused();

	const refresh = settings.planFor(SERVER_ONE.url).getByRole("button", { name: "Refresh", exact: true });
	await refresh.focus();
	await page.keyboard.press("Enter");
	await expect(close).toBeFocused();
	await expect(settings.planFor(SERVER_ONE.url)).toContainText("Applied");
	await expect(refresh).toHaveCount(0);
	await expect(close).toBeFocused();

	const failed = settings.planFor(UNAVAILABLE_SERVER_URL);
	const retry = failed.getByRole("button", { name: "Retry", exact: true });
	await retry.focus();
	await page.keyboard.press("Enter");
	await expect(close).toBeFocused();
	await expect(failed).toContainText("Failed");
	await expect(close).toBeFocused();
});
