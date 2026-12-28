import { describe, expect, it, vi } from "vitest";
import { uploadTorrents } from "./uploadTorrents";

const files = [new File(["d"], "a.torrent")];

function deps(overrides: Partial<Parameters<typeof uploadTorrents>[3]> = {}) {
	return {
		createCategory: vi.fn(async () => ({})),
		upload: vi.fn(async () => {}),
		onStep: vi.fn(),
		onCategoryCreated: vi.fn(),
		...overrides,
	};
}

describe("uploadTorrents", () => {
	it("uploads without creating when the category exists", async () => {
		const d = deps();
		await uploadTorrents(files, "Movies", null, d);
		expect(d.createCategory).not.toHaveBeenCalled();
		expect(d.upload).toHaveBeenCalledWith(files, "Movies");
		expect(d.onStep).toHaveBeenCalledExactlyOnceWith("uploading");
	});

	it("creates the category on its server, then uploads into it", async () => {
		const d = deps();
		await uploadTorrents(
			files,
			"new",
			{ Path: "/dl/new", Server: "http://nas:8080" },
			d,
		);
		expect(d.createCategory).toHaveBeenCalledWith({
			Name: "new",
			Path: "/dl/new",
			Server: "http://nas:8080",
		});
		expect(d.upload).toHaveBeenCalledWith(files, "new");
		expect(d.onStep).toHaveBeenNthCalledWith(1, "creating");
		expect(d.onStep).toHaveBeenNthCalledWith(2, "uploading");
	});

	it("keeps the created category when the upload fails", async () => {
		const d = deps({
			upload: vi.fn(async () => {
				throw new Error("Upload failed");
			}),
		});
		await expect(
			uploadTorrents(files, "new", { Path: "", Server: "http://nas:8080" }, d),
		).rejects.toThrow("Upload failed");
		expect(d.onCategoryCreated).toHaveBeenCalledOnce();
	});

	it("does not upload when creating the category fails", async () => {
		const d = deps({
			createCategory: vi.fn(async () => {
				throw new Error("conflict");
			}),
		});
		await expect(
			uploadTorrents(files, "new", { Path: "", Server: "http://nas:8080" }, d),
		).rejects.toThrow("conflict");
		expect(d.onCategoryCreated).not.toHaveBeenCalled();
		expect(d.upload).not.toHaveBeenCalled();
	});
});
