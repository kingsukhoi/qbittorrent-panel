import { expect, type Locator } from "@playwright/test";
import { ServerSettingsPage } from "../support/panel";
import {
	resetConnectionSettings,
	SERVER_ONE,
	SERVER_TWO,
	UNAVAILABLE_SERVER_URL,
} from "../support/servers";
import { test } from "../support/test";

const LIMITS = "Connections limits";
const UPLOAD_SLOTS = "Global maximum number of upload slots";
const UPLOADS_PER_TORRENT = "Maximum number of upload slots per torrent";
const DISK_QUEUE = "Disk queue size";
const WHOLE_NUMBER = "Error: Enter a whole number, or press Esc to cancel.";

test.beforeEach(({ request }) => resetConnectionSettings(request));

async function expectError(input: Locator, message = WHOLE_NUMBER) {
	await expect(input).toHaveAttribute("aria-invalid", "true");
	await expect(input).toHaveAccessibleDescription(message);
	const id = await input.getAttribute("aria-describedby");
	await expect(input.page().locator(`[id="${id}"]`)).toBeInViewport({ ratio: 1 });
}

async function expectNoError(input: Locator) {
	await expect(input).not.toHaveAttribute("aria-invalid");
	await expect(input).not.toHaveAttribute("aria-describedby");
}

test("Enter on an invalid number keeps the input focused with an error, until the value is valid", async ({ page }) => {
	const settings = new ServerSettingsPage(page);
	await settings.open();
	await settings.openSection(LIMITS);
	const edit = settings.editButton(UPLOAD_SLOTS, SERVER_ONE.url);
	const input = settings.control(UPLOAD_SLOTS, SERVER_ONE.url);
	const announcement = settings.errorAnnouncement(await settings.cell(UPLOAD_SLOTS, SERVER_ONE.url));

	// Empty, not a number, and a fraction that qBittorrent cannot store.
	for (const typed of ["", "-", "1.5"]) {
		await edit.click();
		await input.fill("");
		await input.pressSequentially(typed);
		await expectNoError(input);
		await input.press("Enter");
		await expectError(input);
		await expect(input).toBeFocused();
		await expect(announcement).toHaveText(`${UPLOAD_SLOTS} on ${SERVER_ONE.url}: ${WHOLE_NUMBER}`);
		await expect(settings.draftSummary).toHaveCount(0);

		await input.press("Escape");
		await expect(input).toHaveCount(0);
		await expect(edit).toBeFocused();
		await expect(edit).toHaveText("20");
	}

	await edit.click();
	await input.fill("");
	await input.press("Enter");
	await expectError(input);
	await input.pressSequentially("7");
	await expectNoError(input);
	await expect(announcement).toHaveText("");
	await input.press("Enter");
	await expect(edit).toHaveText("7");

	// A refused edit leaves the Draft as it was.
	await edit.click();
	await input.fill("");
	await input.press("Enter");
	await expectError(input);
	await input.press("Escape");
	await expect(edit).toHaveText("7");
	await expect(settings.draftSummary).toHaveText("1 change on 1 server");
});

test("leaving an invalid number shows and announces the error without trapping focus", async ({ page }) => {
	const settings = new ServerSettingsPage(page);
	await settings.open();
	await settings.openSection(LIMITS);
	const input = settings.control(UPLOAD_SLOTS, SERVER_ONE.url);

	await settings.editButton(UPLOAD_SLOTS, SERVER_ONE.url).click();
	await input.fill("");
	await input.press("Tab");
	await expect(input).not.toBeFocused();
	await expectError(input);
	await expect(settings.errorAnnouncement(await settings.cell(UPLOAD_SLOTS, SERVER_ONE.url))).toHaveText(
		`${UPLOAD_SLOTS} on ${SERVER_ONE.url}: ${WHOLE_NUMBER}`,
	);
	await expect(settings.draftSummary).toHaveCount(0);

	// Another cell can be edited meanwhile, and the error stays.
	await settings.typeValue(UPLOAD_SLOTS, SERVER_TWO.url, "9");
	await expect(settings.draftSummary).toHaveText("1 change on 1 server");
	await expectError(input);

	await input.fill("8");
	await expectNoError(input);
	await input.press("Tab");
	await expect(input).toHaveCount(0);
	await expect(settings.draftSummary).toHaveText("2 changes on 2 servers");
});

