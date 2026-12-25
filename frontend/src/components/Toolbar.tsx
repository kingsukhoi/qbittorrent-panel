import {
	Filter,
	Pause,
	Play,
	Plus,
	RefreshCw,
	RotateCcw,
	Search,
	Trash2,
} from "lucide-react";
import { lazy, Suspense, useEffect, useState } from "react";
import {
	usePauseTorrents,
	useResumeTorrents,
} from "../hooks/useTorrentMutations";

const UploadTorrentModal = lazy(() => import("./UploadTorrentModal"));
const DeleteConfirmModal = lazy(() => import("./DeleteConfirmModal"));
const RecheckConfirmModal = lazy(() => import("./RecheckConfirmModal"));

const SEARCH_DEBOUNCE_MS = 250;

export default function Toolbar({
	showSearch = true,
	searchQuery,
	onSearchChange,
	onResetSort,
	selectedTorrents,
	onOpenSidebar,
}: {
	showSearch?: boolean;
	searchQuery: string;
	onSearchChange: (query: string) => void;
	onResetSort?: () => void;
	selectedTorrents?: { Server: string; InfoHashV1: string; Name: string }[];
	onOpenSidebar?: () => void;
}) {
	const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
	const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
	const [isRecheckModalOpen, setIsRecheckModalOpen] = useState(false);
	// Local draft so typing stays responsive; the URL is updated after a pause.
	const [draft, setDraft] = useState(searchQuery);
	const [synced, setSynced] = useState(searchQuery);
	if (searchQuery !== synced) {
		// URL changed from outside (back/forward, link) — adopt it.
		setSynced(searchQuery);
		setDraft(searchQuery);
	}

	useEffect(() => {
		if (draft === synced) return;
		const id = setTimeout(() => {
			setSynced(draft);
			onSearchChange(draft);
		}, SEARCH_DEBOUNCE_MS);
		return () => clearTimeout(id);
	}, [draft, synced, onSearchChange]);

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
				{/* Filter button — mobile only */}
				<button
					type="button"
					className="p-2 hover:bg-[var(--qbt-bg-tertiary)] rounded transition-colors md:hidden"
					title="Filters"
					onClick={onOpenSidebar}
				>
					<Filter size={18} />
				</button>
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
				{showSearch && (
					<search className="relative flex-1 md:flex-none">
						<Search
							size={16}
							className="absolute left-2 top-1/2 -translate-y-1/2 text-[var(--qbt-text-secondary)]"
						/>
						<input
							type="search"
							aria-label="Search torrents"
							placeholder="Search torrents..."
							value={draft}
							onChange={(e) => setDraft(e.target.value)}
							autoCorrect="off"
							autoCapitalize="none"
							spellCheck={false}
							className="pl-8 pr-3 py-1.5 bg-[var(--qbt-bg-primary)] border border-[var(--qbt-border)] rounded text-base md:text-sm text-[var(--qbt-text-primary)] placeholder:text-[var(--qbt-text-secondary)] focus:border-[var(--qbt-accent)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--qbt-accent)] transition-colors w-full md:w-64"
						/>
					</search>
				)}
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
