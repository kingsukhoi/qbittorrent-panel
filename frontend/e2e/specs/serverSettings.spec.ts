import { expect } from "@playwright/test";
import { ServerSettingsPage } from "../support/panel";
import {
	getServerSettings,
	resetConnectionSettings,
	SERVER_ONE,
	SERVER_TWO,
	setServerSettings,
	UNAVAILABLE_SERVER_URL,
} from "../support/servers";
import { test } from "../support/test";

test("a Connection setting changed on one Server is highlighted, and the Unavailable server keeps its column", async ({
	page,
	request,
}) => {
	await setServerSettings(request, SERVER_TWO, { max_uploads: 20 });
	await setServerSettings(request, SERVER_ONE, { max_uploads: 7 });
	try {
		const settings = new ServerSettingsPage(page);
		await settings.open();

		await expect(settings.summary("Connections limits")).toContainText("1 differ");

		const row = settings.row("Global maximum number of upload slots");
		await expect(row).toContainText("7");
		await expect(row).toContainText("20");
		// With two Servers and two values there is no majority: both cells are marked.
		await expect(row.getByText("differs from majority")).toHaveCount(2);
		await expect(settings.row("Global maximum number of connections").getByText("differs from majority")).toHaveCount(0);

		await expect(settings.serverHeader(UNAVAILABLE_SERVER_URL)).toContainText("unavailable");
		await expect(settings.serverHeader(SERVER_ONE.url)).not.toContainText("unavailable");
	} finally {
		await setServerSettings(request, SERVER_ONE, { max_uploads: 20 });
	}
});

const UPLOAD_SLOTS = "Global maximum number of upload slots";
const UPNP = "Use UPnP / NAT-PMP port forwarding from my router";
const PROXY_PORT = "Port";

test("a Draft applied to one Server changes only that Server", async ({ page, request }) => {
	await resetConnectionSettings(request);
	const settings = new ServerSettingsPage(page);
	await settings.open();
	await settings.openSection("Connections limits");

	await settings.typeValue(UPLOAD_SLOTS, SERVER_ONE.url, "7");
	await expect(settings.undo(UPLOAD_SLOTS, SERVER_ONE.url)).toBeVisible();
	await expect(settings.draftSummary).toHaveText("1 change on 1 server");

	await settings.reviewAndApply.click();
	const plan = settings.planFor(SERVER_ONE.url);
	await expect(plan).toContainText(`${UPLOAD_SLOTS}20 → 7`);
	await expect(settings.planFor(SERVER_TWO.url)).toHaveCount(0);
	await settings.confirmation.getByRole("button", { name: "Apply", exact: true }).click();

	await expect(plan).toContainText("Applied");
	await settings.confirmation.getByRole("button", { name: "Close", exact: true }).click();
	expect((await getServerSettings(request, SERVER_ONE)).max_uploads).toBe(7);
	expect((await getServerSettings(request, SERVER_TWO)).max_uploads).toBe(20);
	await expect(await settings.cell(UPLOAD_SLOTS, SERVER_ONE.url)).toContainText("7");
	await expect(settings.undo(UPLOAD_SLOTS, SERVER_ONE.url)).toHaveCount(0);
	await expect(settings.draftSummary).toHaveCount(0);
});

test("Drafts on both Servers are applied to both", async ({ page, request }) => {
	await resetConnectionSettings(request);
	const settings = new ServerSettingsPage(page);
	await settings.open();
	await settings.openSection("Listening port");

	await settings.control(UPNP, SERVER_ONE.url).uncheck();
	await settings.control(UPNP, SERVER_TWO.url).uncheck();
	await expect(settings.draftSummary).toHaveText("2 changes on 2 servers");

	await settings.reviewAndApply.click();
	await expect(settings.planFor(SERVER_ONE.url)).toContainText(`${UPNP}On → Off`);
	await expect(settings.planFor(SERVER_TWO.url)).toContainText(`${UPNP}On → Off`);
	await settings.confirmation.getByRole("button", { name: "Apply", exact: true }).click();

	await expect(settings.planFor(SERVER_ONE.url)).toContainText("Applied");
	await expect(settings.planFor(SERVER_TWO.url)).toContainText("Applied");
	expect((await getServerSettings(request, SERVER_ONE)).upnp).toBe(false);
	expect((await getServerSettings(request, SERVER_TWO)).upnp).toBe(false);
	await resetConnectionSettings(request);
});

test("a value qBittorrent does not keep as sent shows as an Unapplied change", async ({ page, request }) => {
	await resetConnectionSettings(request);
	const settings = new ServerSettingsPage(page);
	await settings.open();
	await settings.openSection("Proxy server");

	// The proxy port is 16-bit in qBittorrent: a larger number does not stay as sent.
	await settings.typeValue(PROXY_PORT, SERVER_ONE.url, "70000", "Proxy server");
	await settings.reviewAndApply.click();
	await settings.confirmation.getByRole("button", { name: "Apply", exact: true }).click();

	const plan = settings.planFor(SERVER_ONE.url);
	await expect(plan).toContainText("Applied");
	const reported = (await getServerSettings(request, SERVER_ONE)).proxy_port;
	expect(reported).not.toBe(70000);
	await expect(plan).toContainText(`Unapplied change: ${PROXY_PORT} sent 70000, server reports ${reported}`);
	await resetConnectionSettings(request);
});