test("the click that leaves an invalid number still reaches a control below it", async ({ page }) => {
	const settings = new ServerSettingsPage(page);
	await settings.open();
	await settings.openSection(LIMITS);
	const input = settings.control(UPLOAD_SLOTS, SERVER_ONE.url);
	await settings.editButton(UPLOAD_SLOTS, SERVER_ONE.url).click();
	await input.fill("");

	const below = settings.editButton(UPLOADS_PER_TORRENT, SERVER_ONE.url);
	const before = await below.boundingBox();
	await below.hover();
	await page.mouse.down();
	await expect(input).not.toBeFocused();
	// The error must not move the pressed control before the release.
	expect(await below.boundingBox()).toEqual(before);
	await expectNoError(input);
	await page.mouse.up();

	await expect(settings.control(UPLOADS_PER_TORRENT, SERVER_ONE.url)).toBeFocused();
	await expectError(input);
});

test("a cell opened and left untouched closes without an error, also with an unknown value", async ({ page }) => {
	const settings = new ServerSettingsPage(page);
	await settings.open();
	await settings.openSection(LIMITS);
	for (const server of [SERVER_ONE.url, UNAVAILABLE_SERVER_URL]) {
		const input = settings.control(UPLOAD_SLOTS, server);
		await settings.editButton(UPLOAD_SLOTS, server).click();
		await expect(input).toBeFocused();
		await input.press("Tab");
		await expect(input).toHaveCount(0);
		await expect(settings.editButton(UPLOAD_SLOTS, server)).toBeVisible();
	}

	// Not a number, in a cell that was empty to begin with: an edit all the same.
	const unknown = settings.control(UPLOAD_SLOTS, UNAVAILABLE_SERVER_URL);
	await settings.editButton(UPLOAD_SLOTS, UNAVAILABLE_SERVER_URL).click();
	await unknown.pressSequentially("-");
	await unknown.press("Tab");
	await expectError(unknown);
	await expect(settings.draftSummary).toHaveCount(0);
});

test("Enter and leaving the field both accept a decimal in a setting shown in KiB", async ({ page }) => {
	const settings = new ServerSettingsPage(page);
	await settings.open();
	await settings.openSection("libtorrent");
	const edit = settings.editButton(DISK_QUEUE, SERVER_ONE.url);
	const input = settings.control(DISK_QUEUE, SERVER_ONE.url);
	for (const [typed, key] of [["1.5", "Enter"], ["2.5", "Tab"]]) {
		await edit.click();
		await input.fill(typed);
		await input.press(key);
		await expect(edit).toHaveText(`${typed} KiB`);
	}
	await edit.click();
	await input.fill("");
	await input.press("Enter");
	await expectError(input, "Error: Enter a number, or press Esc to cancel.");
});

test("an empty password drafts nothing and shows no error", async ({ page }) => {
	const settings = new ServerSettingsPage(page);
	await settings.open();
	await settings.openSection("Proxy server");
	const input = settings.control("Password", SERVER_ONE.url, "Proxy server");
	for (const key of ["Enter", "Tab"]) {
		await settings.editButton("Password", SERVER_ONE.url, "Proxy server").click();
		await input.fill("x");
		await input.fill("");
		await input.press(key);
		await expect(input).toHaveCount(0);
		await expect(settings.draftSummary).toHaveCount(0);
	}
});

test("a text cell turns off autocorrect and auto-capitalization", async ({ page }) => {
	const settings = new ServerSettingsPage(page);
	await settings.open();
	await settings.openSection("Proxy server");
	await settings.editButton("Username", SERVER_ONE.url, "Proxy server").click();
	const input = settings.control("Username", SERVER_ONE.url, "Proxy server");
	await expect(input).toHaveAttribute("autocorrect", "off");
	await expect(input).toHaveAttribute("autocapitalize", "none");
});
