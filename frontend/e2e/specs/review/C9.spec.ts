import { writeFileSync } from "node:fs";
import { expect } from "@playwright/test";
import { action, test, verify, watchAppearance } from "../../support/test";
import { TorrentsPage } from "../../support/panel";
import {
	createCategory,
	makeTorrentFile,
	removeAllTorrents,
	SERVER_ONE,
	SERVER_TWO,
	uniqueName,
} from "../../support/servers";

test(
	"C9 Uploading a torrent into a category works while another server is unavailable",
	{ tag: "@qure-case:6c779cfa-3aab-46a3-b0a4-85b8db89d80d" },
	async ({ page, request }, testInfo) => {
		// Preconditions: empty lists on both working Servers, a category with a unique name on the first
		// working Server, and a .torrent file with a unique name on disk. The third Server
		// (http://localhost:18089) is never touched: nothing answers there.
		for (const server of [SERVER_ONE, SERVER_TWO]) {
			await removeAllTorrents(request, server);
		}
		const category = uniqueName("c9-cat");
		await createCategory(request, SERVER_ONE, category);
		const torrentName = uniqueName("c9-upload");
		const torrentPath = testInfo.outputPath(`${torrentName}.torrent`);
		writeFileSync(torrentPath, makeTorrentFile(torrentName).bytes);

		const torrents = new TorrentsPage(page);
		const dialog = page.getByRole("dialog");
		// Set in step 3, read in step 4.
		let uploadResponse: Promise<import("@playwright/test").Response> | undefined;
		let alerts: Awaited<ReturnType<typeof watchAppearance>> | undefined;

		await action(
			"1. Open the panel's Torrents page.",
			async () => {
				await torrents.open();
			},
			page,
		);

		await action(
			"2. Click Add torrent in the toolbar and choose the .torrent file.",
			async () => {
				await page.getByTitle("Add torrent", { exact: true }).click();
				// The dialog root has no box of its own; its title is what the user sees.
				await expect(dialog.getByText("Upload Torrent", { exact: true })).toBeVisible();
				// The file input is hidden in the dialog; setInputFiles works on it directly.
				await page.locator('input[type="file"][accept=".torrent"]').setInputFiles(torrentPath);
				await expect(dialog.getByText(`${torrentName}.torrent`, { exact: true })).toBeVisible();
			},
			page,
		);

		await action(
			"3. Choose the first working server's category and click Upload.",
			async () => {
				// Start the watch before the upload: an error alert would show up only for a moment.
				alerts = await watchAppearance(page, '[role="alert"]');
				await dialog.getByRole("combobox").click();
				await page.getByRole("option", { name: category, exact: true }).click();
				await expect(dialog.getByRole("combobox")).toHaveValue(category);
				uploadResponse = page.waitForResponse((r) => r.url().endsWith("/uploadTorrent"));
				await dialog.getByRole("button", { name: "Upload", exact: true }).click();
			},
			page,
		);

		await verify(
			"4. The dialog closes without an error.",
			async () => {
				const response = await uploadResponse;
				expect(response?.ok(), "The upload request succeeded").toBe(true);
				// The read waits for the upload response, so an error alert had time to appear.
				const shown = await alerts?.appeared(() => uploadResponse ?? Promise.resolve());
				expect(shown ?? [], "No alert appeared during the upload").toEqual([]);
				await expect(dialog).toBeHidden();
			},
			page,
		);

		await verify(
			"5. The uploaded torrent is listed in the torrent list.",
			async () => {
				await expect(torrents.torrent(torrentName)).toBeVisible();
			},
			page,
		);
	},
);
