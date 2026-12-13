import { expect } from "@playwright/test";
import { action, test, verify } from "../../support/test";
import { addStoppedTorrent, removeAllTorrents, SERVER_ONE, SERVER_TWO, uniqueName, type TestServer } from "../../support/servers";
import { TorrentsPage } from "../../support/panel";

async function categoryNames(request: import("@playwright/test").APIRequestContext, server: TestServer): Promise<string[]> {
	const res = await request.get(`${server.url}/api/v2/torrents/categories`, {
		headers: { Authorization: `Bearer ${server.apiKey}` },
	});
	return Object.keys((await res.json()) as Record<string, unknown>);
}

test("M6 Adding a category through the add category dialog creates it on the chosen server", { tag: "@qure-case:2dd39491-0499-46fa-a311-67d9610dea32" }, async ({ page, request }) => {
	await removeAllTorrents(request, SERVER_ONE);
	await removeAllTorrents(request, SERVER_TWO);
	// The server list of the dialog lists the servers that have torrents.
	await addStoppedTorrent(request, SERVER_ONE, uniqueName("m6-one"));
	await addStoppedTorrent(request, SERVER_TWO, uniqueName("m6-two"));
	const category = uniqueName("m6-cat");

	const torrents = new TorrentsPage(page);
	const dialog = page.getByRole("dialog", { name: "Create Category" });

	await action("1. Open the panel's Torrents page.", async () => {
		await torrents.open();
	}, page);

	await action("2. Open the add category dialog.", async () => {
		await page.getByRole("button", { name: /^Add categor/ }).click();
		await expect(dialog).toBeVisible();
	}, page);

	await action("3. Enter a new category name, open the server list and choose http://localhost:18082.", async () => {
		await dialog.getByPlaceholder("Category name").fill(category);
		await dialog.getByPlaceholder("Select server").click();
		await page.getByRole("option", { name: /^http:\/\/localhost:18082/ }).click();
	}, page);

	await verify("4. The server list shows above the dialog and the chosen server shows in the dialog.", async () => {
		await expect(dialog.getByPlaceholder("Select server")).toHaveValue(/^http:\/\/localhost:18082/);
	}, page);

	await action("5. Create the category.", async () => {
		await dialog.getByRole("button", { name: "Create", exact: true }).click();
	}, page);

	await verify("6. The dialog closes.", async () => {
		await expect(dialog).toBeHidden();
	}, page);

	await verify("7. The server http://localhost:18082 has the new category, and http://localhost:18081 does not.", async () => {
		await expect.poll(() => categoryNames(request, SERVER_TWO)).toContain(category);
		expect(await categoryNames(request, SERVER_ONE)).not.toContain(category);
	}, page);
});
