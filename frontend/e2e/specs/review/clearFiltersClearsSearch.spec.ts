import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { TorrentsPage } from "../../support/panel";
import {
	addStoppedTorrent,
	createCategory,
	removeAllTorrents,
	SERVER_ONE,
	SERVER_TWO,
	uniqueName,
} from "../../support/servers";

test(
	"Clear filters appears for a search alone and clears the search and the filters",
	{ tag: "@qure-case:7c931014-7920-4639-8086-bf661b8241c0" },
	async ({ session, request }) => {
		// Preconditions: the first working Server has a new category with a stopped
		// "alpha" torrent in it and a stopped "bravo" torrent without a category; the
		// second has a stopped "charlie" torrent without a category. Nothing else.
		for (const server of [SERVER_ONE, SERVER_TWO]) {
			await removeAllTorrents(request, server);
		}
		const category = uniqueName("c3-category");
		const alpha = uniqueName("alpha");
		const bravo = uniqueName("bravo");
		const charlie = uniqueName("charlie");
		await createCategory(request, SERVER_ONE, category);
		await addStoppedTorrent(request, SERVER_ONE, alpha, { category });
		await addStoppedTorrent(request, SERVER_ONE, bravo);
		await addStoppedTorrent(request, SERVER_TWO, charlie);

		const page = await session({ baseURL: test.info().project.use.baseURL });
		const torrents = new TorrentsPage(page);

		await action(
			"1. Open the panel's Torrents page.",
			async () => {
				await torrents.open();
			},
			page,
		);

		await verify(
			"2. The Clear button in the Filters heading is grayed out.",
			async () => {
				// Positive sign first: the unfiltered list is there.
				await expect(torrents.torrent(bravo)).toBeVisible();
				await expect(torrents.clearFilters).toBeVisible();
				await expect(torrents.clearFilters).toHaveAttribute("aria-disabled", "true");
			},
			page,
		);

		await verify(
			"3. A screen reader still reaches the grayed-out Clear button and hears it as unavailable.",
			async () => {
				// A grayed-out button stays in the accessibility tree as disabled
				// (aria-disabled), and it keeps keyboard focus.
				const unavailable = page.getByRole("button", { name: "Clear filters", disabled: true });
				await expect(unavailable).toBeVisible();
				await unavailable.focus();
				await expect(unavailable).toBeFocused();
				await expect(unavailable).toHaveAttribute("aria-disabled", "true");
			},
			page,
		);

		await action(
			"4. Click the grayed-out Clear button.",
			async () => {
				// Force: Playwright waits on an aria-disabled button, and the click must
				// reach it to check that it does nothing.
				await torrents.clearFilters.click({ force: true });
			},
			page,
		);

		await verify(
			"5. Nothing changes: both alpha and bravo are still listed.",
			async () => {
				await expect(torrents.torrent(alpha)).toBeVisible();
				await expect(torrents.torrent(bravo)).toBeVisible();
			},
			page,
		);

		await action(
			"6. Type \"alpha\" into the Search torrents box and wait until the list updates.",
			async () => {
				await torrents.search("alpha");
				await expect(torrents.torrent(alpha)).toBeVisible();
				await expect(torrents.torrent(bravo)).toHaveCount(0);
			},
			page,
		);

		await verify(
			"7. The Clear button is no longer grayed out.",
			async () => {
				await expect(torrents.clearFilters).toHaveAttribute("aria-disabled", "false");
			},
			page,
		);

		await action(
			"8. Open the Categories list and choose the new category.",
			async () => {
				const list = await torrents.openFilter("Categories");
				await torrents.option(list, category).click();
			},
			page,
		);

		await action(
			"9. Open the Servers list and choose http://localhost:18081.",
			async () => {
				const list = await torrents.openFilter("Servers");
				await torrents.option(list, SERVER_ONE.url).click();
			},
			page,
		);

		await verify(
			"10. The list shows only the alpha torrent.",
			async () => {
				// Positive sign first: the alpha torrent is listed, then the others are absent.
				await expect(torrents.torrent(alpha)).toBeVisible();
				await expect(torrents.torrent(bravo)).toHaveCount(0);
				await expect(torrents.torrent(charlie)).toHaveCount(0);
			},
			page,
		);

		await action(
			"11. Click Clear filters.",
			async () => {
				await torrents.clearFilters.click();
			},
			page,
		);

		await verify(
			"12. The Search torrents box is empty.",
			async () => {
				await expect(torrents.searchBox).toHaveValue("");
			},
			page,
		);

		await verify(
			"13. The Categories filter and the Servers filter both show All again.",
			async () => {
				// With nothing chosen the filter input is empty and shows its "All (n)" placeholder.
				// Three torrents are listed, so n is 3.
				const categories = page.getByRole("combobox", { name: "Categories" });
				const servers = page.getByRole("combobox", { name: "Servers" });
				await expect(categories).toHaveValue("");
				await expect(categories).toHaveAttribute("placeholder", "All (3)");
				await expect(servers).toHaveValue("");
				await expect(servers).toHaveAttribute("placeholder", "All (3)");
			},
			page,
		);

		await verify(
			"14. The list shows all three torrents and the Clear button is grayed out again.",
			async () => {
				// Positive sign first: all three torrents are listed, then the button state.
				await expect(torrents.torrent(alpha)).toBeVisible();
				await expect(torrents.torrent(bravo)).toBeVisible();
				await expect(torrents.torrent(charlie)).toBeVisible();
				await expect(torrents.clearFilters).toHaveAttribute("aria-disabled", "true");
			},
			page,
		);
	},
);
