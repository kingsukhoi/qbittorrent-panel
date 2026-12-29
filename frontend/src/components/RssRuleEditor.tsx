import { useEffect, useState } from "react";
import ConfirmDialog from "./ConfirmDialog";
import { useCategories } from "../hooks/useCategories";
import {
	useRemoveRssRule,
	useRssMatchingArticles,
	useSetRssRule,
} from "../hooks/useRss";
import { previewRule } from "../lib/rssMatch";
import type { RssFeed, RssMatch, RssRule, RssRuleInput } from "../types";

const emptyRule: RssRuleInput = {
	Enabled: true,
	MustContain: "",
	MustNotContain: "",
	UseRegex: false,
	EpisodeFilter: "",
	SmartFilter: false,
	AffectedFeeds: [],
	AssignedCategory: "",
	SavePath: "",
	AddPaused: null,
	IgnoreDays: 0,
};

function toInput(rule: RssRule): RssRuleInput {
	return {
		Enabled: rule.Enabled,
		MustContain: rule.MustContain,
		MustNotContain: rule.MustNotContain,
		UseRegex: rule.UseRegex,
		EpisodeFilter: rule.EpisodeFilter,
		SmartFilter: rule.SmartFilter,
		AffectedFeeds: rule.AffectedFeeds,
		AssignedCategory: rule.AssignedCategory,
		SavePath: rule.SavePath,
		AddPaused: rule.AddPaused,
		IgnoreDays: rule.IgnoreDays,
	};
}

const inputClass =
	"w-full px-3 py-1.5 bg-[var(--qbt-bg-primary)] border border-[var(--qbt-border)] rounded text-base sm:text-sm text-[var(--qbt-text-primary)] placeholder:text-[var(--qbt-text-secondary)] focus:border-[var(--qbt-accent)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--qbt-accent)] transition-colors";
const labelClass =
	"block text-xs font-medium text-[var(--qbt-text-secondary)] mb-1";

interface RssRuleEditorProps {
	server: string;
	rule: RssRule | null;
	feeds: RssFeed[];
	onSaved: (name: string) => void;
	onDeleted: () => void;
}

