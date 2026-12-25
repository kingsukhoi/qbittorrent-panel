import { devices, expect, type Locator, type Page } from "@playwright/test";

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

	/** The Filters drawer (a dialog). Hidden while closed. */
	get filters(): Locator {
		return this.page.getByRole("dialog", { name: "Filters" });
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
function settled(dialog: Locator, side: "left" | "bottom"): Promise<boolean> {
	return dialog.locator(".drawer-scroller").evaluate((s, side) => {
		const open = side === "left" ? s.scrollLeft : s.scrollHeight - s.clientHeight - s.scrollTop;
		return Math.abs(open) < 1;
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
		return this.page.getByRole("navigation", { name: "Views" }).first().getByRole("link", { name: "Server settings" });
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
}
