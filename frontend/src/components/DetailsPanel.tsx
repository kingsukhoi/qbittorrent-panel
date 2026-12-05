import { useEffect, useId, useRef, useState } from "react";
import Linkify from "linkify-react";
import { Dialog, DialogPanel } from "@headlessui/react";
import { FileText, Info, List, RefreshCw, X } from "lucide-react";
import type { Torrent, Tracker } from "../types";
import { useTorrentTrackers } from "../hooks/useTorrentTrackers";
import ProgressBar from "./ProgressBar";
import { formatDateTime } from "../lib/format";

type Tab = "general" | "files" | "trackers";
const TABS: Tab[] = ["general", "files", "trackers"];

function formatBytes(bytes: number): string {
	if (bytes === 0) return "0 B";
	const k = 1024;
	const sizes = ["B", "KB", "MB", "GB", "TB"];
	const i = Math.floor(Math.log(bytes) / Math.log(k));
	return `${(bytes / k ** i).toFixed(2)} ${sizes[i]}`;
}

export default function DetailsPanel({
	torrent,
	height,
	isOpen,
	onClose,
	isMobile,
}: {
	torrent: Torrent | null;
	height: number;
	isOpen: boolean;
	onClose: () => void;
	isMobile: boolean;
}) {
	const [activeTab, setActiveTab] = useState<Tab>("general");
	const baseId = useId();
	const [dragY, setDragY] = useState(window.innerHeight);
	const [isDragging, setIsDragging] = useState(false);
	const dragStartY = useRef<number | null>(null);

	// Entrance animation: start off-screen, slide to 0
	useEffect(() => {
		if (isOpen) {
			requestAnimationFrame(() => {
				requestAnimationFrame(() => setDragY(0));
			});
		}
	}, [isOpen]);

	const handleTouchStart = (e: React.TouchEvent) => {
		dragStartY.current = e.touches[0].clientY;
		setIsDragging(true);
	};

	const handleTouchMove = (e: React.TouchEvent) => {
		if (dragStartY.current === null) return;
		const delta = e.touches[0].clientY - dragStartY.current;
		if (delta > 0) setDragY(delta);
	};

	const reducedMotion = window.matchMedia(
		"(prefers-reduced-motion: reduce)",
	).matches;

	// Close once the slide-out transition actually ends; timeout is a failsafe
	// in case transitionend never fires (e.g. interrupted or no transition).
	const closeTimer = useRef<number | null>(null);
	const finishClose = () => {
		if (closeTimer.current === null) return;
		window.clearTimeout(closeTimer.current);
		closeTimer.current = null;
		onClose();
	};
	useEffect(
		() => () => {
			if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
		},
		[],
	);

	const handleTouchEnd = () => {
		setIsDragging(false);
		dragStartY.current = null;
		if (dragY > 120) {
			if (reducedMotion) {
				onClose();
				return;
			}
			setDragY(window.innerHeight);
			closeTimer.current = window.setTimeout(finishClose, 500);
		} else {
			setDragY(0);
		}
	};

	const { data, isFetching: loading } = useTorrentTrackers(
		torrent?.InfoHashV1,
		activeTab === "trackers",
	);

	const trackers =
		data?.Torrent?.find((t) => t.Server === torrent?.Server)?.Trackers || [];

	// WAI-ARIA tabs: roving tabindex, arrow/Home/End keys move and activate.
	// Rendered in both the desktop panel and the mobile sheet, so ids take a
	// per-instance prefix to stay unique.
	const tabId = (prefix: string, tab: Tab) => `${baseId}-${prefix}-tab-${tab}`;
	const panelId = (prefix: string) => `${baseId}-${prefix}-panel`;

	const handleTabKeyDown = (e: React.KeyboardEvent, prefix: string) => {
		const i = TABS.indexOf(activeTab);
		let next: Tab | null = null;
		if (e.key === "ArrowRight") next = TABS[(i + 1) % TABS.length];
		else if (e.key === "ArrowLeft")
			next = TABS[(i - 1 + TABS.length) % TABS.length];
		else if (e.key === "Home") next = TABS[0];
		else if (e.key === "End") next = TABS[TABS.length - 1];
		if (!next) return;
		e.preventDefault();
		setActiveTab(next);
		document.getElementById(tabId(prefix, next))?.focus();
	};

	const tabClass = (tab: Tab) =>
		`px-4 py-2 flex items-center gap-2 text-sm transition-colors ${
			activeTab === tab
				? "bg-(--qbt-bg-primary) text-white border-b-2 border-(--qbt-accent)"
				: "text-(--qbt-text-secondary) hover:text-white hover:bg-(--qbt-bg-tertiary)"
		}`;

	const renderTabBar = (prefix: string) =>
		torrent ? (
			<div className="flex items-center border-b border-(--qbt-border) flex-shrink-0">
				<div
					role="tablist"
					aria-label="Torrent details"
					className="flex items-center"
					onKeyDown={(e) => handleTabKeyDown(e, prefix)}
				>
					{TABS.map((tab) => (
						<button
							key={tab}
							type="button"
							role="tab"
							id={tabId(prefix, tab)}
							aria-selected={activeTab === tab}
							aria-controls={panelId(prefix)}
							tabIndex={activeTab === tab ? 0 : -1}
							onClick={() => setActiveTab(tab)}
							className={tabClass(tab)}
						>
							{tab === "general" && (
								<>
									<Info size={16} aria-hidden="true" />
									General
								</>
							)}
							{tab === "files" && (
								<>
									<FileText size={16} aria-hidden="true" />
									Files ({torrent.Files.length})
								</>
							)}
							{tab === "trackers" && (
								<>
									<List size={16} aria-hidden="true" />
									Trackers
								</>
							)}
						</button>
					))}
				</div>
				{/* Close button — mobile only */}
				<button
					type="button"
					onClick={onClose}
					className="ml-auto mr-2 p-1.5 hover:bg-[var(--qbt-bg-tertiary)] rounded transition-colors md:hidden"
					aria-label="Close details"
				>
					<X size={18} />
				</button>
			</div>
		) : null;

	const renderTabContent = (prefix: string) =>
		torrent ? (
			<div
				role="tabpanel"
				id={panelId(prefix)}
				aria-labelledby={tabId(prefix, activeTab)}
				className="flex-1 overflow-auto p-4"
			>
				{activeTab === "general" && (
					<div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
						<div>
							<div className="text-(--qbt-text-secondary) mb-1">Name:</div>
							<div className="break-all">{torrent.Name}</div>
						</div>
						<div>
							<div className="text-(--qbt-text-secondary) mb-1">Hash:</div>
							<div className="font-mono text-xs break-all">
								{torrent.InfoHashV1}
							</div>
						</div>
						<div>
							<div className="text-(--qbt-text-secondary) mb-1">Added On:</div>
							{torrent.AddedOn ? (
								<time dateTime={new Date(torrent.AddedOn * 1000).toISOString()}>
									{formatDateTime(new Date(torrent.AddedOn * 1000))}
								</time>
							) : (
								<div>-</div>
							)}
						</div>
						<div>
							<div className="text-(--qbt-text-secondary) mb-1">Size:</div>
							<div>{formatBytes(torrent.SizeBytes)}</div>
						</div>
						<div>
							<div className="text-(--qbt-text-secondary) mb-1">Ratio:</div>
							<div>{torrent.Ratio.toFixed(3)}</div>
						</div>
						<div>
							<div className="text-(--qbt-text-secondary) mb-1">Category:</div>
							<div>{torrent.Category || "None"}</div>
						</div>
						<div>
							<div className="text-(--qbt-text-secondary) mb-1">Server:</div>
							<div>{torrent.Server}</div>
						</div>
						<div className="col-span-2">
							<div className="text-(--qbt-text-secondary) mb-1">Save Path:</div>
							<div className="font-mono text-xs break-all">
								{torrent.SavePath}
							</div>
						</div>
						{torrent.Comment && (
							<div className="col-span-2">
								<div className="text-(--qbt-text-secondary) mb-1">Comment:</div>
								<Linkify
									as="div"
									options={{
										validate: { url: (value) => value.startsWith("https://") },
										attributes: {
											target: "_blank",
											rel: "noreferrer",
											className: "text-blue-400 underline hover:text-blue-300",
										},
									}}
									className="text-xs break-words"
								>
									{torrent.Comment}
								</Linkify>
							</div>
						)}
					</div>
				)}

				{activeTab === "files" && (
					<div className="overflow-auto">
						<div className="flex flex-col">
							{torrent.Files.map((file) => (
								<div
									key={file.Index}
									className="flex flex-col gap-1 px-3 py-2 border-b border-(--qbt-border) hover:bg-(--qbt-bg-tertiary)"
								>
									{/* Row 1: File name */}
									<div className="text-sm text-(--qbt-text-primary) break-words leading-snug">
										{file.Name}
									</div>
									{/* Row 2: Size left, Priority right */}
									<div className="flex items-center justify-between text-xs text-(--qbt-text-secondary)">
										<span>{formatBytes(file.SizeBytes)}</span>
										<span>Priority: {file.Priority}</span>
									</div>
									{/* Row 3: Progress bar — only when incomplete */}
									{file.Progress < 1 && (
										<ProgressBar
											value={file.Progress}
											label={`${file.Name} progress`}
											className="h-3"
											textClassName="text-[10px]"
										/>
									)}
								</div>
							))}
						</div>
					</div>
				)}

				{activeTab === "trackers" && (
					<div className="overflow-auto h-full">
						{loading ? (
							<div className="flex items-center justify-center p-8 text-(--qbt-text-secondary)">
								<RefreshCw className="animate-spin mr-2" size={20} />
								Loading trackers...
							</div>
						) : trackers.length > 0 ? (
							<div className="flex flex-col">
								{trackers.map((tracker: Tracker) => (
									<div
										key={tracker.Url}
										className="flex flex-col gap-1 px-3 py-2 border-b border-(--qbt-border) hover:bg-(--qbt-bg-tertiary)"
									>
										{/* Row 1: URL */}
										<div className="text-sm text-(--qbt-text-primary) break-all">
											{tracker.Url}
										</div>
										{/* Row 2: Status left, Tier right */}
										<div className="flex items-center justify-between text-xs text-(--qbt-text-secondary)">
											<span>{tracker.Status}</span>
											<span>Tier {tracker.Tier}</span>
										</div>
										{/* Row 3: Peers / Seeds / Leeches */}
										<div className="flex items-center gap-4 text-xs text-(--qbt-text-secondary)">
											<span>Peers: {tracker.Peers}</span>
											<span>Seeds: {tracker.Seeds}</span>
											<span>Leeches: {tracker.Leeches}</span>
										</div>
									</div>
								))}
							</div>
						) : (
							<div className="text-sm">
								<div className="mb-2 text-(--qbt-text-secondary)">Tracker:</div>
								<div className="font-mono text-xs break-all bg-(--qbt-bg-tertiary) p-2 rounded">
									{torrent.TrackerUrl || "No tracker"}
								</div>
							</div>
						)}
					</div>
				)}
			</div>
		) : null;

	return (
		<>
			{/* Desktop: inline bottom panel */}
			<div
				className="hidden md:flex flex-col bg-(--qbt-bg-secondary) border-t border-(--qbt-border)"
				style={{ height: `${height}px` }}
			>
				{torrent ? (
					<>
						{renderTabBar("desktop")}
						{renderTabContent("desktop")}
					</>
				) : (
					<div className="flex-1 flex items-center justify-center text-(--qbt-text-secondary) text-sm">
						Select a torrent to view details
					</div>
				)}
			</div>

			{/* Mobile: bottom sheet Dialog */}
			{isOpen && isMobile && (
				<div>
					<Dialog open={isOpen} onClose={onClose} className="relative z-50">
						<div className="fixed inset-0 bg-black/50" aria-hidden="true" />
						<div className="fixed inset-0 flex items-end">
							<DialogPanel
								aria-label="Torrent details"
								className="w-screen h-[85dvh] max-h-full bg-(--qbt-bg-secondary) rounded-t-2xl flex flex-col shadow-2xl"
								style={{
									transform: `translateY(${dragY}px)`,
									transition:
										isDragging || reducedMotion
											? "none"
											: "transform 250ms cubic-bezier(0.32, 0.72, 0, 1)",
								}}
								onTransitionEnd={(e) => {
									if (
										e.target === e.currentTarget &&
										e.propertyName === "transform"
									)
										finishClose();
								}}
							>
								<div
									className="flex justify-center pt-3 pb-3 touch-none cursor-grab"
									onTouchStart={handleTouchStart}
									onTouchMove={handleTouchMove}
									onTouchEnd={handleTouchEnd}
								>
									<div className="w-10 h-1 rounded-full bg-[var(--qbt-border)]" />
								</div>
								{renderTabBar("mobile")}
								{renderTabContent("mobile")}
							</DialogPanel>
						</div>
					</Dialog>
				</div>
			)}
		</>
	);
}