test("applying with the Unavailable server targeted fails there and succeeds on the others", async ({ page, request }) => {
	await resetConnectionSettings(request);
	const settings = new ServerSettingsPage(page);
	await settings.open();
	await settings.openSection("Listening port");

	await settings.control(UPNP, SERVER_ONE.url).uncheck();
	await settings.choose(UPNP, UNAVAILABLE_SERVER_URL, "Off");
	await settings.reviewAndApply.click();
	await settings.confirmation.getByRole("button", { name: "Apply", exact: true }).click();

	await expect(settings.planFor(SERVER_ONE.url)).toContainText("Applied");
	const failed = settings.planFor(UNAVAILABLE_SERVER_URL);
	await expect(failed).toContainText("Failed");
	await expect(failed.getByRole("button", { name: "Retry", exact: true })).toBeVisible();
	await settings.confirmation.getByRole("button", { name: "Close", exact: true }).click();

	// The failed Server keeps its Draft for a retry; the applied one's is cleared.
	await expect(settings.undo(UPNP, UNAVAILABLE_SERVER_URL)).toBeVisible();
	await expect(settings.undo(UPNP, SERVER_ONE.url)).toHaveCount(0);
	await expect(settings.draftSummary).toHaveText("1 change on 1 server");
	await resetConnectionSettings(request);
});

test("copying one Server's values to another makes the Connection tab match, except Server-specific rows", async ({
	page,
	request,
}) => {
	await resetConnectionSettings(request);
	await setServerSettings(request, SERVER_ONE, {
		bittorrent_protocol: 1,
		upnp: false,
		max_connec: 300,
		max_uploads: 7,
		proxy_rss: false,
	});
	// Server-specific: it must stay as it is on SERVER_TWO.
	await setServerSettings(request, SERVER_TWO, { i2p_port: 7657 });
	try {
		const settings = new ServerSettingsPage(page);
		await settings.open();

		await settings.copyValuesButton(SERVER_ONE.url).click();
		await settings.copyPicker.getByRole("checkbox", { name: SERVER_TWO.url, exact: true }).check();
		await settings.copyPicker.getByRole("button", { name: "Copy", exact: true }).click();
		await expect(settings.copyPicker).toBeHidden();
		await expect(settings.draftSummary).toHaveText("5 changes on 1 server");

		await settings.reviewAndApply.click();
		await expect(settings.planFor(SERVER_ONE.url)).toHaveCount(0);
		await settings.confirmation.getByRole("button", { name: "Apply", exact: true }).click();
		await expect(settings.planFor(SERVER_TWO.url)).toContainText("Applied");
		await settings.confirmation.getByRole("button", { name: "Close", exact: true }).click();

		for (const name of ["Connections limits", "Proxy server", "IP filtering"]) {
			await expect(settings.summary(name)).toContainText("all match");
		}
		// What still differs is Server-specific: the listen port (each container
		// has its own) and the I2P port set above.
		await expect(settings.summary("Listening port")).toContainText("1 differ");
		await expect(settings.summary("I2P")).toContainText("1 differ");
		await settings.differencesOnly.check();
		await expect(settings.page.getByRole("rowheader")).toHaveCount(2);
		await expect(settings.serverSpecificMarker("Port used for incoming connections")).toBeVisible();
		await expect(settings.section("I2P").getByText("server-specific", { exact: true })).toBeVisible();
		expect((await getServerSettings(request, SERVER_TWO)).i2p_port).toBe(7657);
	} finally {
		await resetConnectionSettings(request);
	}
});

test("an Advanced setting edited in KiB is stored by the Server in bytes", async ({ page, request }) => {
	const DISK_QUEUE = "Disk queue size";
	const original = (await getServerSettings(request, SERVER_ONE)).disk_queue_size as number;
	await setServerSettings(request, SERVER_ONE, { disk_queue_size: 1048576 });
	try {
		const settings = new ServerSettingsPage(page);
		await settings.open();
		await settings.openSection("libtorrent");
		await expect(await settings.cell(DISK_QUEUE, SERVER_ONE.url)).toContainText("1024 KiB");

		await settings.typeValue(DISK_QUEUE, SERVER_ONE.url, "4096");
		await settings.reviewAndApply.click();
		const plan = settings.planFor(SERVER_ONE.url);
		await expect(plan).toContainText(`${DISK_QUEUE}1024 KiB → 4096 KiB`);
		await settings.confirmation.getByRole("button", { name: "Apply", exact: true }).click();

		await expect(plan).toContainText("Applied");
		await expect(plan).not.toContainText("Unapplied change");
		await settings.confirmation.getByRole("button", { name: "Close", exact: true }).click();
		expect((await getServerSettings(request, SERVER_ONE)).disk_queue_size).toBe(4194304);
		await expect(await settings.cell(DISK_QUEUE, SERVER_ONE.url)).toContainText("4096 KiB");
	} finally {
		await setServerSettings(request, SERVER_ONE, { disk_queue_size: original });
	}
});
