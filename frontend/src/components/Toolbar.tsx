import {
	Menu,
	Pause,
	Play,
	Plus,
	RefreshCw,
	RotateCcw,
	Trash2,
} from "lucide-react";
import { lazy, Suspense, useId, useState } from "react";
import {
	usePauseTorrents,
	useResumeTorrents,
} from "../hooks/useTorrentMutations";

const UploadTorrentModal = lazy(() => import("./UploadTorrentModal"));
const DeleteConfirmModal = lazy(() => import("./DeleteConfirmModal"));
const RecheckConfirmModal = lazy(() => import("./RecheckConfirmModal"));

export default function Toolbar({
	hasActiveFilters = false,
	onResetSort,
	selectedTorrents,
	onOpenSidebar,
}: {
	hasActiveFilters?: boolean;
	onResetSort?: () => void;
	selectedTorrents?: { Server: string; InfoHashV1: string; Name: string }[];
	onOpenSidebar?: () => void;
}) {
	const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
	const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
	const [isRecheckModalOpen, setIsRecheckModalOpen] = useState(false);
	const filtersActiveId = useId();

	const { mutate: pauseTorrents } = usePauseTorrents();
	const { mutate: resumeTorrents } = useResumeTorrents();

	const targets = selectedTorrents?.length
		? selectedTorrents.map((t) => ({ Server: t.Server, Hash: t.InfoHashV1 }))
		: null;

	const handlePause = () => {
		if (!targets) return;
		pauseTorrents({ Torrents: targets });
	};

	const handleResume = () => {
		if (!targets) return;
		resumeTorrents({ Torrents: targets });
	};

	return (
		<>
			<div className="h-12 bg-[var(--qbt-bg-secondary)] border-b border-[var(--qbt-border)] flex items-center px-2 gap-1">
				{/* Menu button (opens the views and filters drawer) — mobile only */}
				<button
					type="button"
					className="relative p-2 hover:bg-[var(--qbt-bg-tertiary)] rounded transition-colors md:hidden"
					title="Menu"
					aria-describedby={hasActiveFilters ? filtersActiveId : undefined}
					onClick={onOpenSidebar}
				>
					<Menu size={18} />
					{hasActiveFilters && (
						<span
							aria-hidden="true"
							className="absolute top-1.5 right-1.5 size-2 rounded-full bg-[var(--qbt-accent)]"
						/>
					)}
				</button>
				{hasActiveFilters && (
					<span id={filtersActiveId} className="sr-only">
						Search or filters active
					</span>
				)}
				<button
					type="button"
					className="p-2 hover:bg-[var(--qbt-bg-tertiary)] rounded transition-colors"
					title="Add torrent"
					onClick={() => setIsUploadModalOpen(true)}
				>
					<Plus size={18} />
				</button>
				<button
					type="button"
					className="hidden md:inline-flex p-2 hover:bg-[var(--qbt-bg-tertiary)] rounded transition-colors disabled:opacity-50"
					title="Resume"
					disabled={!targets}
					onClick={handleResume}
				>
					<Play size={18} />
				</button>
				<button
					type="button"
					className="hidden md:inline-flex p-2 hover:bg-[var(--qbt-bg-tertiary)] rounded transition-colors disabled:opacity-50"
					title="Pause"
					disabled={!targets}
					onClick={handlePause}
				>
					<Pause size={18} />
				</button>
				<button
					type="button"
					className="hidden md:inline-flex p-2 hover:bg-[var(--qbt-bg-tertiary)] rounded transition-colors disabled:opacity-50"
					title="Recheck"
					disabled={!targets}
					onClick={() => setIsRecheckModalOpen(true)}
				>
					<RefreshCw size={18} />
				</button>
				<button
					type="button"
					disabled={!selectedTorrents?.length}
					className="hidden md:inline-flex p-2 hover:bg-[var(--qbt-bg-tertiary)] rounded transition-colors text-red-400 disabled:opacity-50"
					onClick={() => setIsDeleteModalOpen(true)}
					title={
						selectedTorrents?.length
							? `Delete ${selectedTorrents.length} torrent${selectedTorrents.length > 1 ? "s" : ""}`
							: "Delete"
					}
				>
					<Trash2 size={18} />
				</button>
				<div className="flex-1" />
				<button
					type="button"
					className="hidden md:inline-flex p-2 hover:bg-[var(--qbt-bg-tertiary)] rounded transition-colors"
					title="Reset sort"
					onClick={onResetSort}
				>
					<RotateCcw size={18} />
				</button>
			</div>
			{/* Mobile bottom action bar — shown when torrents selected */}
			{!!selectedTorrents?.length && (
				<div className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around px-4 py-3 bg-[var(--qbt-bg-secondary)] border-t border-[var(--qbt-border)] md:hidden">
					<button
						type="button"
						onClick={handleResume}
						className="flex flex-col items-center gap-1 text-xs text-[var(--qbt-text-primary)]"
					>
						<Play size={20} />
						Resume
					</button>
					<button
						type="button"
						onClick={handlePause}
						className="flex flex-col items-center gap-1 text-xs text-[var(--qbt-text-primary)]"
					>
						<Pause size={20} />
						Pause
					</button>
					<button
						type="button"
						onClick={() => setIsRecheckModalOpen(true)}
						className="flex flex-col items-center gap-1 text-xs text-[var(--qbt-text-primary)]"
					>
						<RefreshCw size={20} />
						Recheck
					</button>
					<button
						type="button"
						onClick={() => setIsDeleteModalOpen(true)}
						className="flex flex-col items-center gap-1 text-xs text-red-400"
					>
						<Trash2 size={20} />
						Delete ({selectedTorrents.length})
					</button>
				</div>
			)}
			<Suspense fallback={null}>
				<UploadTorrentModal
					isOpen={isUploadModalOpen}
					onClose={() => setIsUploadModalOpen(false)}
				/>
			</Suspense>
			<Suspense fallback={null}>
				<DeleteConfirmModal
					isOpen={isDeleteModalOpen}
					onClose={() => setIsDeleteModalOpen(false)}
					torrents={selectedTorrents ?? []}
					onDeleted={() => {}}
				/>
			</Suspense>
			<Suspense fallback={null}>
				<RecheckConfirmModal
					isOpen={isRecheckModalOpen}
					onClose={() => setIsRecheckModalOpen(false)}
					torrents={selectedTorrents ?? []}
				/>
			</Suspense>
		</>
	);
}
