import { devices, expect, type Locator, type Page } from "@playwright/test";

/** An entry of the sidebar's Views navigation: "Torrents", "RSS" or "Server settings". */
export function viewLink(page: Page, name: string): Locator {
	return page.getByRole("navigation", { name: "Views" }).first().getByRole("link", { name });
}

/** The panel's Torrents page and its sidebar filters. */
export class TorrentsPage {
	/** baseUrl: another panel, e.g. STUB_PANEL_URL; default the main panel. */
	constructor(
		readonly page: Page,
		readonly baseUrl = "",
	) {}

	/** Opens the Torrents page and waits until the first torrent data arrived. */
	async open(): Promise<void> {
		const loaded = this.page.waitForResponse(
			(r) =>
				r.url().endsWith("/query") &&
				(r.request().postData() ?? "").includes("GetTorrents"),
		);
		await this.page.goto(`${this.baseUrl}/torrents`);
		await loaded;
	}

	/** A row (or any text) of the torrent list with this torrent name. */
	torrent(name: string): Locator {
		return this.page.getByText(name, { exact: true });
	}

	/** The page-wide load error ("Failed to load: …"). */
	get loadError(): Locator {
		return this.page.getByRole("alert").filter({ hasText: "Failed to load" });
	}

	/** The warning text the sidebar shows for an unavailable server. */
	unavailableWarning(serverUrl: string): Locator {
		return this.page
			.getByRole("search", { name: "Torrent filters" })
			.getByText(`server ${serverUrl} unavailable`);
	}

	/** Opens a sidebar filter list: "Categories", "Servers", "Trackers", "Tracker status". */
	async openFilter(label: string): Promise<Locator> {
		await this.page.getByRole("button", { name: `Show ${label.toLowerCase()}` }).click();
		const list = this.page.getByRole("listbox");
		await list.waitFor();
		return list;
	}

	/** One option of the open filter list. */
	option(list: Locator, label: string): Locator {
		return list.getByRole("option", { name: new RegExp(`^${escape(label)}\\b`) });
	}

	/**
	 * The visible "Search torrents" box: the desktop sidebar's, or on a phone
	 * the open filters drawer's (a closed drawer is hidden from role locators).
	 */
	get searchBox(): Locator {
		return this.page.getByRole("searchbox", { name: "Search torrents" });
	}

	/** Every visible search box on the page, wherever it is. */
	get anySearchBox(): Locator {
		return this.page.getByRole("searchbox");
	}

	/** The visible "Search torrents" label text above the search box. */
	get searchLabel(): Locator {
		return this.page.locator("label").filter({ hasText: /^Search torrents$/ }).locator("visible=true");
	}

	/** The "Clear filters" button of the visible sidebar or drawer. */
	get clearFilters(): Locator {
		return this.page.getByRole("button", { name: "Clear filters" });
	}

	/** The "Show categories" button of the visible Categories filter. */
	get categoriesButton(): Locator {
		return this.page.getByRole("button", { name: "Show categories" });
	}

	/**
	 * Types a search and waits until the panel took it: the address carries
	 * q=<text> once the 250 ms pause after typing is over.
	 */
	async search(text: string): Promise<void> {
		await this.searchBox.fill(text);
		// Compare the decoded value: the address writes a space as "+".
		await expect
			.poll(() => new URL(this.page.url()).searchParams.get("q"), { message: `search "${text}" in the address` })
			.toBe(text);
	}

	/** The toolbar's phone-only Menu (hamburger) button: opens the drawer with the views and filters. */
	get filtersButton(): Locator {
		return this.page.getByRole("button", { name: "Menu", exact: true });
	}

	/** The accent dot on the Menu button; count 1 while a search or filter is active. */
	get filtersActiveDot(): Locator {
		return this.filtersButton.locator('span[aria-hidden="true"]');
	}
}

