import { expect, type Locator, type Page } from "@playwright/test";
import { contrast } from "../support/contrast";
import { ServerSettingsPage, TorrentsPage } from "../support/panel";
import {
	addStoppedTorrent,
	makeTorrentFile,
	removeAllTorrents,
	resetConnectionSettings,
	SERVER_ONE,
	SERVER_TWO,
	setServerSettings,
	setStubMode,
	STUB_SERVER_URL,
	THREE_SERVER_PANEL_URL,
	UNAVAILABLE_SERVER_URL,
	uniqueName,
} from "../support/servers";
import { test } from "../support/test";

const TEXT_MIN = 4.5;
const BORDER_MIN = 3;
const TARGET_MIN = 24;

const UPLOAD_SLOTS = "Global maximum number of upload slots";
const CONNECTIONS = "Global maximum number of connections";
const BANNED = "Manually banned IP addresses";
const UPNP = "Use UPnP / NAT-PMP port forwarding from my router";
const PROTOCOL = "Peer connection protocol";

async function expectContrast(name: string, element: Locator, min: number, of: "text" | "border" = "text") {
	const { ratio, foreground, background } = await contrast(element, of);
	console.log(`${name}: ${ratio.toFixed(2)}:1 (${foreground} on ${background})`);
	expect.soft(ratio, `${name}: ${foreground} on ${background}`).toBeGreaterThanOrEqual(min);
	return background;
}

/** Checks an enabled accent button's text, first without and then with the pointer on it. */
async function expectAccentButton(page: Page, name: string, button: Locator) {
	await expect(button).toBeEnabled();
	await page.mouse.move(0, 0);
	const normal = await expectContrast(name, button, TEXT_MIN);
	await button.hover();
	const hovered = await expectContrast(`${name}, hover`, button, TEXT_MIN);
	expect(hovered, `${name} changes color on hover`).not.toBe(normal);
}

async function expectTarget(name: string, button: Locator) {
	const box = await boxOf(button);
	console.log(`${name}: ${box.width}x${box.height}`);
	expect.soft(box.width, `${name} width`).toBeGreaterThanOrEqual(TARGET_MIN);
	expect.soft(box.height, `${name} height`).toBeGreaterThanOrEqual(TARGET_MIN);
	return box;
}

async function boxOf(element: Locator) {
	const box = await element.boundingBox();
	if (!box) throw new Error("The element is not shown");
	return box;
}

test("accent buttons of the torrent dialogs have readable text", async ({ page, request }) => {
	for (const server of [SERVER_ONE, SERVER_TWO]) await removeAllTorrents(request, server);
	const name = uniqueName("contrast");
	await addStoppedTorrent(request, SERVER_ONE, name);
	const torrents = new TorrentsPage(page);
	await torrents.open();
	await expect(torrents.torrent(name)).toBeVisible();

	await page.getByRole("button", { name: "Add torrent" }).click();
	const upload = page.getByRole("dialog", { name: "Upload Torrent" });
	await upload.locator('input[type="file"]').setInputFiles({
		name: "contrast.torrent",
		mimeType: "application/x-bittorrent",
		buffer: makeTorrentFile("contrast").bytes,
	});
	await expectAccentButton(page, "Upload Torrent", upload.getByRole("button", { name: "Upload", exact: true }));
	await upload.getByRole("button", { name: "Cancel" }).click();

	await page.getByRole("checkbox", { name: "Select all torrents" }).check();
	await page.getByRole("button", { name: "Recheck", exact: true }).click();
	const recheck = page.getByRole("dialog", { name: "Recheck 1 torrent?" });
	await expectAccentButton(page, "Recheck", recheck.getByRole("button", { name: "Recheck", exact: true }));
	await recheck.getByRole("button", { name: "Cancel" }).click();

	await page.getByRole("button", { name: /^Add categor/ }).click();
	const category = page.getByRole("dialog", { name: "Create Category" });
	await expectAccentButton(page, "Create Category", category.getByRole("button", { name: "Create", exact: true }));
	await category.getByRole("button", { name: "Cancel" }).click();
});

