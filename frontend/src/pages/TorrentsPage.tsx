import { getRouteApi } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import DetailsPanel from "../components/DetailsPanel";
import InitialLoadStatus from "../components/InitialLoadStatus";
import TorrentTable from "../components/TorrentTable";
import { useIsMobile } from "../hooks/useIsMobile";
import { useTorrents } from "../hooks/useTorrents";
import { useLayout } from "../layoutContext";
import type { Torrent } from "../types";

const routeApi = getRouteApi("/_app/torrents");

export default function TorrentsPage() {
	const { q, category, server, tracker, trackerStatus, torrent } =
		routeApi.useSearch();
	const navigate = routeApi.useNavigate();
	const { sortResetKey, onSelectionChange } = useLayout();
	const isMobile = useIsMobile();
	const [detailsHeight, setDetailsHeight] = useState(256);
	const [isResizingDetails, setIsResizingDetails] = useState(false);

	const torrentsQuery = useTorrents({
		categories: category ? [category] : undefined,
		servers: server ? [server] : undefined,
	});
	const torrentsData = torrentsQuery.data;

	const selectedTorrent = useMemo(() => {
		if (!torrent || !torrentsData?.Torrents) {
			return null;
		}
		return (
			torrentsData.Torrents.find((t: Torrent) => t.InfoHashV1 === torrent) ??
			null
		);
	}, [torrent, torrentsData?.Torrents]);

	// resetScroll: false keeps the router's scroll restoration away from the
	// details sheet: it would put the sheet's scroller back where it was before
	// the URL changed, cancelling the slide-in or slide-out (Drawer.tsx).
	const selectTorrent = (hash: string | undefined) => {
		navigate({
			search: (prev) => ({ ...prev, torrent: hash }),
			resetScroll: false,
		});
	};

	// Checked rows belong to this page; clear them when leaving it.
	useEffect(() => () => onSelectionChange([]), [onSelectionChange]);

	useEffect(() => {
		if (!isResizingDetails) return;
		const handleMouseMove = (e: globalThis.MouseEvent) => {
			setDetailsHeight(
				Math.max(150, Math.min(600, window.innerHeight - e.clientY)),
			);
		};
		const handleMouseUp = () => setIsResizingDetails(false);
		document.addEventListener("mousemove", handleMouseMove);
		document.addEventListener("mouseup", handleMouseUp);
		return () => {
			document.removeEventListener("mousemove", handleMouseMove);
			document.removeEventListener("mouseup", handleMouseUp);
		};
	}, [isResizingDetails]);

	if (!torrentsData) {
		return <InitialLoadStatus query={torrentsQuery} />;
	}

	return (
		<div className="flex-1 flex flex-col overflow-hidden">
			<TorrentTable
				selectedCategory={category ?? null}
				selectedServer={server ?? null}
				selectedTracker={tracker ?? null}
				selectedTrackerStatus={trackerStatus ?? null}
				selectedTorrentHash={torrent ?? null}
				onTorrentSelect={selectTorrent}
				searchQuery={q ?? ""}
				onSelectionChange={onSelectionChange}
				sortResetKey={sortResetKey}
				isMobile={isMobile}
			/>
			{/* Horizontal resizer for details panel — desktop only */}
			<button
				type="button"
				aria-label="Resize details panel"
				className="hidden md:block h-1 bg-(--qbt-border) hover:bg-(--qbt-accent) cursor-row-resize transition-colors"
				onMouseDown={() => setIsResizingDetails(true)}
			/>
			<DetailsPanel
				torrent={selectedTorrent}
				height={detailsHeight}
				isOpen={!!selectedTorrent}
				onClose={() => selectTorrent(undefined)}
				isMobile={isMobile}
			/>
		</div>
	);
}
