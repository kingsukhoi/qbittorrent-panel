import { useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useApplyServerSettings } from "../hooks/useServerSettings";
import {
	type Drafts,
	formatValue,
	type PlannedChange,
	reconcile,
	type ServerPlan,
	type SettingValue,
	type UnappliedChange,
} from "../lib/serverSettings";
import Modal from "./Modal";

/** How Apply went on one Server. */
type ServerResult =
	| { status: "applying" }
	| { status: "applied"; unapplied: UnappliedChange[] }
	| { status: "failed"; error: string }
	/** Written, but the re-read failed: the table may show old values. */
	| { status: "stale" };

interface ApplyServerSettingsModalProps {
	/** The fixed apply plan; null while the confirmation is closed. */
	plan: ServerPlan[] | null;
	onClose: () => void;
	/** Updates the page's Drafts after a Server's write. */
	onReconciled: (update: (drafts: Drafts) => Drafts) => void;
}

/**
 * Review & apply: lists each target Server's old → new, then, after Apply,
 * each Server's result with Retry (failed) or Refresh (stale).
 */
export default function ApplyServerSettingsModal({
	plan,
	onClose,
	onReconciled,
}: ApplyServerSettingsModalProps) {
	const titleId = useId();
	const { write, reread } = useApplyServerSettings();
	const [results, setResults] = useState<Record<string, ServerResult>>({});
	const started = Object.keys(results).length > 0;
	const busy = Object.values(results).some((r) => r.status === "applying");

	const setResult = (server: string, result: ServerResult) =>
		setResults((r) => ({ ...r, [server]: result }));

	const apply = async (serverPlan: ServerPlan) => {
		setResult(serverPlan.server, { status: "applying" });
		const outcome = await write(serverPlan);
		onReconciled((drafts) => reconcile(serverPlan, drafts, outcome).drafts);
		if (!outcome.written) {
			setResult(serverPlan.server, {
				status: "failed",
				error: outcome.error ?? "unknown error",
			});
		} else if (outcome.reported === null) {
			setResult(serverPlan.server, { status: "stale" });
		} else {
			setResult(serverPlan.server, {
				status: "applied",
				unapplied: reconcile(serverPlan, {}, outcome).unapplied,
			});
		}
	};

	/** Re-reads a Server whose write worked; it sends nothing again. */
	const refresh = async (serverPlan: ServerPlan) => {
		setResult(serverPlan.server, { status: "applying" });
		const reported = await reread(serverPlan.server);
		setResult(
			serverPlan.server,
			reported === null
				? { status: "stale" }
				: {
						status: "applied",
						unapplied: reconcile(serverPlan, {}, { written: true, reported })
							.unapplied,
					},
		);
	};

	const closeButton = useRef<HTMLButtonElement>(null);
	/**
	 * Apply, Retry and Refresh each remove the button that was pressed, so focus
	 * moves to Close. flushSync, because Close only exists once Apply started.
	 */
	const startAndFocusClose = (start: () => void) => {
		flushSync(start);
		closeButton.current?.focus();
	};

	const handleClose = () => {
		setResults({});
		onClose();
	};

	return (
		<Modal
			isOpen={plan !== null}
			onClose={handleClose}
			labelledBy={titleId}
			className="max-w-xl p-6 space-y-4"
		>
			<h1
				id={titleId}
				className="text-lg font-semibold text-(--qbt-text-primary)"
			>
				Review &amp; apply
			</h1>
			{plan?.length === 0 && (
				<p className="text-sm text-(--qbt-text-secondary)">
					Nothing to send: no Server supports the drafted settings.
				</p>
			)}
			<ul className="max-h-[60vh] overflow-y-auto space-y-3">
				{plan?.map((serverPlan) => (
					<li
						key={serverPlan.server}
						className="rounded border border-(--qbt-border) bg-(--qbt-bg-primary) p-3"
					>
						<h2 className="text-sm font-medium break-all">
							{serverPlan.server}
						</h2>
						<ul className="mt-2 text-sm space-y-0.5">
							{serverPlan.changes.map((change) => (
								<li key={change.def.key} className="flex flex-wrap gap-x-2">
									<span className="text-(--qbt-text-secondary)">
										{change.def.label}
									</span>
									<span>{describeChange(change)}</span>
								</li>
							))}
						</ul>
						<ResultLine
							server={serverPlan.server}
							result={results[serverPlan.server]}
							onRetry={() => startAndFocusClose(() => apply(serverPlan))}
							onRefresh={() => startAndFocusClose(() => refresh(serverPlan))}
						/>
					</li>
				))}
			</ul>
			<div className="flex justify-end gap-2 pt-2">
				{started ? (
					<button
						ref={closeButton}
						type="button"
						onClick={handleClose}
						data-autofocus
						className="px-4 py-2 bg-(--qbt-bg-tertiary) hover:bg-(--qbt-bg-primary) text-(--qbt-text-primary) rounded transition-colors"
					>
						Close
					</button>
				) : (
					<>
						<button
							type="button"
							onClick={handleClose}
							data-autofocus
							className="px-4 py-2 bg-(--qbt-bg-tertiary) hover:bg-(--qbt-bg-primary) text-(--qbt-text-primary) rounded transition-colors"
						>
							Cancel
						</button>
						<button
							type="button"
							onClick={() => startAndFocusClose(() => plan?.forEach(apply))}
							disabled={busy || !plan?.length}
							className="px-4 py-2 bg-(--qbt-accent) hover:bg-(--qbt-accent)/80 text-(--qbt-on-accent) rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
						>
							Apply
						</button>
					</>
				)}
			</div>
		</Modal>
	);
}

