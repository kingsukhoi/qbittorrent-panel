import { type APIRequestContext, expect } from "@playwright/test";
import { TorrentsPage } from "../support/panel";
import {
	addStoppedTorrent,
	makeTorrentFile,
	removeAllTorrents,
	SERVER_ONE,
	SERVER_TWO,
	type TestServer,
	uniqueName,
} from "../support/servers";
import { test } from "../support/test";

async function torrentsOn(
	request: APIRequestContext,
	server: TestServer,
): Promise<{ hash: string; category: string }[]> {
	const res = await request.get(`${server.url}/api/v2/torrents/info`, {
		headers: { Authorization: `Bearer ${server.apiKey}` },
	});
	return (await res.json()) as { hash: string; category: string }[];
}

async function categoriesOn(
	request: APIRequestContext,
	server: TestServer,
): Promise<Record<string, { savePath: string }>> {
	const res = await request.get(`${server.url}/api/v2/torrents/categories`, {
		headers: { Authorization: `Bearer ${server.apiKey}` },
	});
	return (await res.json()) as Record<string, { savePath: string }>;
}

test("uploads into a category created in the upload dialog, on the chosen server", async ({
	page,
	request,
}) => {
	for (const server of [SERVER_ONE, SERVER_TWO]) {
		await removeAllTorrents(request, server);
	}
	// The server list of the new category lists the servers that have torrents.
	await addStoppedTorrent(request, SERVER_ONE, uniqueName("upnew-one"));
	await addStoppedTorrent(request, SERVER_TWO, uniqueName("upnew-two"));
	const category = uniqueName("upnew-cat");
	const name = uniqueName("upnew-file");
	const { bytes, hash } = makeTorrentFile(name);

	const torrents = new TorrentsPage(page);
	await torrents.open();
	await page.getByRole("button", { name: "Add torrent" }).click();
	const dialog = page.getByRole("dialog", { name: "Upload Torrent" });
	await expect(dialog).toBeVisible();

	await dialog.locator('input[type="file"]').setInputFiles({
		name: `${name}.torrent`,
		mimeType: "application/x-bittorrent",
		buffer: bytes,
	});

	await dialog.getByLabel("Category (Optional)").fill(category);
	await page.getByRole("option", { name: `Create "${category}"` }).click();

	const fields = dialog.getByRole("group", {
		name: `New category "${category}"`,
	});
	await expect(fields).toBeVisible();

	// Submitting without a server is refused and points at the server field.
	await dialog.getByRole("button", { name: "Create & Upload" }).click();
	await expect(fields.getByText("Error: select a server.")).toBeVisible();

	await fields.getByPlaceholder("Select server").click();
	await page
		.getByRole("option", { name: new RegExp(`^${SERVER_TWO.url}`) })
		.click();
	await fields.getByLabel("Path").fill(`/downloads/${category}`);
	await dialog.getByRole("button", { name: "Create & Upload" }).click();

	await expect(dialog).toBeHidden();
	await expect
		.poll(async () =>
			(await torrentsOn(request, SERVER_TWO)).find((t) => t.hash === hash),
		)
		.toMatchObject({ category });
	expect(
		(await torrentsOn(request, SERVER_ONE)).some((t) => t.hash === hash),
	).toBe(false);
	expect((await categoriesOn(request, SERVER_TWO))[category]?.savePath).toBe(
		`/downloads/${category}`,
	);
	expect(Object.keys(await categoriesOn(request, SERVER_ONE))).not.toContain(
		category,
	);
});

test("picking No Category after Create hides the new category fields", async ({
	page,
}) => {
	const category = uniqueName("upnew-cancel");
	const torrents = new TorrentsPage(page);
	await torrents.open();
	await page.getByRole("button", { name: "Add torrent" }).click();
	const dialog = page.getByRole("dialog", { name: "Upload Torrent" });

	await dialog.getByLabel("Category (Optional)").fill(category);
	await page.getByRole("option", { name: `Create "${category}"` }).click();
	const fields = dialog.getByRole("group", {
		name: `New category "${category}"`,
	});
	await expect(fields).toBeVisible();

	await dialog.getByLabel("Category (Optional)").fill("");
	await page.getByRole("option", { name: "No Category" }).click();
	await expect(fields).toBeHidden();
	await expect(dialog.getByRole("button", { name: "Upload" })).toBeVisible();
});
