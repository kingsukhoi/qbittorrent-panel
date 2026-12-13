import type { Locator, Page } from "@playwright/test";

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
