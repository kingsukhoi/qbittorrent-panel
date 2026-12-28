import { getApiUrl } from "./api";

export interface NewCategory {
	Path: string;
	Server: string;
}

export type UploadStep = "creating" | "uploading";

interface UploadDeps {
	createCategory: (args: {
		Name: string;
		Path: string;
		Server: string;
	}) => Promise<unknown>;
	upload: (files: File[], category: string) => Promise<void>;
	onStep: (step: UploadStep) => void;
	/**
	 * Called once the new category exists, before the upload starts. If the
	 * upload then fails, the caller treats the category as an existing one, so
	 * a retry does not create it again.
	 */
	onCategoryCreated: () => void;
}

/**
 * Uploads torrent files into `category`. With `newCategory`, creates the
 * category on its server first; the upload then goes to that server, because
 * the backend routes an upload by its category. Throws the first step's error.
 */
export async function uploadTorrents(
	files: File[],
	category: string,
	newCategory: NewCategory | null,
	deps: UploadDeps,
): Promise<void> {
	if (newCategory) {
		deps.onStep("creating");
		await deps.createCategory({ Name: category, ...newCategory });
		deps.onCategoryCreated();
	}
	deps.onStep("uploading");
	await deps.upload(files, category);
}

/** POSTs the files to the backend's upload endpoint. */
export async function postTorrents(
	files: File[],
	category: string,
): Promise<void> {
	const formData = new FormData();
	for (const file of files) {
		formData.append("torrents", file);
	}
	formData.append("category", category);

	const response = await fetch(getApiUrl("/uploadTorrent"), {
		method: "POST",
		body: formData,
	});

	if (!response.ok) {
		const errorText = await response.text();
		throw new Error(errorText || "Upload failed");
	}
}
