import { useMemo, useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Folder, List, Radio, Rss, Server, Signal, X } from "lucide-react";
import { useTorrents } from "../hooks/useTorrents";
import { useCategories } from "../hooks/useCategories";
import CreateCategoryModal from "./CreateCategoryModal";
import FilterCombobox, { type FilterOption } from "./FilterCombobox";

function trackerLabel(url: string) {
	try {
		const { protocol, host } = new URL(url);
		return `${protocol}//${host}`;
	} catch {
		return url;
	}
}

function FilterItem({
	label,
	icon,
	selected,
	onClick,
}: {
	label: string;
	icon: React.ReactNode;
	selected: boolean;
	onClick: () => void;
}) {
	return (
		<button
			type="button"
			onClick={onClick}
			className={`w-full flex items-center gap-2 px-2 py-1.5 rounded text-sm transition-colors ${
				selected
					? "bg-[var(--qbt-selected)] text-white"
					: "hover:bg-[var(--qbt-bg-tertiary)] text-[var(--qbt-text-primary)]"
			}`}
		>
			{icon}
			<span className="truncate">{label}</span>
		</button>
	);
}

export default function Sidebar({
	selectedCategory,
	onCategorySelect,
	selectedServer,
	onServerSelect,
	selectedTracker,
	onTrackerSelect,
	selectedTrackerStatus,
	onTrackerStatusSelect,
	width,
	searchQuery,
	isDrawerOpen,
	onCloseDrawer,
	view,
	onViewChange,
}: {
	selectedCategory: string | null;
	onCategorySelect: (category: string | null) => void;
	selectedServer: string | null;
	onServerSelect: (server: string | null) => void;
	selectedTracker: string | null;
	onTrackerSelect: (tracker: string | null) => void;
	selectedTrackerStatus: string | null;
	onTrackerStatusSelect: (status: string | null) => void;
	width: number;
	searchQuery: string;
	isDrawerOpen?: boolean;
	onCloseDrawer?: () => void;
	view: "torrents" | "rss";
	onViewChange: (view: "torrents" | "rss") => void;
}) {
	const [isCreateCategoryOpen, setIsCreateCategoryOpen] = useState(false);

	const { data: categoriesData } = useCategories();
	const { data: torrentsData } = useTorrents();

	const allTorrents = torrentsData?.Torrents ?? [];

	const filteredTorrents = useMemo(() => {
		if (!searchQuery.trim()) return allTorrents;
		const query = searchQuery.toLowerCase();
		return allTorrents.filter(
			(t) =>
				t.Name.toLowerCase().includes(query) ||
				t.Category.toLowerCase().includes(query) ||
				t.InfoHashV1.toLowerCase().includes(query) ||
				t.Server.toLowerCase().includes(query) ||
				t.SavePath.toLowerCase().includes(query),
		);
	}, [allTorrents, searchQuery]);

	const visibleCategories = useMemo(() => {
		const all = categoriesData?.Categories ?? [];
		if (!searchQuery.trim()) return all;
		const inResults = new Set(filteredTorrents.map((t) => t.Category));
		return all.filter((c) => inResults.has(c.Name));
	}, [categoriesData?.Categories, filteredTorrents, searchQuery]);

	const categoryCounts = useMemo(() => {
		const counts = new Map<string, number>();
		for (const t of filteredTorrents) {
			counts.set(t.Category, (counts.get(t.Category) ?? 0) + 1);
		}
		return counts;
	}, [filteredTorrents]);

	const serverCounts = useMemo(() => {
		const counts = new Map<string, number>();
		for (const t of filteredTorrents) {
			if (t.Server) counts.set(t.Server, (counts.get(t.Server) ?? 0) + 1);
		}
		return counts;
	}, [filteredTorrents]);

	const visibleServers = useMemo(() => {
		return Array.from(serverCounts.keys()).sort();
	}, [serverCounts]);

	const trackerCounts = useMemo(() => {
		const counts = new Map<string, number>();
		for (const t of filteredTorrents) {
			if (t.TrackerUrl)
				counts.set(t.TrackerUrl, (counts.get(t.TrackerUrl) ?? 0) + 1);
		}
		return counts;
	}, [filteredTorrents]);

	const visibleTrackers = useMemo(() => {
		return Array.from(trackerCounts.keys()).sort();
	}, [trackerCounts]);

	const trackerStatusCounts = useMemo(() => {
		const counts = new Map<string, number>();
		for (const t of filteredTorrents) {
			if (!t.Trackers?.length) continue;
			const primary =
				t.Trackers.find((tr) => tr.Url === t.TrackerUrl) ?? t.Trackers[0];
			if (primary?.Status)
				counts.set(primary.Status, (counts.get(primary.Status) ?? 0) + 1);
		}
		return counts;
	}, [filteredTorrents]);

	const visibleTrackerStatuses = useMemo(() => {
		return Array.from(trackerStatusCounts.keys()).sort();
	}, [trackerStatusCounts]);

	const categoryOptions = useMemo<FilterOption[]>(
		() =>
			visibleCategories.map((c) => ({
				value: c.Name,
				label: c.Name,
				count: categoryCounts.get(c.Name) ?? 0,
			})),
		[visibleCategories, categoryCounts],
	);

	const serverOptions = useMemo<FilterOption[]>(
		() =>
			visibleServers.map((s) => ({
				value: s,
				label: s,
				count: serverCounts.get(s) ?? 0,
			})),
		[visibleServers, serverCounts],
	);

	const trackerOptions = useMemo<FilterOption[]>(
		() =>
			visibleTrackers.map((t) => ({
				value: t,
				label: trackerLabel(t),
				count: trackerCounts.get(t) ?? 0,
			})),
		[visibleTrackers, trackerCounts],
	);

	const trackerStatusOptions = useMemo<FilterOption[]>(
		() =>
			visibleTrackerStatuses.map((s) => ({
				value: s,
				label: s,
				count: trackerStatusCounts.get(s) ?? 0,
			})),
		[visibleTrackerStatuses, trackerStatusCounts],
	);

	const hasActiveFilters =
		selectedCategory !== null ||
		selectedServer !== null ||
		selectedTracker !== null ||
		selectedTrackerStatus !== null;

	const clearFilters = () => {
		onCategorySelect(null);
		onServerSelect(null);
		onTrackerSelect(null);
		onTrackerStatusSelect(null);
	};

	const filterContent = (closeOnSelect?: () => void) => (
		<div className="p-2 overflow-y-auto flex-1">
			<div className="mb-2 pb-2 border-b border-[var(--qbt-border)] space-y-0.5">
				<FilterItem
					label="Torrents"
					icon={<List size={16} className="flex-shrink-0" />}
					selected={view === "torrents"}
					onClick={() => {
						onViewChange("torrents");
						closeOnSelect?.();
					}}
				/>
				<FilterItem
					label="RSS"
					icon={<Rss size={16} className="flex-shrink-0" />}
					selected={view === "rss"}
					onClick={() => {
						onViewChange("rss");
						closeOnSelect?.();
					}}
				/>
			</div>
			{view === "torrents" && torrentFilters(closeOnSelect)}
		</div>
	);

	const torrentFilters = (closeOnSelect?: () => void) => (
		<>
			{hasActiveFilters && (
				<button
					type="button"
					onClick={() => {
						clearFilters();
						closeOnSelect?.();
					}}
					className="w-full flex items-center gap-2 px-2 py-1.5 rounded text-sm text-[var(--qbt-text-secondary)] bg-[var(--qbt-bg-secondary)]/90 backdrop-blur-sm border border-[var(--qbt-border)] hover:bg-[var(--qbt-bg-tertiary)] hover:text-[var(--qbt-text-primary)] transition-colors shadow-sm mb-1"
				>
					<span>✕</span>
					<span>Clear filters</span>
				</button>
			)}
			<search aria-label="Torrent filters">
				<FilterCombobox
					label="Categories"
					icon={<Folder size={16} />}
					value={selectedCategory}
					options={categoryOptions}
					allCount={filteredTorrents.length}
					onChange={(v) => {
						onCategorySelect(v);
						closeOnSelect?.();
					}}
					onAdd={() => setIsCreateCategoryOpen(true)}
				/>
				<FilterCombobox
					label="Servers"
					icon={<Server size={16} />}
					value={selectedServer}
					options={serverOptions}
					allCount={filteredTorrents.length}
					onChange={(v) => {
						onServerSelect(v);
						closeOnSelect?.();
					}}
				/>
				<FilterCombobox
					label="Trackers"
					icon={<Radio size={16} />}
					value={selectedTracker}
					options={trackerOptions}
					allCount={filteredTorrents.length}
					onChange={(v) => {
						onTrackerSelect(v);
						closeOnSelect?.();
					}}
				/>
				<FilterCombobox
					label="Tracker status"
					icon={<Signal size={16} />}
					value={selectedTrackerStatus}
					options={trackerStatusOptions}
					allCount={filteredTorrents.length}
					onChange={(v) => {
						onTrackerStatusSelect(v);
						closeOnSelect?.();
					}}
				/>
			</search>
		</>
	);

	return (
		<>
			<CreateCategoryModal
				isOpen={isCreateCategoryOpen}
				onClose={() => setIsCreateCategoryOpen(false)}
			/>
			{/* Desktop: inline sidebar */}
			<div
				className="relative hidden md:flex flex-col bg-[var(--qbt-bg-secondary)] border-r border-[var(--qbt-border)]"
				style={{ width: `${width}px` }}
			>
				{filterContent()}
			</div>

			{/* Mobile: slide-in drawer */}
			{isDrawerOpen && (
				<div className="md:hidden">
					<Dialog
						open={isDrawerOpen}
						onClose={() => onCloseDrawer?.()}
						className="relative z-50"
					>
						<div className="fixed inset-0 bg-black/60" aria-hidden="true" />
						<div className="fixed inset-0 flex">
							<DialogPanel className="relative w-72 max-w-[85vw] h-full bg-[var(--qbt-bg-secondary)] shadow-2xl flex flex-col">
								<div className="flex items-center justify-between px-3 py-2 border-b border-[var(--qbt-border)] flex-shrink-0">
									<span className="text-sm font-semibold text-[var(--qbt-text-secondary)]">
										Filters
									</span>
									<button
										type="button"
										onClick={onCloseDrawer}
										className="p-1.5 hover:bg-[var(--qbt-bg-tertiary)] rounded transition-colors"
										aria-label="Close filters"
									>
										<X size={18} />
									</button>
								</div>
								{filterContent(onCloseDrawer)}
							</DialogPanel>
						</div>
					</Dialog>
				</div>
			)}
		</>
	);
}
