import { useId, useState } from "react";
import { useRecheckTorrents } from "../hooks/useTorrentMutations";
import Modal from "./Modal";

interface RecheckConfirmModalProps {
	isOpen: boolean;
	onClose: () => void;
	torrents: { Server: string; InfoHashV1: string; Name: string }[];
}

export default function RecheckConfirmModal({
	isOpen,
	onClose,
	torrents,
}: RecheckConfirmModalProps) {
	const titleId = useId();
	const [error, setError] = useState<string | null>(null);
	const { mutateAsync: recheckTorrents, isPending } = useRecheckTorrents();

	const handleClose = () => {
		setError(null);
		onClose();
	};

	const handleConfirm = async () => {
		setError(null);
		try {
			await recheckTorrents({
				Torrents: torrents.map((t) => ({
					Server: t.Server,
					Hash: t.InfoHashV1,
				})),
			});
		} catch (err) {
			setError(
				err instanceof Error ? err.message : "Failed to recheck torrents",
			);
			return;
		}
		handleClose();
	};

	return (
		<Modal
			isOpen={isOpen}
			onClose={handleClose}
			labelledBy={titleId}
			closedBy="any"
			className="max-w-sm p-6 space-y-4"
		>
			<h1
				id={titleId}
				className="text-lg font-semibold text-[var(--qbt-text-primary)]"
			>
				Recheck {torrents.length} torrent{torrents.length > 1 ? "s" : ""}?
			</h1>
			<div className="max-h-40 overflow-y-auto rounded border border-[var(--qbt-border)] bg-[var(--qbt-bg-primary)]">
				{torrents.map((t) => (
					<div
						key={t.InfoHashV1}
						className="px-3 py-1.5 text-sm text-[var(--qbt-text-primary)] border-b border-[var(--qbt-border)] last:border-0 truncate"
						title={t.Name}
					>
						{t.Name}
					</div>
				))}
			</div>
			<p className="text-sm text-[var(--qbt-text-secondary)]">
				The server re-verifies the downloaded data. Large torrents can take a
				while.
			</p>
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
					onClick={handleClose}
					data-autofocus
					className="px-4 py-2 bg-[var(--qbt-bg-tertiary)] hover:bg-[var(--qbt-bg-primary)] text-[var(--qbt-text-primary)] rounded transition-colors"
				>
					Cancel
				</button>
				<button
					type="button"
					onClick={handleConfirm}
					disabled={isPending}
					className="px-4 py-2 bg-[var(--qbt-accent)] hover:bg-[var(--qbt-accent)]/80 text-[var(--qbt-on-accent)] rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
				>
					{isPending ? "Rechecking..." : "Recheck"}
				</button>
			</div>
		</Modal>
	);
}
