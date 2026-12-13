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
