import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
	AlertTriangle,
	Folder,
	List,
	Radio,
	Rss,
	Server,
	Settings,
	Signal,
	X,
} from "lucide-react";
import { useTorrents } from "../hooks/useTorrents";
import { useCategories } from "../hooks/useCategories";
import CreateCategoryModal from "./CreateCategoryModal";
import Drawer from "./Drawer";
import FilterCombobox, { type FilterOption } from "./FilterCombobox";
import TorrentSearchField from "./TorrentSearchField";
import type { TorrentsSearch } from "../routes";

export interface TorrentFilters {
	category: string | null;
	server: string | null;
	tracker: string | null;
	trackerStatus: string | null;
}

function trackerLabel(url: string) {
	try {
		const { protocol, host } = new URL(url);
		return `${protocol}//${host}`;
	} catch {
		return url;
	}
}

const navItemClass =
	"w-full flex items-center gap-2 px-2 py-1.5 rounded text-sm transition-colors border-l-2 border-transparent hover:bg-[var(--qbt-bg-tertiary)] text-[var(--qbt-text-primary)] aria-[current=page]:bg-[var(--qbt-selected)] aria-[current=page]:text-white aria-[current=page]:border-white aria-[current=page]:font-semibold";

export default function Sidebar({
	filters,
	onFiltersChange,
	torrentsSearch,
	width,
	searchQuery,
	onSearchChange,
	isDrawerOpen,
	onCloseDrawer,
	view,
}: {
	filters: TorrentFilters;
	onFiltersChange: (patch: Partial<TorrentsSearch>) => void;
	torrentsSearch: TorrentsSearch;
	width: number;
	searchQuery: string;
	onSearchChange: (query: string) => void;
	isDrawerOpen?: boolean;
	onCloseDrawer?: () => void;
	view: "torrents" | "rss" | "server-settings";
}) {
	const {
		category: selectedCategory,
		server: selectedServer,
		tracker: selectedTracker,
		trackerStatus: selectedTrackerStatus,
	} = filters;
	const [isCreateCategoryOpen, setIsCreateCategoryOpen] = useState(false);

	const { data: categoriesData } = useCategories();
	const { data: torrentsData } = useTorrents();

	const allTorrents = torrentsData?.Torrents ?? [];
	const unavailableServers = torrentsData?.UnavailableServers ?? [];

	const filteredTorrents = useMemo(() => {
		if (!searchQuery.trim()) return allTorrents;
		const query = searchQuery.trim().toLowerCase();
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

	// Unavailable servers have no rows but stay listed, so they remain visible and selectable.
	const visibleServers = useMemo(() => {
		const servers = new Set(serverCounts.keys());
		for (const u of unavailableServers) servers.add(u.Server);
		return Array.from(servers).sort();
	}, [serverCounts, unavailableServers]);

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
				warning: unavailableServers.some((u) => u.Server === s),
			})),
		[visibleServers, serverCounts, unavailableServers],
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
		searchQuery.trim() !== "" ||
		selectedCategory !== null ||
		selectedServer !== null ||
		selectedTracker !== null ||
		selectedTrackerStatus !== null;

	// Bumped by Clear filters: remounts the search fields, which drops text
	// typed in the last 250 ms that has not reached the URL yet.
	const [searchResetKey, setSearchResetKey] = useState(0);

	const clearFilters = () => {
		setSearchResetKey((k) => k + 1);
		onFiltersChange({
			q: undefined,
			category: undefined,
			server: undefined,
			tracker: undefined,
			trackerStatus: undefined,
		});
	};

	// aria-disabled rather than disabled: the button stays focusable, so
	// keyboard and screen reader users still find it and hear "unavailable".
	const clearButton = (closeOnSelect?: () => void) => (
		<button
			type="button"
			aria-label="Clear filters"
			aria-disabled={!hasActiveFilters}
			onClick={() => {
				if (!hasActiveFilters) return;
				clearFilters();
				closeOnSelect?.();
			}}
			className="min-h-6 px-2 py-0.5 rounded text-xs font-medium text-[var(--qbt-text-secondary)] hover:bg-[var(--qbt-bg-tertiary)] hover:text-[var(--qbt-text-primary)] transition-colors aria-disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:hover:bg-transparent aria-disabled:hover:text-[var(--qbt-text-secondary)]"
		>
			Clear
		</button>
	);

	const filterContent = (closeOnSelect?: () => void) => (
		<div className="p-2 overflow-y-auto flex-1">
			{/* resetScroll={false} on the links keeps the router's scroll
			    restoration off the filters drawer, which slides out as the link
			    changes the URL (see AppLayout's updateTorrentsSearch). */}
			<nav
				aria-label="Views"
				className="mb-2 pb-2 border-b border-[var(--qbt-border)] space-y-0.5"
			>
				<Link
					to="/torrents"
					search={torrentsSearch}
					activeOptions={{ includeSearch: false }}
					className={navItemClass}
					resetScroll={false}
					onClick={() => closeOnSelect?.()}
				>
					<List size={16} className="flex-shrink-0" />
					<span className="truncate">Torrents</span>
				</Link>
				<Link
					to="/rss"
					className={navItemClass}
					resetScroll={false}
					onClick={() => closeOnSelect?.()}
				>
					<Rss size={16} className="flex-shrink-0" />
					<span className="truncate">RSS</span>
				</Link>
				<Link
					to="/server-settings"
					className={navItemClass}
					resetScroll={false}
					onClick={() => closeOnSelect?.()}
				>
					<Settings size={16} className="flex-shrink-0" />
					<span className="truncate">Server settings</span>
				</Link>
			</nav>
			{view === "torrents" && torrentFilters(closeOnSelect)}
		</div>
	);

	const torrentFilters = (closeOnSelect?: () => void) => (
		<>
			<search aria-label="Torrent filters">
				<div className="flex items-center justify-between px-1 mb-2">
					<h2 className="text-xs font-semibold uppercase tracking-wide text-[var(--qbt-text-secondary)]">
						Filters
					</h2>
					{clearButton(closeOnSelect)}
				</div>
				{/* No closeOnSelect: typing must not close the mobile drawer. */}
				<TorrentSearchField
					key={searchResetKey}
					value={searchQuery}
					onChange={onSearchChange}
				/>
				<FilterCombobox
					label="Categories"
					icon={<Folder size={16} />}
					value={selectedCategory}
					options={categoryOptions}
					allCount={filteredTorrents.length}
					onChange={(v) => {
						onFiltersChange({ category: v ?? undefined });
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
						onFiltersChange({ server: v ?? undefined });
						closeOnSelect?.();
					}}
				/>
				{unavailableServers.length > 0 && (
					<ul className="mt-1 px-1 space-y-1 text-xs text-yellow-400">
						{unavailableServers.map((u) => (
							<li key={u.Server} className="flex items-start gap-1.5">
								<AlertTriangle
									size={12}
									className="mt-0.5 flex-shrink-0"
									aria-hidden="true"
								/>
								<span className="break-all">{u.Message}</span>
							</li>
						))}
					</ul>
				)}
				<FilterCombobox
					label="Trackers"
					icon={<Radio size={16} />}
					value={selectedTracker}
					options={trackerOptions}
					allCount={filteredTorrents.length}
					onChange={(v) => {
						onFiltersChange({ tracker: v ?? undefined });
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
						onFiltersChange({ trackerStatus: v ?? undefined });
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
			<Drawer
				side="left"
				label="Menu"
				isOpen={!!isDrawerOpen}
				onClose={() => onCloseDrawer?.()}
				sheetClassName="flex flex-col shadow-2xl"
			>
				<div className="flex items-center justify-end px-3 py-2 border-b border-[var(--qbt-border)] flex-shrink-0">
					<button
						type="button"
						onClick={onCloseDrawer}
						data-autofocus
						className="p-1.5 hover:bg-[var(--qbt-bg-tertiary)] rounded transition-colors"
						aria-label="Close menu"
					>
						<X size={18} />
					</button>
				</div>
				{filterContent(onCloseDrawer)}
			</Drawer>
		</>
	);
}
