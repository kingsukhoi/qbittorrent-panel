import { expect, type Locator } from "@playwright/test";
import { ServerSettingsPage } from "../support/panel";
import { resetConnectionSettings, SERVER_ONE, SERVER_TWO, UNAVAILABLE_SERVER_URL } from "../support/servers";
import { test } from "../support/test";

// Small enough that the table scrolls both ways: three Server columns do not fit.
test.use({ viewport: { width: 900, height: 500 } });

const LONG_SECTION = "libtorrent";
const SERVERS = [SERVER_ONE.url, SERVER_TWO.url, UNAVAILABLE_SERVER_URL];

/** True when the locator's element itself is what shows at its corners and center. */
function isOnTop(target: Locator): Promise<boolean> {
	return target.evaluate((e) => {
		const box = e.getBoundingClientRect();
		const points = [
			[0.02, 0.05],
			[0.98, 0.05],
			[0.02, 0.95],
			[0.98, 0.95],
			[0.5, 0.5],
		];
		return points.every(([x, y]) => {
			const hit = document.elementFromPoint(box.left + box.width * x, box.top + box.height * y);
			// The hit may be a label or button around the element, never a cell over it.
			return hit !== null && (e.contains(hit) || (hit.contains(e) && !hit.matches("th, td, tr, table")) || hit === e.closest("td, th"));
		});
	});
}

/** The alpha channel of the element's background, 0 to 1, as the browser paints it. */
function backgroundAlpha(target: Locator): Promise<number> {
	return target.evaluate((e) => {
		const canvas = document.createElement("canvas");
		canvas.width = canvas.height = 1;
		const context = canvas.getContext("2d");
		if (!context) throw new Error("No canvas");
		context.fillStyle = getComputedStyle(e).backgroundColor;
		context.fillRect(0, 0, 1, 1);
		return context.getImageData(0, 0, 1, 1).data[3] / 255;
	});
}

async function openLongSection(settings: ServerSettingsPage): Promise<void> {
	await settings.open();
	await settings.openSection(LONG_SECTION);
}

test("Server names stay at the top while their section scrolls, and leave with it", async ({ page, request }) => {
	await resetConnectionSettings(request);
	const settings = new ServerSettingsPage(page);
	await openLongSection(settings);
	const rows = settings.section(LONG_SECTION).locator("tbody tr");

	await settings.scrollToTop(rows.nth(10));
	for (const server of SERVERS) {
		const header = settings.sectionServerHeader(LONG_SECTION, server);
		expect((await settings.offsetInArea(header)).top).toBeCloseTo(0, 0);
	}
	await expect(settings.sectionServerHeader(LONG_SECTION, UNAVAILABLE_SERVER_URL)).toContainText("unavailable");

	// The section's end pushes its headers out of the area.
	await settings.openSection("Listening port");
	const first = settings.sectionServerHeader("Listening port", SERVER_ONE.url);
	await settings.scrollToTop(settings.section("Listening port").locator("tbody tr").last());
	expect((await settings.offsetInArea(first)).top).toBeCloseTo(0, 0);
	await settings.scrollToTop(settings.summary("Connections limits"));
	expect((await settings.offsetInArea(first)).bottom).toBeLessThanOrEqual(0);
});

test("the setting names stay at the left, under the opaque Setting corner cell", async ({ page, request }) => {
	await resetConnectionSettings(request);
	const settings = new ServerSettingsPage(page);
	await openLongSection(settings);
	const rows = settings.section(LONG_SECTION).locator("tbody tr");
	const corner = settings.settingCorner(LONG_SECTION);

	// Half of a row and part of a Server column are under the sticky cells.
	await settings.scrollArea.evaluate((area) => {
		area.scrollLeft = 60;
	});
	await settings.scrollToTop(rows.nth(10), -10);

	const cornerAt = await settings.offsetInArea(corner);
	expect(cornerAt.top).toBeCloseTo(0, 0);
	expect(cornerAt.left).toBeCloseTo(0, 0);
	const name = rows.nth(12).getByRole("rowheader");
	expect((await settings.offsetInArea(name)).left).toBeCloseTo(0, 0);

	expect(await isOnTop(corner)).toBe(true);
	expect(await isOnTop(name)).toBe(true);
	for (const cell of [corner, name, settings.sectionServerHeader(LONG_SECTION, SERVER_TWO.url)]) {
		expect(await backgroundAlpha(cell)).toBe(1);
	}
	expect(await settings.pageScrollsSideways()).toBe(false);
});

test("the copy button of a stuck header opens the copy picker", async ({ page, request }) => {
	await resetConnectionSettings(request);
	const settings = new ServerSettingsPage(page);
	await openLongSection(settings);
	await settings.scrollToTop(settings.section(LONG_SECTION).locator("tbody tr").nth(10));

	const header = settings.sectionServerHeader(LONG_SECTION, SERVER_ONE.url);
	const copy = header.getByRole("button", { name: `Copy ${SERVER_ONE.url}'s values to…`, exact: true });
	expect(await isOnTop(copy)).toBe(true);
	const box = await copy.boundingBox();
	if (!box) throw new Error("No copy button");
	// A plain mouse click: Playwright's click() may scroll the header first.
	await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
	await expect(settings.copyPicker).toBeVisible();
	await expect(settings.copyPicker).toContainText(SERVER_ONE.url);
});

test("the scroll area is a tab stop with a focus outline, and scrolls with the keyboard", async ({ page, request }) => {
	await resetConnectionSettings(request);
	const settings = new ServerSettingsPage(page);
	await openLongSection(settings);
	await settings.scrollArea.evaluate((area) => {
		area.scrollTop = 0;
	});

	// Explicit: Chrome skips a scroll area that contains focusable controls.
	await expect(settings.scrollArea).toHaveAttribute("tabindex", "0");
	// Discard and Review & apply are disabled, so the area is the next stop.
	await settings.differencesOnly.focus();
	await page.keyboard.press("Tab");
	await expect(settings.scrollArea).toBeFocused();
	await expect(settings.scrollArea).toHaveCSS("outline-style", "solid");
	await expect(settings.scrollArea).toHaveCSS("outline-width", "2px");

	await page.keyboard.press("PageDown");
	await expect.poll(() => settings.scrollArea.evaluate((area) => area.scrollTop)).toBeGreaterThan(0);
});

test("a control focused with the keyboard is never behind the sticky cells", async ({ page, request }) => {
	await resetConnectionSettings(request);
	const settings = new ServerSettingsPage(page);
	await openLongSection(settings);
	const section = settings.section(LONG_SECTION);
	const focused = page.locator(":focus");

	// Backwards through the rows, so focus moves up under the headers and left under the setting column.
	await section.locator("tbody tr").nth(16).locator("td button, td input").last().focus();
	const uncovered: boolean[] = [];
	for (let i = 0; i < 40; i++) {
		await page.keyboard.press("Shift+Tab");
		uncovered.push(await isOnTop(focused));
	}
	expect(await section.evaluate((s) => s.contains(document.activeElement))).toBe(true);
	expect(uncovered).not.toContain(false);

	// And forwards again.
	for (let i = 0; i < 40; i++) {
		await page.keyboard.press("Tab");
		expect(await isOnTop(focused)).toBe(true);
	}
	expect(await settings.pageScrollsSideways()).toBe(false);
});