/** "old → new". The password is never shown; an unknown old value reads "unknown". */
function describeChange({ def, old, new: value }: PlannedChange): string {
	if (def.kind.type === "password") return "set new password";
	return `${show(def, old)} → ${show(def, value)}`;
}

function show(
	def: PlannedChange["def"],
	value: SettingValue | undefined,
): string {
	if (value === undefined) return "unknown";
	const text = formatValue(def, value);
	return text === "" ? "empty" : text;
}

/**
 * One Server's result. The live region is always rendered, empty until there
 * is a result: screen readers do not reliably announce a region that appears
 * together with its text. "Applying…" and the buttons stay outside it, so only
 * results are announced.
 */
function ResultLine({
	server,
	result,
	onRetry,
	onRefresh,
}: {
	server: string;
	result: ServerResult | undefined;
	onRetry: () => void;
	onRefresh: () => void;
}) {
	// Names the Server in the announcement; on screen the heading above does.
	const announcedServer = <span className="sr-only">{server}: </span>;
	return (
		<div
			className={`flex flex-wrap items-center gap-2 text-sm ${result ? "mt-2" : ""}`}
		>
			{result?.status === "applying" && (
				<p className="text-(--qbt-text-secondary)">Applying…</p>
			)}
			{/* relative keeps the sr-only text inside the scrolling list, so it cannot make the dialog scroll. */}
			<div role="status" className="relative">
				{result?.status === "applied" && (
					<>
						<p className="text-green-400">{announcedServer}Applied</p>
						{result.unapplied.map((u) => (
							<p key={u.def.key} className="text-amber-300">
								Unapplied change: {u.def.label} sent {show(u.def, u.sent)},{" "}
								{u.reported === undefined
									? "server no longer reports it"
									: `server reports ${show(u.def, u.reported)}`}
							</p>
						))}
					</>
				)}
				{result?.status === "failed" && (
					<p className="text-red-400">
						{announcedServer}Failed: {result.error}
					</p>
				)}
				{result?.status === "stale" && (
					<p className="text-amber-300">
						{announcedServer}Applied, but the Server could not be read again:
						values may be stale
					</p>
				)}
			</div>
			{result?.status === "failed" && (
				<button
					type="button"
					onClick={onRetry}
					className="px-2 py-0.5 rounded bg-(--qbt-bg-tertiary) hover:bg-(--qbt-bg-secondary) text-(--qbt-text-primary)"
				>
					Retry
				</button>
			)}
			{result?.status === "stale" && (
				<button
					type="button"
					onClick={onRefresh}
					className="px-2 py-0.5 rounded bg-(--qbt-bg-tertiary) hover:bg-(--qbt-bg-secondary) text-(--qbt-text-primary)"
				>
					Refresh
				</button>
			)}
		</div>
	);
}
