import type { Page } from "@playwright/test";
import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { TorrentsPage } from "../../support/panel";
import { addStoppedTorrent, removeAllTorrents, SERVER_ONE, SERVER_TWO, UNAVAILABLE_SERVER_URL, uniqueName } from "../../support/servers";

test("C13 Choosing the unavailable server never shows the working servers' torrents", { tag: "@qure-case:829e5858-1f48-4820-bd78-5a82e19163a2" }, async ({ page, request }) => {
	// Preconditions: an empty list on both working Servers, then one stopped torrent on each.
	// The unavailable Server (http://localhost:18089) gets no torrents: nothing answers there.
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, SERVER_TWO);
	const oneName = uniqueName("c13-one");
	const twoName = uniqueName("c13-two");
	await addStoppedTorrent(request, SERVER_ONE, oneName);
	await addStoppedTorrent(request, SERVER_TWO, twoName);

	const torrents = new TorrentsPage(page);
	const working = [oneName, twoName];
	let watch: Awaited<ReturnType<typeof watchWorkingTorrents>> | undefined;

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
		await expect(torrents.torrent(oneName)).toBeVisible();
		await expect(torrents.torrent(twoName)).toBeVisible();
	}, page);

	await action("2. In the Servers list, choose http://localhost:18089.", async () => {
		// The watch is installed before the choice and armed right after it: from the choice on it records
		// every working torrent on the page, until the message that the server is unavailable shows.
		watch = await watchWorkingTorrents(page, working);
		const list = await torrents.openFilter("Servers");
		await torrents.option(list, UNAVAILABLE_SERVER_URL).click();
		await watch.arm();
	}, page);

	await verify("3. From the moment of the choice, the working servers' torrents are not shown, until the message that the server is unavailable appears.", async () => {
		// The read waits for the list's own message. The sidebar warning is on screen from the start, so it is no sign.
		await expect(torrents.loadError).toBeVisible();
		const shown = await watch!.shown();
		expect(shown, "working torrents shown after the choice and before the message").toEqual([]);
	}, page);
});

/**
 * Local helper (not in the shared layer): watchAppearance records only nodes that are added, so a row
 * that stays on screen would be missed. This records, at the start and on every DOM change, which of the
 * given torrent names are on the page, and stops once the unavailable-server message is shown.
 */
async function watchWorkingTorrents(page: Page, names: string[]) {
	const key = `c13-watch-${Date.now()}-${Math.random().toString(36).slice(2)}`;
	await page.evaluate(
		([id, watched]) => {
			const present = (name: string) =>
				Array.from(document.querySelectorAll("body *")).some(
					(el) => el.children.length === 0 && (el.textContent ?? "").trim() === name,
				);
			const messageShown = () => {
				const text = document.body.textContent ?? "";
				// Only the list's own message counts: the sidebar warning is shown from the start.
				return text.includes("Failed to load");
			};
			const store = {
				armed: false,
				done: false,
				shown: [] as string[],
				observer: null as MutationObserver | null,
				sample() {
					if (!store.armed || store.done) return;
					if (messageShown()) {
						store.done = true;
						store.observer?.disconnect();
						return;
					}
					for (const name of watched) {
						if (!store.shown.includes(name) && present(name)) store.shown.push(name);
					}
				},
			};
			store.observer = new MutationObserver(() => store.sample());
			store.observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
			(window as unknown as Record<string, unknown>)[id] = store;
		},
		[key, names] as const,
	);
	return {
		/** Starts recording and samples the page at once; call it right before the choice. */
		async arm(): Promise<void> {
			await page.evaluate((id) => {
				const store = (window as unknown as Record<string, { armed: boolean; sample: () => void }>)[id];
				store.armed = true;
				store.sample();
			}, key);
		},
		/** The watched names that were on the page before the message appeared. */
		async shown(): Promise<string[]> {
			return page.evaluate((id) => {
				const store = (window as unknown as Record<string, { shown: string[] }>)[id];
				return store.shown;
			}, key);
		},
	};
}
