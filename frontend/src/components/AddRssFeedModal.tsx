import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { X } from "lucide-react";
import { useState } from "react";
import { useAddRssFeed } from "../hooks/useRss";

interface AddRssFeedModalProps {
	isOpen: boolean;
	onClose: () => void;
	server: string;
}

const inputClass =
	"w-full px-3 py-2 bg-[var(--qbt-bg-primary)] border border-[var(--qbt-border)] rounded text-[var(--qbt-text-primary)] placeholder:text-[var(--qbt-text-secondary)] focus:border-[var(--qbt-accent)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--qbt-accent)] transition-colors";

export default function AddRssFeedModal({
	isOpen,
	onClose,
	server,
}: AddRssFeedModalProps) {
	const [url, setUrl] = useState("");
	const [name, setName] = useState("");
	const [error, setError] = useState<string | null>(null);
	const { mutateAsync: addFeed, isPending } = useAddRssFeed();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!url) return;
		setError(null);
		try {
			await addFeed({ server, url, path: name || undefined });
			setUrl("");
			setName("");
			onClose();
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to add feed");
		}
	};

	return (
		<Dialog open={isOpen} onClose={onClose} className="relative z-50">
			<div className="fixed inset-0 bg-black/50" aria-hidden="true" />
			<div className="fixed inset-0 flex items-center justify-center p-4">
				<DialogPanel className="bg-[var(--qbt-bg-secondary)] border border-[var(--qbt-border)] rounded-lg w-full max-w-md shadow-xl">
					<div className="flex items-center justify-between p-4 border-b border-[var(--qbt-border)]">
						<DialogTitle className="text-lg font-semibold text-[var(--qbt-text-primary)]">
							Add RSS Feed
						</DialogTitle>
						<button
							type="button"
							onClick={onClose}
							aria-label="Close"
							className="p-1 hover:bg-[var(--qbt-bg-tertiary)] rounded transition-colors"
						>
							<X size={20} />
						</button>
					</div>

					<form onSubmit={handleSubmit} className="p-4 space-y-4">
						<div className="text-sm text-[var(--qbt-text-secondary)]">
							Server:{" "}
							<span className="text-[var(--qbt-text-primary)]">{server}</span>
						</div>
						<div>
							<label
								htmlFor="rss-feed-url"
								className="block text-sm font-medium text-[var(--qbt-text-primary)] mb-1"
							>
								Feed URL <span className="text-red-400">*</span>
							</label>
							<input
								id="rss-feed-url"
								type="url"
								value={url}
								onChange={(e) => setUrl(e.target.value)}
								required
								autoCorrect="off"
								autoCapitalize="none"
								spellCheck={false}
								className={inputClass}
								placeholder="https://example.com/rss"
							/>
						</div>
						<div>
							<label
								htmlFor="rss-feed-name"
								className="block text-sm font-medium text-[var(--qbt-text-primary)] mb-1"
							>
								Name
							</label>
							<input
								id="rss-feed-name"
								type="text"
								value={name}
								onChange={(e) => setName(e.target.value)}
								className={inputClass}
								placeholder="Optional, defaults to URL"
							/>
						</div>

						{error && (
							<div
								role="alert"
								className="p-3 bg-red-500/10 border border-red-500/30 rounded text-red-400 text-sm"
							>
								{error}
							</div>
						)}

						<div className="flex justify-end gap-2 pt-2">
							<button
								type="button"
								onClick={onClose}
								className="px-4 py-2 bg-[var(--qbt-bg-tertiary)] hover:bg-[var(--qbt-bg-primary)] text-[var(--qbt-text-primary)] rounded transition-colors"
							>
								Cancel
							</button>
							<button
								type="submit"
								disabled={isPending}
								className="px-4 py-2 bg-[var(--qbt-accent)] hover:bg-[var(--qbt-accent)]/80 text-white rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
							>
								{isPending ? "Adding..." : "Add"}
							</button>
						</div>
					</form>
				</DialogPanel>
			</div>
		</Dialog>
	);
}
