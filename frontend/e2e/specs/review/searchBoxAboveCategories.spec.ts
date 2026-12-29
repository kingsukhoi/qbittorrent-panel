import { expect, type Locator, type Page } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { TorrentsPage } from "../../support/panel";
import { addStoppedTorrent, removeAllTorrents, SERVER_ONE, SERVER_TWO, uniqueName } from "../../support/servers";

/** The toolbar: the bar that holds the "Reset sort" button. */
function toolbar(page: Page): Locator {
	return page.getByTitle("Reset sort", { exact: true }).locator("xpath=..");
}

/** The Categories control: the wrapper of its input and its "Show categories" button. */
function categoriesControl(torrents: TorrentsPage): Locator {
	return torrents.categoriesButton.locator("xpath=..");
}

test(
	"The search box sits above Categories with a visible label and is gone from the toolbar",
	{ tag: "@qure-case:86718cb7-8a82-4e75-939c-3d5d0de84479" },
	async ({ page, request }) => {
		// Preconditions: the first working Server has one stopped torrent; no search or filter is active.
		for (const server of [SERVER_ONE, SERVER_TWO]) {
			await removeAllTorrents(request, server);
		}
		const name = uniqueName("search-above-categories");
		await addStoppedTorrent(request, SERVER_ONE, name);

		const torrents = new TorrentsPage(page);

		await action(
			"1. Open the panel's Torrents page.",
			async () => {
				await torrents.open();
			},
			page,
		);

		await verify(
			'2. A "Filters" heading sits below the Views links and above the search box, with a Clear button at its right end.',
			async () => {
				const sidebar = page.getByRole("search", { name: "Torrent filters" });
				const heading = sidebar.getByRole("heading", { name: "Filters", exact: true, level: 2 });
				const views = page.getByRole("navigation", { name: "Views" }).first();
				await expect(heading).toBeVisible();
				await expect(torrents.clearFilters).toBeVisible();
				const headingBox = await heading.boundingBox();
				const viewsBox = await views.boundingBox();
				const searchBox = await torrents.searchBox.boundingBox();
				const clearBox = await torrents.clearFilters.boundingBox();
				const sidebarBox = await sidebar.boundingBox();
				if (!headingBox || !viewsBox || !searchBox || !clearBox || !sidebarBox) {
					throw new Error("The Filters heading, the Views links, the search box or Clear is not rendered");
				}
				expect(viewsBox.y + viewsBox.height).toBeLessThanOrEqual(headingBox.y);
				expect(headingBox.y + headingBox.height).toBeLessThanOrEqual(searchBox.y);
				expect(clearBox.x).toBeGreaterThanOrEqual(headingBox.x + headingBox.width);
				expect(clearBox.x + clearBox.width).toBeLessThanOrEqual(sidebarBox.x + sidebarBox.width + 1);
				const clearCenter = clearBox.y + clearBox.height / 2;
				expect(clearCenter).toBeGreaterThanOrEqual(viewsBox.y + viewsBox.height);
				expect(clearCenter).toBeLessThanOrEqual(searchBox.y);
			},
			page,
		);

		await verify(
			'3. The filter sidebar shows a search box with the visible label "Search torrents" above it.',
			async () => {
				await expect(torrents.searchBox).toBeVisible();
				await expect(torrents.searchLabel).toBeVisible();
				const label = await torrents.searchLabel.boundingBox();
				const box = await torrents.searchBox.boundingBox();
				if (!label || !box) throw new Error("The label or the search box is not rendered");
				expect(label.y + label.height).toBeLessThanOrEqual(box.y);
			},
			page,
		);

		await verify(
			'4. The empty search box shows the hint "Name, hash, path…".',
			async () => {
				await expect(torrents.searchBox).toHaveValue("");
				await expect(torrents.searchBox).toHaveAttribute("placeholder", "Name, hash, path…");
			},
			page,
		);

		await verify(
			"5. The search box is placed above the Categories filter.",
			async () => {
				await expect(categoriesControl(torrents)).toBeVisible();
				const search = await torrents.searchBox.boundingBox();
				const categories = await categoriesControl(torrents).boundingBox();
				if (!search || !categories) throw new Error("The search box or Categories is not rendered");
				expect(search.y + search.height).toBeLessThanOrEqual(categories.y);
			},
			page,
		);

		await verify(
			"6. The left and right edges of the search box line up with those of the Categories control.",
			async () => {
				await expect(categoriesControl(torrents)).toBeVisible();
				const search = await torrents.searchBox.boundingBox();
				const categories = await categoriesControl(torrents).boundingBox();
				if (!search || !categories) throw new Error("The search box or Categories is not rendered");
				expect(Math.abs(search.x - categories.x)).toBeLessThanOrEqual(1);
				expect(Math.abs(search.x + search.width - (categories.x + categories.width))).toBeLessThanOrEqual(1);
			},
			page,
		);

		await verify(
			"7. The toolbar at the top of the page has no search box.",
			async () => {
				// Positive sign first: the torrent is listed, so the page has loaded its data.
				await expect(torrents.torrent(name)).toBeVisible();
				await expect(toolbar(page).getByRole("searchbox")).toHaveCount(0);
			},
			page,
		);

		await verify(
			"8. The Reset sort button is the last control at the right end of the toolbar.",
			async () => {
				await expect(torrents.torrent(name)).toBeVisible();
				const controls = toolbar(page).locator("button:visible");
				const count = await controls.count();
				expect(count).toBeGreaterThan(1);
				const last = controls.nth(count - 1);
				await expect(last).toHaveAttribute("title", "Reset sort");
				const lastBox = await last.boundingBox();
				if (!lastBox) throw new Error("The Reset sort button is not rendered");
				for (let i = 0; i < count - 1; i++) {
					const box = await controls.nth(i).boundingBox();
					if (!box) throw new Error("A toolbar control is not rendered");
					expect(box.x + box.width).toBeLessThanOrEqual(lastBox.x + lastBox.width);
				}
			},
			page,
		);
	},
);
