import { X } from "lucide-react";
import { useId, useRef, useState } from "react";
import { useCreateCategory } from "../hooks/useTorrentMutations";
import Modal from "./Modal";
import ServerCombobox from "./ServerCombobox";

interface CreateCategoryModalProps {
	isOpen: boolean;
	onClose: () => void;
}

export default function CreateCategoryModal({
	isOpen,
	onClose,
}: CreateCategoryModalProps) {
	const titleId = useId();
	const [name, setName] = useState("");
	const [path, setPath] = useState("");
	const [server, setServer] = useState("");
	const [error, setError] = useState<string | null>(null);
	const [serverError, setServerError] = useState(false);
	const serverInputRef = useRef<HTMLInputElement>(null);

	const { mutateAsync: createCategory, isPending } = useCreateCategory();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		// Name uses native `required`; the server combobox is not a native
		// select, so validate it here and move focus to it.
		if (!server) {
			setServerError(true);
			serverInputRef.current?.focus();
			return;
		}
		if (!name) return;
		setError(null);
		try {
			await createCategory({ Name: name, Path: path, Server: server });
			setName("");
			setPath("");
			setServer("");
			onClose();
		} catch (err) {
			setError(
				err instanceof Error ? err.message : "Failed to create category",
			);
		}
	};

	return (
		<Modal
			isOpen={isOpen}
			onClose={onClose}
			labelledBy={titleId}
			className="max-w-sm"
		>
			<div className="flex items-center justify-between p-4 border-b border-[var(--qbt-border)]">
				<h1
					id={titleId}
					className="text-lg font-semibold text-[var(--qbt-text-primary)]"
				>
					Create Category
				</h1>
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
				<div>
					<label
						htmlFor="category-name"
						className="block text-sm font-medium text-[var(--qbt-text-primary)] mb-1"
					>
						Name <span className="text-red-400">*</span>
					</label>
					<input
						id="category-name"
						type="text"
						value={name}
						onChange={(e) => setName(e.target.value)}
						required
						data-autofocus
						className="w-full px-3 py-2 bg-[var(--qbt-bg-primary)] border border-[var(--qbt-border)] rounded text-[var(--qbt-text-primary)] placeholder:text-[var(--qbt-text-secondary)] focus:border-[var(--qbt-accent)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--qbt-accent)] transition-colors"
						placeholder="Category name"
					/>
				</div>

				<div>
					<label
						htmlFor="category-path"
						className="block text-sm font-medium text-[var(--qbt-text-primary)] mb-1"
					>
						Path
					</label>
					<input
						id="category-path"
						type="text"
						value={path}
						onChange={(e) => setPath(e.target.value)}
						autoCorrect="off"
						autoCapitalize="none"
						spellCheck={false}
						className="w-full px-3 py-2 bg-[var(--qbt-bg-primary)] border border-[var(--qbt-border)] rounded text-[var(--qbt-text-primary)] placeholder:text-[var(--qbt-text-secondary)] focus:border-[var(--qbt-accent)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--qbt-accent)] transition-colors"
						placeholder="/optional/save/path"
					/>
				</div>

				<ServerCombobox
					value={server}
					onChange={(val) => {
						setServer(val);
						if (val) setServerError(false);
					}}
					invalid={serverError}
					inputRef={serverInputRef}
				/>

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
						className="px-4 py-2 bg-[var(--qbt-accent)] hover:bg-[var(--qbt-accent)]/80 text-[var(--qbt-on-accent)] rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
					>
						{isPending ? "Creating..." : "Create"}
					</button>
				</div>
			</form>
		</Modal>
	);
}
