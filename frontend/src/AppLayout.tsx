import { Outlet, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import Sidebar, { type TorrentFilters } from "./components/Sidebar";
import Toolbar from "./components/Toolbar";
import { LayoutContext } from "./layoutContext";
import type { TorrentsSearch } from "./routes";
import type { Torrent } from "./types";

export default function AppLayout() {
	// Read path and search from one snapshot so they never disagree mid-navigation.
	const location = useLocation();
	const isTorrents = location.pathname === "/torrents";
	const search: TorrentsSearch = isTorrents ? location.search : {};
	const navigate = useNavigate();

	const [sidebarWidth, setSidebarWidth] = useState(208);
	const [isResizingSidebar, setIsResizingSidebar] = useState(false);
	const [selectedTorrents, setSelectedTorrents] = useState<Torrent[]>([]);
	const [sortResetKey, setSortResetKey] = useState(0);
	const [isSidebarDrawerOpen, setIsSidebarDrawerOpen] = useState(false);
	// Remember the torrents URL state so switching to RSS and back restores it.
	const [lastTorrentsSearch, setLastTorrentsSearch] = useState<TorrentsSearch>(
		{},
	);

	const { q, category, server, tracker, trackerStatus, torrent } = search;

	useEffect(() => {
		if (isTorrents) {
			setLastTorrentsSearch({
				q,
				category,
				server,
				tracker,
				trackerStatus,
				torrent,
			});
		}
	}, [isTorrents, q, category, server, tracker, trackerStatus, torrent]);

	const torrentsSearch: TorrentsSearch = isTorrents
		? { q, category, server, tracker, trackerStatus, torrent }
		: lastTorrentsSearch;

	const updateTorrentsSearch = (
		patch: Partial<TorrentsSearch>,
		replace = false,
	) => {
		navigate({
			to: "/torrents",
			search: (prev) => ({ ...prev, ...patch }),
			replace,
			// Keep scroll restoration off the filters drawer, which closes as
			// the filter changes the URL (see TorrentsPage's selectTorrent).
			resetScroll: false,
		});
	};

	const filters: TorrentFilters = {
		category: torrentsSearch.category ?? null,
		server: torrentsSearch.server ?? null,
		tracker: torrentsSearch.tracker ?? null,
		trackerStatus: torrentsSearch.trackerStatus ?? null,
	};

	const layoutContext = useMemo(
		() => ({ sortResetKey, onSelectionChange: setSelectedTorrents }),
		[sortResetKey],
	);

	useEffect(() => {
		if (!isResizingSidebar) return;
		const handleMouseMove = (e: globalThis.MouseEvent) => {
			setSidebarWidth(Math.max(150, Math.min(500, e.clientX)));
		};
		const handleMouseUp = () => setIsResizingSidebar(false);
		document.addEventListener("mousemove", handleMouseMove);
		document.addEventListener("mouseup", handleMouseUp);
		return () => {
			document.removeEventListener("mousemove", handleMouseMove);
			document.removeEventListener("mouseup", handleMouseUp);
		};
	}, [isResizingSidebar]);

	return (
		<LayoutContext.Provider value={layoutContext}>
			<div className="h-screen flex flex-col">
				<Toolbar
					hasActiveFilters={
						isTorrents &&
						!!(
							torrentsSearch.q?.trim() ||
							torrentsSearch.category ||
							torrentsSearch.server ||
							torrentsSearch.tracker ||
							torrentsSearch.trackerStatus
						)
					}
					onResetSort={() => setSortResetKey((k) => k + 1)}
					selectedTorrents={selectedTorrents}
					onOpenSidebar={() => setIsSidebarDrawerOpen(true)}
				/>
				<div className="flex-1 flex overflow-hidden">
					<Sidebar
						filters={filters}
						onFiltersChange={(patch) => updateTorrentsSearch(patch)}
						torrentsSearch={torrentsSearch}
						width={sidebarWidth}
						searchQuery={torrentsSearch.q ?? ""}
						onSearchChange={(value) => updateTorrentsSearch({ q: value }, true)}
						isDrawerOpen={isSidebarDrawerOpen}
						onCloseDrawer={() => setIsSidebarDrawerOpen(false)}
						view={
							isTorrents
								? "torrents"
								: location.pathname === "/server-settings"
									? "server-settings"
									: "rss"
						}
					/>
					{/* Vertical resizer for sidebar — desktop only */}
					<button
						type="button"
						aria-label="Resize sidebar"
						className="hidden md:block w-1 bg-(--qbt-border) hover:bg-(--qbt-accent) cursor-col-resize transition-colors"
						onMouseDown={() => setIsResizingSidebar(true)}
					/>
					<Outlet />
				</div>
			</div>
		</LayoutContext.Provider>
	);
}