test("accent buttons of the RSS page have readable text", async ({ page }) => {
	// A panel whose Servers all work: the RSS page does not load while one is unavailable.
	await new TorrentsPage(page, THREE_SERVER_PANEL_URL).open();
	await page.getByRole("navigation", { name: "Views" }).first().getByRole("link", { name: "RSS" }).click();
	await page.getByRole("button", { name: "Add feed" }).click();
	const feed = page.getByRole("dialog", { name: "Add RSS Feed" });
	await expectAccentButton(page, "Add RSS Feed", feed.getByRole("button", { name: "Add", exact: true }));
	await feed.getByRole("button", { name: "Cancel" }).click();

	await page.getByRole("button", { name: "Download rules" }).click();
	await page.getByRole("button", { name: "New rule" }).click();
	await expectAccentButton(page, "RSS rule editor", page.getByRole("button", { name: "Save", exact: true }));
});

test("accent buttons of the Server settings page have readable text", async ({ page, request }) => {
	await resetConnectionSettings(request);
	const settings = new ServerSettingsPage(page);
	await settings.open();
	await settings.openSection("Connections limits");

	await settings.typeValue(UPLOAD_SLOTS, SERVER_ONE.url, "7");
	await expectAccentButton(page, "Review & apply", settings.reviewAndApply);

	await settings.reviewAndApply.click();
	await expectAccentButton(page, "Apply", settings.confirmation.getByRole("button", { name: "Apply", exact: true }));
	await settings.confirmation.getByRole("button", { name: "Cancel", exact: true }).click();

	await settings.copyValuesButton(SERVER_ONE.url).click();
	await settings.copyPicker.getByRole("checkbox", { name: SERVER_TWO.url, exact: true }).check();
	await expectAccentButton(page, "Copy values", settings.copyPicker.getByRole("button", { name: "Copy", exact: true }));
});