export default function RssRuleEditor({
	server,
	rule,
	feeds,
	onSaved,
	onDeleted,
}: RssRuleEditorProps) {
	const [name, setName] = useState(rule?.Name ?? "");
	const [form, setForm] = useState<RssRuleInput>(
		rule ? toInput(rule) : emptyRule,
	);
	const [error, setError] = useState<string | null>(null);
	const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = useState(false);
	// Matches for the current (possibly unsaved) form, from the Test button.
	const [testResult, setTestResult] = useState<RssMatch[] | null>(null);

	useEffect(() => {
		setName(rule?.Name ?? "");
		setForm(rule ? toInput(rule) : emptyRule);
		setError(null);
		setTestResult(null);
	}, [rule]);

	const { data: categoriesData } = useCategories();
	const categories = (categoriesData?.Categories ?? []).filter((c) =>
		c.Servers.includes(server),
	);

	const { mutateAsync: saveRule, isPending: isSaving } = useSetRssRule();
	const { mutateAsync: removeRule, isPending: isRemoving } = useRemoveRssRule();
	const { data: matchData, isFetching: isMatching } = useRssMatchingArticles(
		server,
		rule?.Name ?? null,
	);

	const set = <K extends keyof RssRuleInput>(key: K, value: RssRuleInput[K]) =>
		setForm((f) => ({ ...f, [key]: value }));

	const toggleFeed = (url: string) =>
		set(
			"AffectedFeeds",
			form.AffectedFeeds.includes(url)
				? form.AffectedFeeds.filter((f) => f !== url)
				: [...form.AffectedFeeds, url],
		);

	const handleSave = async (e: React.FormEvent) => {
		e.preventDefault();
		const trimmed = name.trim();
		if (!trimmed) {
			setError("Error: rule name can't be blank.");
			return;
		}
		setError(null);
		try {
			// Renaming: create under new name, then drop the old one.
			await saveRule({ server, name: trimmed, rule: form });
			if (rule && rule.Name !== trimmed) {
				await removeRule({ server, name: rule.Name });
			}
			onSaved(trimmed);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to save rule");
		}
	};

	const handleTest = () => {
		setError(null);
		if (form.AffectedFeeds.length === 0) {
			setTestResult(null);
			setError("Select at least one feed to test against.");
			return;
		}
		try {
			setTestResult(previewRule(form, feeds));
		} catch (err) {
			setTestResult(null);
			setError(err instanceof Error ? err.message : "Failed to test rule");
		}
	};

	const handleDelete = async () => {
		if (!rule) return;
		setError(null);
		try {
			await removeRule({ server, name: rule.Name });
			onDeleted();
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to delete rule");
		}
	};

	const isTestResult = testResult !== null;
	const matches = testResult ?? matchData?.RssMatchingArticles ?? [];
	const matchCount = matches.reduce((n, m) => n + m.Titles.length, 0);

	return (
		<div className="flex flex-col lg:flex-row lg:gap-6">
			<form
				onSubmit={handleSave}
				className="p-4 space-y-4 w-full max-w-2xl flex-shrink-0"
			>
				<div className="flex items-center justify-between gap-4">
					<h2 className="text-base font-semibold text-[var(--qbt-text-primary)]">
						{rule ? "Edit rule" : "New rule"}
					</h2>
					<label className="flex items-center gap-2 text-sm text-[var(--qbt-text-primary)]">
						<input
							type="checkbox"
							checked={form.Enabled}
							onChange={(e) => set("Enabled", e.target.checked)}
						/>
						Enabled
					</label>
				</div>

				<div>
					<label htmlFor="rss-rule-name" className={labelClass}>
						Rule name *
					</label>
					<input
						id="rss-rule-name"
						value={name}
						onChange={(e) => setName(e.target.value)}
						required
						className={inputClass}
					/>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
					<div>
						<label htmlFor="rss-rule-must" className={labelClass}>
							Must contain
						</label>
						<input
							id="rss-rule-must"
							value={form.MustContain}
							onChange={(e) => set("MustContain", e.target.value)}
							autoCorrect="off"
							autoCapitalize="none"
							spellCheck={false}
							className={inputClass}
						/>
					</div>
					<div>
						<label htmlFor="rss-rule-mustnot" className={labelClass}>
							Must not contain
						</label>
						<input
							id="rss-rule-mustnot"
							value={form.MustNotContain}
							onChange={(e) => set("MustNotContain", e.target.value)}
							autoCorrect="off"
							autoCapitalize="none"
							spellCheck={false}
							className={inputClass}
						/>
					</div>
					<div>
						<label htmlFor="rss-rule-episode" className={labelClass}>
							Episode filter
						</label>
						<input
							id="rss-rule-episode"
							value={form.EpisodeFilter}
							onChange={(e) => set("EpisodeFilter", e.target.value)}
							autoCorrect="off"
							autoCapitalize="none"
							spellCheck={false}
							className={inputClass}
							placeholder="e.g. 1x2;8-15;5;30-;"
						/>
					</div>
					<div>
						<label htmlFor="rss-rule-ignore" className={labelClass}>
							Ignore subsequent matches for (days)
						</label>
						<input
							id="rss-rule-ignore"
							type="number"
							min={0}
							value={form.IgnoreDays}
							onChange={(e) => set("IgnoreDays", Number(e.target.value) || 0)}
							className={inputClass}
						/>
					</div>
				</div>

				<div className="flex flex-wrap gap-4 text-sm text-[var(--qbt-text-primary)]">
					<label className="flex items-center gap-2">
						<input
							type="checkbox"
							checked={form.UseRegex}
							onChange={(e) => set("UseRegex", e.target.checked)}
						/>
						Use regular expressions
					</label>
					<label className="flex items-center gap-2">
						<input
							type="checkbox"
							checked={form.SmartFilter}
							onChange={(e) => set("SmartFilter", e.target.checked)}
						/>
						Smart episode filter
					</label>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
					<div>
						<label htmlFor="rss-rule-category" className={labelClass}>
							Category
						</label>
						<select
							id="rss-rule-category"
							value={form.AssignedCategory}
							onChange={(e) => set("AssignedCategory", e.target.value)}
							className={inputClass}
						>
							<option value="">None</option>
							{form.AssignedCategory &&
								!categories.some((c) => c.Name === form.AssignedCategory) && (
									<option value={form.AssignedCategory}>
										{form.AssignedCategory}
									</option>
								)}
							{categories.map((c) => (
								<option key={c.Name} value={c.Name}>
									{c.Name}
								</option>
							))}
						</select>
					</div>
					<div>
						<label htmlFor="rss-rule-savepath" className={labelClass}>
							Save path
						</label>
						<input
							id="rss-rule-savepath"
							value={form.SavePath}
							onChange={(e) => set("SavePath", e.target.value)}
							autoCorrect="off"
							autoCapitalize="none"
							spellCheck={false}
							className={inputClass}
							placeholder="Default"
						/>
					</div>
					<div>
						<label htmlFor="rss-rule-paused" className={labelClass}>
							Add stopped
						</label>
						<select
							id="rss-rule-paused"
							value={form.AddPaused === null ? "" : String(form.AddPaused)}
							onChange={(e) =>
								set(
									"AddPaused",
									e.target.value === "" ? null : e.target.value === "true",
								)
							}
							className={inputClass}
						>
							<option value="">Use global setting</option>
							<option value="true">Always</option>
							<option value="false">Never</option>
						</select>
					</div>
				</div>

				<fieldset>
					<legend className={labelClass}>Apply to feeds</legend>
					{feeds.length === 0 ? (
						<div className="text-sm text-[var(--qbt-text-secondary)]">
							No feeds on this server.
						</div>
					) : (
						<div className="max-h-40 overflow-y-auto border border-[var(--qbt-border)] rounded p-2 space-y-1">
							{feeds.map((f) => (
								<label
									key={f.Uid}
									className="flex items-center gap-2 text-sm text-[var(--qbt-text-primary)]"
								>
									<input
										type="checkbox"
										checked={form.AffectedFeeds.includes(f.Url)}
										onChange={() => toggleFeed(f.Url)}
									/>
									<span className="truncate">{f.Title || f.Path}</span>
								</label>
							))}
						</div>
					)}
				</fieldset>

				{error && (
					<div
						role="alert"
						className="p-3 bg-red-500/10 border border-red-500/30 rounded text-red-400 text-sm"
					>
						{error}
					</div>
				)}

				<div className="flex justify-between gap-2">
					<div>
						{rule && (
							<button
								type="button"
								onClick={() => setIsConfirmDeleteOpen(true)}
								disabled={isRemoving}
								className="px-4 py-2 text-sm bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded transition-colors disabled:opacity-50"
							>
								Delete
							</button>
						)}
					</div>
					<div className="flex gap-2">
						<button
							type="button"
							onClick={handleTest}
							className="px-4 py-2 text-sm bg-[var(--qbt-bg-tertiary)] hover:bg-[var(--qbt-border)] text-[var(--qbt-text-primary)] rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
						>
							Test
						</button>
						<button
							type="submit"
							disabled={isSaving}
							className="px-4 py-2 text-sm bg-[var(--qbt-accent)] hover:bg-[var(--qbt-accent)]/80 text-[var(--qbt-on-accent)] rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
						>
							{isSaving ? "Saving..." : "Save"}
						</button>
					</div>
				</div>
			</form>
			{(rule || isTestResult) && (
				<aside className="p-4 lg:pl-0 lg:pt-4 flex-1 min-w-0 border-t lg:border-t-0 border-[var(--qbt-border)]">
					<div className="text-xs font-semibold text-[var(--qbt-text-secondary)] mb-2">
						MATCHING ARTICLES{" "}
						{!isTestResult && isMatching ? "…" : `(${matchCount})`}
						{isTestResult && (
							<span className="font-normal"> · tested settings</span>
						)}
					</div>
					{matchCount === 0 ? (
						<div className="text-sm text-[var(--qbt-text-secondary)]">
							{isTestResult
								? "No current articles match these settings."
								: "No current articles match. Press Test to preview changes."}
						</div>
					) : (
						<div className="space-y-2">
							{matches.map((m) => (
								<div key={m.Feed}>
									<div className="text-xs text-[var(--qbt-text-secondary)] break-all">
										{m.Feed}
									</div>
									<ul className="text-sm text-[var(--qbt-text-primary)] list-disc pl-5">
										{m.Titles.map((t) => (
											<li key={t} className="break-words">
												{t}
											</li>
										))}
									</ul>
								</div>
							))}
						</div>
					)}
				</aside>
			)}
			<ConfirmDialog
				isOpen={isConfirmDeleteOpen}
				title={`Delete rule "${rule?.Name ?? ""}"?`}
				onConfirm={handleDelete}
				onClose={() => setIsConfirmDeleteOpen(false)}
			/>
		</div>
	);
}