function escape(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Phone screen for `test.use(PHONE)`: Pixel 7 viewport, touch, mobile UA.
 * Firefox has no `isMobile` emulation (Playwright rejects it), so it is on
 * only in Chromium; the panel's phone layout follows the viewport width.
 */
export const PHONE = (() => {
	const { defaultBrowserType: _browser, isMobile: _mobile, ...phone } =
		devices["Pixel 7"];
	return {
		...phone,
		isMobile: async (
			{ browserName }: { browserName: string },
			use: (isMobile: boolean) => Promise<void>,
		) => use(browserName === "chromium"),
	};
})();

/** The phone layout's swipeable sheets and drawers (native dialogs). */
export class PhoneSheets {
	constructor(readonly page: Page) {}

	/** The Torrent details bottom sheet (a dialog). Hidden while closed. */
	get details(): Locator {
		return this.page.getByRole("dialog", { name: "Torrent details" });
	}

	/** The tab list at the top of the details sheet; in the viewport only once the sheet is on screen. */
	get detailsTabs(): Locator {
		return this.details.getByRole("tablist", { name: "Torrent details" });
	}

	/** The Menu drawer (a dialog): Views links and the torrent filters. Hidden while closed. */
	get filters(): Locator {
		return this.page.getByRole("dialog", { name: "Menu" });
	}

	/**
	 * Waits until the details sheet is on screen and has finished sliding up.
	 * A tap during the slide can land on the dim area and close the sheet.
	 */
	async expectDetailsOpen(): Promise<void> {
		await expect(this.detailsTabs).toBeInViewport();
		await expect
			.poll(() => settled(this.details, "bottom"), { message: "details sheet settled open" })
			.toBe(true);
	}

	/** Waits until the filters drawer is on screen and has finished sliding in. */
	async expectFiltersOpen(): Promise<void> {
		await expect(this.filters.getByRole("search", { name: "Torrent filters" })).toBeInViewport();
		await expect
			.poll(() => settled(this.filters, "left"), { message: "filters drawer settled open" })
			.toBe(true);
	}

	/** A torrent's row in the phone list (a button named after the torrent). */
	row(name: string): Locator {
		return this.page.getByRole("button", { name: new RegExp(`^${escape(name)} `) });
	}
}

/** True once the drawer's scroller rests at its open snap stop. */
/**
 * True when the sheet is at its open stop and stays there for 200 ms. One
 * reading is not enough: the left drawer's scroller starts at the open stop,
 * then jumps to the closed stop and slides in, so an early reading sees
 * "open" before the slide has even begun.
 */
function settled(dialog: Locator, side: "left" | "bottom"): Promise<boolean> {
	return dialog.locator(".drawer-scroller").evaluate(async (s, side) => {
		const atOpen = () =>
			Math.abs(side === "left" ? s.scrollLeft : s.scrollHeight - s.clientHeight - s.scrollTop) < 1;
		if (!atOpen()) return false;
		await new Promise((r) => setTimeout(r, 200));
		return atOpen();
	}, side);
}

/** The panel's Server settings page: one comparison table column per Server. */
export class ServerSettingsPage {
	/** baseUrl: another panel, e.g. STUB_PANEL_URL; default the main panel. */
	constructor(
		readonly page: Page,
		readonly baseUrl = "",
	) {}

	/** Opens the page through the panel's navigation and waits for the settings data. */
	async open(): Promise<void> {
		await this.page.goto(`${this.baseUrl}/torrents`);
		const loaded = this.page.waitForResponse(
			(r) =>
				r.url().endsWith("/query") &&
				(r.request().postData() ?? "").includes("GetServerSettings"),
		);
		await this.navLink.click();
		await loaded;
		await expect(this.heading).toBeVisible();
	}

	/** The "Server settings" entry of the sidebar's Views navigation. */
	get navLink(): Locator {
		return viewLink(this.page, "Server settings");
	}

	/** Another entry of the sidebar's Views navigation, e.g. "RSS". */
	viewLink(name: string): Locator {
		return viewLink(this.page, name);
	}

	/** The page heading "Server settings". */
	get heading(): Locator {
		return this.page.getByRole("heading", { level: 1, name: "Server settings" });
	}

	/** The "Differences only" checkbox. */
	get differencesOnly(): Locator {
		return this.page.getByRole("checkbox", { name: "Differences only" });
	}

	/** The area the table scrolls in. */
	get scrollArea(): Locator {
		return this.page.getByRole("region", { name: "Server settings of every Server" });
	}

	/** The collapsible section (a <details>) with this name, e.g. "Connections limits". Open when it has the open attribute. */
	section(name: string): Locator {
		return this.page.locator("details").filter({ has: this.summary(name) });
	}

	/** A section's heading line: name, "N settings" and "N differ" or "all match". Click it to open or close the section. */
	summary(name: string): Locator {
		return this.page.locator("summary").filter({
			has: this.page.getByText(name, { exact: true }),
		});
	}

	/**
	 * Opens a section when it is closed. Rows of a closed section are not in the
	 * accessibility tree, so row(), rowHeader() and cell() find them only once
	 * their section is open.
	 */
	async openSection(name: string): Promise<void> {
		const section = this.section(name);
		if ((await section.getAttribute("open")) === null) await this.summary(name).click();
		await expect(section).toHaveAttribute("open", "");
	}

	/** Every section heading line, in page order. */
	get summaries(): Locator {
		return this.page.locator("summary");
	}

	/** The table row of one setting, named by its label (the start of the row's text). */
	row(label: string): Locator {
		// (?!\w), not \b: a label may end in ")", e.g. "Filter path (.dat, .p2p, .p2b)".
		return this.page.getByRole("row", { name: new RegExp(`^${escape(label)}(?!\\w)`) });
	}

	/** The row header (first cell) of a setting: its label plus any "server-specific" marker. */
	rowHeader(label: string): Locator {
		return this.row(label).getByRole("rowheader");
	}

	/** The marker of a Server-specific row, inside rowHeader(label). */
	serverSpecificMarker(label: string): Locator {
		return this.rowHeader(label).getByText("server-specific", { exact: true });
	}

	/**
	 * One Server's cell in a setting's row. Columns are sorted by Server URL:
	 * SERVER_ONE, SERVER_TWO, then the Unavailable server.
	 */
	async cell(label: string, serverUrl: string): Promise<Locator> {
		const row = this.row(label);
		await row.waitFor({ state: "attached" });
		const table = this.page.locator("table").filter({ has: row });
		const headers = await table.getByRole("columnheader").allTextContents();
		const index = headers.findIndex((h) => h.includes(serverUrl));
		if (index < 1) throw new Error(`No column for ${serverUrl} next to "${label}"`);
		return row.locator("th, td").nth(index);
	}

	/** The hidden "(differs from majority)" text a highlighted cell carries for screen readers and tests. */
	differsMarker(cell: Locator): Locator {
		return cell.getByText("differs from majority");
	}

	/** The column header of one Server (it says "unavailable" for an Unavailable server). */
	serverHeader(serverUrl: string): Locator {
		return this.page.getByRole("columnheader", { name: new RegExp(escape(serverUrl)) }).first();
	}

	/** The "Setting" corner cell of a section's table. The section must be open. */
	settingCorner(section: string): Locator {
		return this.section(section).getByRole("columnheader", { name: "Setting", exact: true });
	}

	/** One Server's column header in a section's table. The section must be open. */
	sectionServerHeader(section: string, serverUrl: string): Locator {
		return this.section(section).getByRole("columnheader", { name: new RegExp(escape(serverUrl)) });
	}

	/** Scrolls the table area so that the locator's top edge is `below` px under the area's top edge. */
	async scrollToTop(target: Locator, below = 0): Promise<void> {
		await target.evaluate((e, below) => {
			const area = e.closest('section[aria-label="Server settings of every Server"]');
			if (!area) throw new Error("Not inside the table area");
			area.scrollTop += e.getBoundingClientRect().top - area.getBoundingClientRect().top - below;
		}, below);
	}

	/** Position of a locator's box relative to the table area's top left corner. */
	async offsetInArea(target: Locator): Promise<{ top: number; left: number; bottom: number }> {
		const [box, area] = [await target.boundingBox(), await this.scrollArea.boundingBox()];
		if (!box || !area) throw new Error("Not rendered");
		return { top: box.y - area.y, left: box.x - area.x, bottom: box.y + box.height - area.y };
	}

	/** True when the whole page (not the table area) can scroll sideways. */
	pageScrollsSideways(): Promise<boolean> {
		return this.page.evaluate(
			() => document.documentElement.scrollWidth > document.documentElement.clientWidth,
		);
	}

	/** [scrollWidth, clientWidth] of the table area. */
	scrollAreaWidths(): Promise<[number, number]> {
		return this.scrollArea.evaluate((e) => [e.scrollWidth, e.clientWidth] as [number, number]);
	}

	/**
	 * A cell's in-place control, named "<label> on <server>": the checkbox of a
	 * boolean, or the input that Edit opens. Give the
	 * section when the label is not unique on the page, e.g. "Port".
	 */
	control(label: string, serverUrl: string, section?: string): Locator {
		return this.settingRow(label, section).getByLabel(`${label} on ${serverUrl}`, { exact: true });
	}

	/** The button that opens a cell's input: "Edit …" for a number or text, "Set new …" for a password. */
	editButton(label: string, serverUrl: string, section?: string): Locator {
		return this.settingRow(label, section).getByRole("button", {
			name: new RegExp(`^(Edit|Set new) ${escape(`${label} on ${serverUrl}`)}$`),
		});
	}

	/** The button of an enum cell, or of a boolean whose value is unknown (Unavailable server). It opens the options. */
	optionsButton(label: string, serverUrl: string, section?: string): Locator {
		return this.settingRow(label, section).getByRole("button", {
			name: new RegExp(`^${escape(`${label} on ${serverUrl}`)}:`),
		});
	}

	/** Picks a value for an enum setting, or a boolean whose value is unknown (Unavailable server), as a Draft. */
	async choose(label: string, serverUrl: string, option: string, section?: string): Promise<void> {
		await this.optionsButton(label, serverUrl, section).click();
		await this.page.getByRole("option", { name: option, exact: true }).click();
	}

	/** Types a new value for a number or text setting on one Server, as a Draft. */
	async typeValue(label: string, serverUrl: string, value: string, section?: string): Promise<void> {
		await this.editButton(label, serverUrl, section).click();
		const input = this.control(label, serverUrl, section);
		await input.fill(value);
		await input.press("Enter");
	}

	/** The polite live region beside a cell's open input. It announces the input's error, a moment after the error appears. */
	errorAnnouncement(cell: Locator): Locator {
		return cell.locator("[aria-live=polite]");
	}

	/** row(label), within one section when given. */
	private settingRow(label: string, section?: string): Locator {
		const row = this.row(label);
		return section ? this.section(section).locator(row) : row;
	}

	/** The "Undo" button of one Draft. */
	undo(label: string, serverUrl: string): Locator {
		return this.page.getByRole("button", { name: `Undo ${label} on ${serverUrl}`, exact: true });
	}

	/** The button that opens a number or text setting's input. */
	edit(label: string, serverUrl: string, section?: string): Locator {
		return this.settingRow(label, section).getByRole("button", { name: `Edit ${label} on ${serverUrl}`, exact: true });
	}

	/** The "Use this value on every server" button inside one cell. */
	everyServerButton(cell: Locator): Locator {
		return cell.getByRole("button", { name: /^Use .* on every server for / });
	}

	/** The toolbar's "N changes on M servers". */
	get draftSummary(): Locator {
		return this.page.getByText(/\d+ changes? on \d+ servers?/);
	}

	/** The toolbar's Discard button (all Drafts). */
	get discard(): Locator {
		return this.page.getByRole("button", { name: "Discard", exact: true });
	}

	/** The toolbar's "Review & apply" button. */
	get reviewAndApply(): Locator {
		return this.page.getByRole("button", { name: "Review & apply", exact: true });
	}

	/** The "Copy this server's values to…" button in a Server's column header (the first section's). */
	copyValuesButton(serverUrl: string): Locator {
		return this.page.getByRole("button", { name: `Copy ${serverUrl}'s values to…`, exact: true }).first();
	}

	/** The target picker that copyValuesButton() opens. */
	get copyPicker(): Locator {
		return this.page.getByRole("dialog", { name: /^Copy .*'s values$/ });
	}

	/** The Review & apply confirmation dialog. */
	get confirmation(): Locator {
		return this.page.getByRole("dialog", { name: "Review & apply" });
	}

	/** The confirmation's list for one Server: its old → new changes, then its result after Apply. */
	planFor(serverUrl: string): Locator {
		return this.confirmation.getByRole("listitem").filter({ has: this.page.getByRole("heading", { name: serverUrl, exact: true }) });
	}

	/** The live region in planFor(serverUrl) that announces how Apply went there. Empty until there is a result. */
	resultFor(serverUrl: string): Locator {
		return this.planFor(serverUrl).getByRole("status");
	}

	/** The settings table of one section, by its accessible name. The section must be open. */
	table(section: string): Locator {
		return this.page.getByRole("table", { name: section, exact: true });
	}

	/** The confirmation shown before leaving the page with Drafts. */
	get leaveConfirmation(): Locator {
		return this.page.getByRole("dialog", { name: "Leave without applying?" });
	}

	/** Its safe choice: keep the page and the Drafts. */
	get stay(): Locator {
		return this.leaveConfirmation.getByRole("button", { name: "Stay", exact: true });
	}

	/** Its other choice: lose the Drafts and go on. */
	get leave(): Locator {
		return this.leaveConfirmation.getByRole("button", { name: "Leave", exact: true });
	}
}
