import {
	AlertTriangle,
	CheckCheck,
	ExternalLink,
	Loader2,
	Magnet,
	Plus,
	RefreshCw,
	Rss,
	Trash2,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
	useMarkRssRead,
	useRefreshRssFeed,
	useRemoveRssFeed,
	useRssFeeds,
	useRssRules,
	useRssSettings,
	useSetRssSettings,
} from "../hooks/useRss";
import type { RssArticle, RssFeed } from "../types";
import AddRssFeedModal from "./AddRssFeedModal";
import ConfirmDialog from "./ConfirmDialog";
import { formatDateTime } from "../lib/format";
import RssRuleEditor from "./RssRuleEditor";

type Tab = "feeds" | "rules";

const iconButton =
	"p-1.5 rounded hover:bg-[var(--qbt-bg-tertiary)] text-[var(--qbt-text-secondary)] hover:text-[var(--qbt-text-primary)] transition-colors disabled:opacity-50";

function formatDate(value: string) {
	if (!value) return "";
	const d = new Date(value);
	return Number.isNaN(d.getTime()) ? value : formatDateTime(d);
}

export default function RssPanel() {
	const { data: settingsData, isLoading: settingsLoading } = useRssSettings();
	const settings = settingsData?.RssSettings ?? [];

	const [server, setServer] = useState<string | null>(null);
	const [tab, setTab] = useState<Tab>("feeds");
	const [selectedFeedPath, setSelectedFeedPath] = useState<string | null>(null);
	const [selectedRuleName, setSelectedRuleName] = useState<string | null>(null);
	const [isNewRule, setIsNewRule] = useState(false);
	const [isAddFeedOpen, setIsAddFeedOpen] = useState(false);
	const [isConfirmRemoveFeedOpen, setIsConfirmRemoveFeedOpen] = useState(false);
	const [actionError, setActionError] = useState<string | null>(null);

	useEffect(() => {
		if (!server && settings.length > 0) setServer(settings[0].Server);
	}, [server, settings]);

	const currentSettings = settings.find((s) => s.Server === server) ?? null;

	const { data: feedsData } = useRssFeeds(server);
	const { data: rulesData } = useRssRules(server);
	const feeds = feedsData?.RssFeeds ?? [];
	const rules = rulesData?.RssRules ?? [];

	const selectedFeed = feeds.find((f) => f.Path === selectedFeedPath) ?? null;
	const selectedRule = rules.find((r) => r.Name === selectedRuleName) ?? null;

	const allArticles = useMemo(
		() =>
			feeds
				.flatMap((f) => f.Articles.map((a) => ({ feed: f, article: a })))
				.sort(
					(a, b) =>
						(Date.parse(b.article.Date) || 0) -
						(Date.parse(a.article.Date) || 0),
				),
		[feeds],
	);

	const shownArticles: { feed: RssFeed; article: RssArticle }[] = selectedFeed
		? selectedFeed.Articles.map((a) => ({ feed: selectedFeed, article: a }))
		: allArticles;

	const { mutateAsync: setSettings, isPending: isSavingSettings } =
		useSetRssSettings();
	const { mutateAsync: refreshFeed, isPending: isRefreshing } =
		useRefreshRssFeed();
	const { mutateAsync: removeFeed } = useRemoveRssFeed();
	const { mutateAsync: markRead } = useMarkRssRead();

	const run = async (fn: () => Promise<unknown>) => {
		setActionError(null);
		try {
			await fn();
		} catch (err) {
			setActionError(err instanceof Error ? err.message : "Request failed");
		}
	};

	const changeServer = (s: string) => {
		setServer(s);
		setSelectedFeedPath(null);
		setSelectedRuleName(null);
		setIsNewRule(false);
	};

	if (settingsLoading) {
		return (
			<div className="flex-1 flex items-center justify-center text-[var(--qbt-text-secondary)]">
				<Loader2 className="animate-spin" />
			</div>
		);
	}

	if (!server) {
		return (
			<div className="flex-1 flex items-center justify-center text-[var(--qbt-text-secondary)]">
				No servers available.
			</div>
		);
	}

	const unread = (f: RssFeed) => f.Articles.filter((a) => !a.IsRead).length;

	return (
		<div className="flex-1 flex flex-col overflow-hidden bg-[var(--qbt-bg-primary)]">
			{/* Header: server, tabs, settings */}
			<div className="flex flex-wrap items-center gap-3 px-3 py-2 border-b border-[var(--qbt-border)] bg-[var(--qbt-bg-secondary)]">
				<select
					aria-label="Server"
					value={server}
					onChange={(e) => changeServer(e.target.value)}
					className="px-2 py-1 bg-[var(--qbt-bg-primary)] border border-[var(--qbt-border)] rounded text-sm text-[var(--qbt-text-primary)]"
				>
					{settings.map((s) => (
						<option key={s.Server} value={s.Server}>
							{s.Server}
						</option>
					))}
				</select>

				<div className="flex rounded border border-[var(--qbt-border)] overflow-hidden text-sm">
					{(["feeds", "rules"] as const).map((t) => (
						<button
							key={t}
							type="button"
							aria-pressed={tab === t}
							onClick={() => setTab(t)}
							className={`px-3 py-1 transition-colors ${
								tab === t
									? "bg-[var(--qbt-selected)] text-white"
									: "text-[var(--qbt-text-primary)] hover:bg-[var(--qbt-bg-tertiary)]"
							}`}
						>
							{t === "feeds" ? "Feeds" : "Download rules"}
						</button>
					))}
				</div>

				{currentSettings && (
					<div className="flex flex-wrap items-center gap-3 text-sm text-[var(--qbt-text-primary)] ml-auto">
						<label className="flex items-center gap-1.5">
							<input
								type="checkbox"
								checked={currentSettings.ProcessingEnabled}
								disabled={isSavingSettings}
								onChange={(e) =>
									run(() =>
										setSettings({
											server,
											processingEnabled: e.target.checked,
										}),
									)
								}
							/>
							Fetch feeds
						</label>
						<label className="flex items-center gap-1.5">
							<input
								type="checkbox"
								checked={currentSettings.AutoDownloadingEnabled}
								disabled={isSavingSettings}
								onChange={(e) =>
									run(() =>
										setSettings({
											server,
											autoDownloadingEnabled: e.target.checked,
										}),
									)
								}
							/>
							Auto-download
						</label>
						<label className="flex items-center gap-1.5">
							Every
							<input
								key={`${server}-${currentSettings.RefreshIntervalMinutes}`}
								type="number"
								min={1}
								defaultValue={currentSettings.RefreshIntervalMinutes}
								onBlur={(e) => {
									const v = Number(e.target.value);
									if (v >= 1 && v !== currentSettings.RefreshIntervalMinutes) {
										run(() =>
											setSettings({ server, refreshIntervalMinutes: v }),
										);
									}
								}}
								className="w-16 px-2 py-0.5 bg-[var(--qbt-bg-primary)] border border-[var(--qbt-border)] rounded"
							/>
							min
						</label>
					</div>
				)}
			</div>

			{currentSettings &&
				(!currentSettings.ProcessingEnabled ||
					(tab === "rules" && !currentSettings.AutoDownloadingEnabled)) && (
					<div className="flex items-center gap-2 px-3 py-2 text-sm bg-yellow-500/10 text-yellow-400 border-b border-yellow-500/30">
						<AlertTriangle size={16} className="flex-shrink-0" />
						{!currentSettings.ProcessingEnabled
							? "RSS fetching is disabled on this server. Feeds will not update."
							: "Auto-downloading is disabled on this server. Rules will not add torrents."}
					</div>
				)}

			{actionError && (
				<div className="px-3 py-2 text-sm bg-red-500/10 text-red-400 border-b border-red-500/30">
					{actionError}
				</div>
			)}

			<div className="flex-1 flex flex-col md:flex-row overflow-hidden">
				{/* Left list */}
				<div className="md:w-72 flex-shrink-0 border-b md:border-b-0 md:border-r border-[var(--qbt-border)] flex flex-col max-h-60 md:max-h-none">
					<div className="flex items-center justify-between px-3 py-2 border-b border-[var(--qbt-border)]">
						<span className="text-xs font-semibold text-[var(--qbt-text-secondary)]">
							{tab === "feeds" ? "FEEDS" : "RULES"}
						</span>
						<div className="flex items-center">
							{tab === "feeds" && (
								<button
									type="button"
									aria-label="Refresh all feeds"
									title="Refresh all feeds"
									className={iconButton}
									disabled={isRefreshing}
									onClick={() => run(() => refreshFeed({ server, path: "" }))}
								>
									<RefreshCw
										size={14}
										className={isRefreshing ? "animate-spin" : ""}
									/>
								</button>
							)}
							<button
								type="button"
								aria-label={tab === "feeds" ? "Add feed" : "New rule"}
								title={tab === "feeds" ? "Add feed" : "New rule"}
								className={iconButton}
								onClick={() => {
									if (tab === "feeds") {
										setIsAddFeedOpen(true);
									} else {
										setSelectedRuleName(null);
										setIsNewRule(true);
									}
								}}
							>
								<Plus size={14} />
							</button>
						</div>
					</div>

					<div className="flex-1 overflow-y-auto p-1">
						{tab === "feeds" ? (
							<>
								<FeedRow
									label="All articles"
									count={feeds.reduce((n, f) => n + unread(f), 0)}
									selected={selectedFeedPath === null}
									onClick={() => setSelectedFeedPath(null)}
								/>
								{feeds.map((f) => (
									<FeedRow
										key={f.Uid}
										label={f.Title || f.Path}
										count={unread(f)}
										selected={selectedFeedPath === f.Path}
										loading={f.IsLoading}
										error={f.HasError}
										onClick={() => setSelectedFeedPath(f.Path)}
									/>
								))}
								{feeds.length === 0 && (
									<div className="px-2 py-4 text-sm text-center text-[var(--qbt-text-secondary)]">
										No feeds yet.
									</div>
								)}
							</>
						) : (
							<>
								{rules.map((r) => (
									<button
										key={r.Name}
										type="button"
										onClick={() => {
											setSelectedRuleName(r.Name);
											setIsNewRule(false);
										}}
										className={`w-full flex items-center gap-2 px-2 py-1.5 rounded text-sm text-left transition-colors ${
											selectedRuleName === r.Name
												? "bg-[var(--qbt-selected)] text-white"
												: "hover:bg-[var(--qbt-bg-tertiary)] text-[var(--qbt-text-primary)]"
										}`}
									>
										<span
											className={`w-2 h-2 rounded-full flex-shrink-0 ${r.Enabled ? "bg-green-400" : "bg-gray-500"}`}
										/>
										<span className="truncate">{r.Name}</span>
									</button>
								))}
								{rules.length === 0 && (
									<div className="px-2 py-4 text-sm text-center text-[var(--qbt-text-secondary)]">
										No rules yet.
									</div>
								)}
							</>
						)}
					</div>
				</div>

				{/* Right content */}
				<div className="flex-1 overflow-y-auto">
					{tab === "feeds" ? (
						<>
							{selectedFeed && (
								<div className="flex items-center gap-2 px-3 py-2 border-b border-[var(--qbt-border)]">
									<div className="flex-1 min-w-0">
										<div className="text-sm font-medium text-[var(--qbt-text-primary)] truncate">
											{selectedFeed.Title || selectedFeed.Path}
										</div>
										<div className="text-xs text-[var(--qbt-text-secondary)] truncate">
											{selectedFeed.Url}
										</div>
									</div>
									<button
										type="button"
										title="Refresh feed"
										aria-label="Refresh feed"
										className={iconButton}
										onClick={() =>
											run(() =>
												refreshFeed({ server, path: selectedFeed.Path }),
											)
										}
									>
										<RefreshCw size={14} />
									</button>
									<button
										type="button"
										title="Mark all as read"
										aria-label="Mark all as read"
										className={iconButton}
										onClick={() =>
											run(() => markRead({ server, path: selectedFeed.Path }))
										}
									>
										<CheckCheck size={14} />
									</button>
									<button
										type="button"
										title="Remove feed"
										aria-label="Remove feed"
										className={iconButton}
										onClick={() => setIsConfirmRemoveFeedOpen(true)}
									>
										<Trash2 size={14} />
									</button>
								</div>
							)}

							{shownArticles.length === 0 ? (
								<div className="flex flex-col items-center justify-center gap-2 py-16 text-[var(--qbt-text-secondary)]">
									<Rss size={32} />
									<span className="text-sm">No articles.</span>
								</div>
							) : (
								<ul className="divide-y divide-[var(--qbt-border)]">
									{shownArticles.map(({ feed, article }) => (
										<li
											key={`${feed.Uid}-${article.Id}`}
											className="flex items-start gap-2 px-3 py-2 hover:bg-[var(--qbt-bg-secondary)]"
										>
											<button
												type="button"
												onClick={() =>
													!article.IsRead &&
													run(() =>
														markRead({
															server,
															path: feed.Path,
															articleId: article.Id,
														}),
													)
												}
												className="flex-1 min-w-0 text-left"
											>
												<div
													className={`text-sm truncate ${
														article.IsRead
															? "text-[var(--qbt-text-secondary)]"
															: "text-[var(--qbt-text-primary)] font-medium"
													}`}
												>
													{article.Title}
												</div>
												<div className="text-xs text-[var(--qbt-text-secondary)] truncate">
													{!selectedFeed && `${feed.Title || feed.Path} · `}
													{formatDate(article.Date)}
												</div>
											</button>
											{article.TorrentUrl && (
												<a
													href={article.TorrentUrl}
													target="_blank"
													rel="noreferrer noopener"
													title="Torrent link"
													aria-label="Torrent link"
													className={iconButton}
												>
													<Magnet size={14} />
												</a>
											)}
											{article.Link && article.Link !== article.TorrentUrl && (
												<a
													href={article.Link}
													target="_blank"
													rel="noreferrer noopener"
													title="Open article"
													aria-label="Open article"
													className={iconButton}
												>
													<ExternalLink size={14} />
												</a>
											)}
										</li>
									))}
								</ul>
							)}
						</>
					) : selectedRule || isNewRule ? (
						<RssRuleEditor
							server={server}
							rule={selectedRule}
							feeds={feeds}
							onSaved={(name) => {
								setSelectedRuleName(name);
								setIsNewRule(false);
							}}
							onDeleted={() => setSelectedRuleName(null)}
						/>
					) : (
						<div className="flex items-center justify-center py-16 text-sm text-[var(--qbt-text-secondary)]">
							Select a rule or create a new one.
						</div>
					)}
				</div>
			</div>

			<AddRssFeedModal
				isOpen={isAddFeedOpen}
				onClose={() => setIsAddFeedOpen(false)}
				server={server}
			/>
			<ConfirmDialog
				isOpen={isConfirmRemoveFeedOpen && !!selectedFeed}
				title={`Remove feed "${selectedFeed?.Title || selectedFeed?.Path || ""}"?`}
				confirmLabel="Remove"
				onConfirm={() => {
					if (!selectedFeed) return;
					const path = selectedFeed.Path;
					run(async () => {
						await removeFeed({ server, path });
						setSelectedFeedPath(null);
					});
				}}
				onClose={() => setIsConfirmRemoveFeedOpen(false)}
			/>
		</div>
	);
}

function FeedRow({
	label,
	count,
	selected,
	loading,
	error,
	onClick,
}: {
	label: string;
	count: number;
	selected: boolean;
	loading?: boolean;
	error?: boolean;
	onClick: () => void;
}) {
	return (
		<button
			type="button"
			onClick={onClick}
			className={`w-full flex items-center gap-2 px-2 py-1.5 rounded text-sm text-left transition-colors ${
				selected
					? "bg-[var(--qbt-selected)] text-white"
					: "hover:bg-[var(--qbt-bg-tertiary)] text-[var(--qbt-text-primary)]"
			}`}
		>
			{loading ? (
				<Loader2 size={14} className="animate-spin flex-shrink-0" />
			) : error ? (
				<AlertTriangle size={14} className="text-red-400 flex-shrink-0" />
			) : (
				<Rss size={14} className="flex-shrink-0" />
			)}
			<span className="flex-1 truncate">{label}</span>
			{count > 0 && <span className="text-xs opacity-70">{count}</span>}
		</button>
	);
}