test("muted cell texts and an open input's border are readable on plain, highlighted and Draft cells", async ({
	page,
	request,
}) => {
	await resetConnectionSettings(request);
	try {
		// Plain rows.
		const settings = new ServerSettingsPage(page);
		await settings.open();
		await settings.openSection("IP filtering");
		await settings.openSection("Connections limits");
		const emptyText = async () => (await settings.cell(BANNED, SERVER_ONE.url)).getByText("empty", { exact: true });
		const dash = async (label: string) =>
			(await settings.cell(label, UNAVAILABLE_SERVER_URL)).getByText("—", { exact: true });
		const inputBorder = async (name: string, label: string) => {
			await settings.edit(label, SERVER_ONE.url).click();
			const input = settings.control(label, SERVER_ONE.url);
			await expect(input).toBeFocused();
			await expectContrast(name, input, BORDER_MIN, "border");
			await input.press("Escape");
		};
		await page.mouse.move(0, 0);
		await expectContrast("empty, plain row", await emptyText(), TEXT_MIN);
		await expectContrast("—, plain row", await dash(CONNECTIONS), TEXT_MIN);
		await inputBorder("input border, plain row", CONNECTIONS);

		// The button around the text gets its own background under the pointer.
		await settings.edit(BANNED, SERVER_ONE.url).hover();
		await expectContrast("empty, plain row, hover", await emptyText(), TEXT_MIN);
		await settings.edit(CONNECTIONS, UNAVAILABLE_SERVER_URL).hover();
		await expectContrast("—, plain row, hover", await dash(CONNECTIONS), TEXT_MIN);

		// Highlighted rows, then Drafts in them.
		await setServerSettings(request, SERVER_TWO, { banned_IPs: "192.0.2.1", max_connec: 300 });
		await settings.open();
		await expect(settings.summary("IP filtering")).toContainText("1 differ");
		await page.mouse.move(0, 0);
		await expectContrast("empty, highlighted row", await emptyText(), TEXT_MIN);
		await expectContrast("—, highlighted row", await dash(CONNECTIONS), TEXT_MIN);
		await inputBorder("input border, highlighted row", CONNECTIONS);

		await settings.typeValue(CONNECTIONS, SERVER_ONE.url, "400");
		await expect(settings.undo(CONNECTIONS, SERVER_ONE.url)).toBeVisible();
		await inputBorder("input border, Draft in a highlighted row", CONNECTIONS);

		// An empty Draft: clear the text of the Server that has one.
		await settings.typeValue(BANNED, SERVER_TWO.url, "");
		await expect(settings.undo(BANNED, SERVER_TWO.url)).toBeVisible();
		await page.mouse.move(0, 0);
		const emptyDraft = (await settings.cell(BANNED, SERVER_TWO.url)).getByText("empty", { exact: true });
		await expectContrast("empty, Draft in a highlighted row", emptyDraft, TEXT_MIN);

		// "not supported" (it cannot have a Draft): the stub Server leaves out
		// UPnP, and the row is highlighted once the other two Servers differ.
		await setStubMode(request, "prefs-no-upnp");
		const three = new ServerSettingsPage(page, THREE_SERVER_PANEL_URL);
		const unsupported = async () =>
			(await three.cell(UPNP, STUB_SERVER_URL)).getByText("not supported", { exact: true });
		await three.open();
		await three.openSection("Listening port");
		const plain = await expectContrast("not supported, plain row", await unsupported(), TEXT_MIN);
		await setServerSettings(request, SERVER_ONE, { upnp: false });
		await three.open();
		await three.openSection("Listening port");
		const highlighted = await expectContrast("not supported, highlighted row", await unsupported(), TEXT_MIN);
		expect(highlighted, "the row is highlighted").not.toBe(plain);
	} finally {
		await resetConnectionSettings(request);
	}
});

test.describe("at the minimum column width", () => {
	test.use({ viewport: { width: 900, height: 800 } });

	test("the icon buttons are 24px targets that do not overlap or change a row's height", async ({ page, request }) => {
		await resetConnectionSettings(request);
		const settings = new ServerSettingsPage(page);
		await settings.open();
		await settings.openSection("Listening port");
		await settings.openSection("Connections limits");
		const [scrollWidth, clientWidth] = await settings.scrollAreaWidths();
		expect(scrollWidth, "the columns are at their minimum width").toBeGreaterThan(clientWidth);

		await expectTarget("copy values", settings.copyValuesButton(SERVER_ONE.url));

		for (const label of [CONNECTIONS, PROTOCOL]) {
			const row = settings.row(label);
			const cell = await settings.cell(label, SERVER_ONE.url);
			await page.mouse.move(0, 0);
			const { height } = await boxOf(row);
			await cell.hover();
			const everyServer = settings.everyServerButton(cell);
			await expect(everyServer).toHaveCSS("opacity", "1");
			await expectTarget(`every server, ${label}`, everyServer);
			expect((await boxOf(row)).height, `${label}: row height on hover`).toBe(height);

			if (label === CONNECTIONS) await settings.typeValue(label, SERVER_ONE.url, "400");
			else await settings.choose(label, SERVER_ONE.url, "TCP");
			const undo = await expectTarget(`undo, ${label}`, settings.undo(label, SERVER_ONE.url));
			const every = await expectTarget(`every server beside undo, ${label}`, everyServer);
			expect(every.x + every.width, `${label}: the buttons do not overlap`).toBeLessThanOrEqual(undo.x + 0.01);
			const cellBox = await boxOf(cell);
			expect(undo.x + undo.width, `${label}: undo stays inside its cell`).toBeLessThanOrEqual(cellBox.x + cellBox.width);
			expect((await boxOf(row)).height, `${label}: row height with a Draft`).toBe(height);
		}
	});
});
