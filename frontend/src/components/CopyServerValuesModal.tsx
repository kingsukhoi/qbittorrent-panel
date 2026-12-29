import { useId, useState } from "react";
import type { ServerColumn } from "../lib/serverSettings";
import Modal from "./Modal";

interface CopyServerValuesModalProps {
	/** The Server whose values are copied; null while the picker is closed. */
	source: string | null;
	columns: ServerColumn[];
	onClose: () => void;
	/** Drafts the source's values on the picked Servers. */
	onCopy: (targets: string[]) => void;
}

/** "Copy this server's values to…": picks the target Servers by checkbox. */
export default function CopyServerValuesModal({
	source,
	columns,
	onClose,
	onCopy,
}: CopyServerValuesModalProps) {
	const titleId = useId();
	return (
		<Modal
			isOpen={source !== null}
			onClose={onClose}
			labelledBy={titleId}
			className="max-w-md p-6"
		>
			{/* Keyed by the source, so each opening starts with nothing picked. */}
			{source !== null && (
				<TargetPicker
					key={source}
					titleId={titleId}
					source={source}
					targets={columns.filter((c) => c.server !== source)}
					onClose={onClose}
					onCopy={onCopy}
				/>
			)}
		</Modal>
	);
}

function TargetPicker({
	titleId,
	source,
	targets,
	onClose,
	onCopy,
}: {
	titleId: string;
	source: string;
	targets: ServerColumn[];
	onClose: () => void;
	onCopy: (targets: string[]) => void;
}) {
	const [picked, setPicked] = useState<string[]>([]);
	return (
		<form
			className="space-y-4"
			onSubmit={(e) => {
				e.preventDefault();
				onCopy(picked);
			}}
		>
			<h1
				id={titleId}
				className="text-lg font-semibold text-(--qbt-text-primary) break-all"
			>
				Copy {source}'s values
			</h1>
			<p className="text-sm text-(--qbt-text-secondary)">
				Drafts each value that differs on the Servers you pick. Server-specific
				settings and the proxy password are not copied. Nothing is sent until
				you Review &amp; apply.
			</p>
			<fieldset className="space-y-2">
				<legend className="text-sm font-medium mb-2">Copy to</legend>
				{targets.map(({ server, values }) => (
					<label
						key={server}
						className="flex items-center gap-2 text-sm cursor-pointer"
					>
						<input
							type="checkbox"
							checked={picked.includes(server)}
							onChange={(e) =>
								setPicked((p) =>
									e.target.checked
										? [...p, server]
										: p.filter((s) => s !== server),
								)
							}
							className="accent-(--qbt-accent)"
						/>
						<span className="break-all">{server}</span>
						{values === null && (
							<span className="text-amber-400 text-xs">
								unavailable: every copyable value is drafted
							</span>
						)}
					</label>
				))}
			</fieldset>
			<div className="flex justify-end gap-2 pt-2">
				<button
					type="button"
					onClick={onClose}
					data-autofocus
					className="px-4 py-2 bg-(--qbt-bg-tertiary) hover:bg-(--qbt-bg-primary) text-(--qbt-text-primary) rounded transition-colors"
				>
					Cancel
				</button>
				<button
					type="submit"
					disabled={picked.length === 0}
					className="px-4 py-2 bg-(--qbt-accent) hover:bg-(--qbt-accent)/80 text-(--qbt-on-accent) rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
				>
					Copy
				</button>
			</div>
		</form>
	);
}
