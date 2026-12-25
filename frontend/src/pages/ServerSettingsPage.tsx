import { AlertTriangle, ChevronRight, Lock } from "lucide-react";
import { useState } from "react";
import InitialLoadStatus from "../components/InitialLoadStatus";
import { useServerSettings } from "../hooks/useServerSettings";
import {
	buildSections,
	type Cell,
	CONNECTION_SETTINGS,
	formatValue,
	type Row,
	type Section,
	type ServerColumn,
} from "../lib/serverSettings";

// Fixed column widths, so the tables of every section line up.
const SETTING_COLUMN_REM = 18;
const SERVER_COLUMN_REM = 13;

export default function ServerSettingsPage() {
	const query = useServerSettings();
	const columns = query.data;
	const [differencesOnly, setDifferencesOnly] = useState(false);
	// Sections the user opened or closed. The others follow the default:
	// open when they contain differences.
	const [toggled, setToggled] = useState<Record<string, boolean>>({});

	let body: React.ReactNode;
	if (!columns) {
		// Spinner while loading; the error with a Retry button if every Server
		// is unavailable, as on the Torrents and RSS pages.
		body = <InitialLoadStatus query={query} />;
	} else {
		const sections = buildSections(CONNECTION_SETTINGS, columns);
		const tabs = [...new Set(sections.map((s) => s.tab))];
		const tableWidth = `${SETTING_COLUMN_REM + SERVER_COLUMN_REM * columns.length}rem`;
		body = (
			// The table scrolls sideways inside this region; the page never does. Firefox and Chrome make a scroll container keyboard-focusable on their own.
			<section
				aria-label="Server settings of every Server"
				className="relative flex-1 min-h-0 overflow-auto focus-visible:outline-2 focus-visible:outline-(--qbt-accent)"
			>
				<div className="w-max min-w-full p-4 space-y-2">
					{tabs.map((tab) => {
						const tabSections = sections.filter(
							(s) => s.tab === tab && (!differencesOnly || s.differCount > 0),
						);
						return (
							<div key={tab} className="space-y-2">
								<h2 className="sticky left-4 w-fit text-sm font-semibold text-(--qbt-text-secondary)">
									{tab}
								</h2>
								{tabSections.length === 0 && (
									<p className="sticky left-4 w-fit text-sm text-(--qbt-text-secondary)">
										All Servers match.
									</p>
								)}
								{tabSections.map((section) => {
									const key = `${section.tab}|${section.section}`;
									return (
										<SettingsSection
											key={key}
											section={section}
											columns={columns}
											width={tableWidth}
											differencesOnly={differencesOnly}
											open={toggled[key] ?? section.differCount > 0}
											onToggle={(open) =>
												setToggled((t) => ({ ...t, [key]: open }))
											}
										/>
									);
								})}
							</div>
						);
					})}
				</div>
			</section>
		);
	}

	return (
		<main className="flex-1 min-w-0 flex flex-col overflow-hidden bg-(--qbt-bg-primary)">
			<div className="flex flex-wrap items-center gap-3 px-4 py-2 border-b border-(--qbt-border) bg-(--qbt-bg-secondary)">
				<h1 className="text-base font-semibold me-auto">Server settings</h1>
				<label className="inline-flex items-center gap-2 text-sm cursor-pointer select-none">
					<input
						type="checkbox"
						checked={differencesOnly}
						onChange={(e) => setDifferencesOnly(e.target.checked)}
					/>
					Differences only
				</label>
			</div>
			{body}
		</main>
	);
}

function SettingsSection({
	section,
	columns,
	width,
	differencesOnly,
	open,
	onToggle,
}: {
	section: Section;
	columns: ServerColumn[];
	width: string;
	differencesOnly: boolean;
	open: boolean;
	onToggle: (open: boolean) => void;
}) {
	const rows = differencesOnly
		? section.rows.filter((r) => r.differs)
		: section.rows;
	return (
		<details
			open={open}
			onToggle={(e) => {
				if (e.currentTarget.open !== open) onToggle(e.currentTarget.open);
			}}
			className="group rounded border border-(--qbt-border)"
			style={{ width }}
		>
			<summary className="list-none cursor-pointer px-3 py-2 bg-(--qbt-bg-secondary) rounded group-open:rounded-b-none">
				{/* Sticky, so the section name stays in view while the table scrolls sideways. */}
				<span className="sticky left-7 inline-flex items-center gap-2">
					<ChevronRight
						size={14}
						aria-hidden="true"
						className="shrink-0 transition-transform group-open:rotate-90 motion-reduce:transition-none"
					/>
					<span className="font-medium text-sm">{section.section}</span>
					<span className="text-xs text-(--qbt-text-secondary)">
						{section.rows.length} settings
					</span>
					<span
						className={
							section.differCount > 0
								? "text-xs px-1.5 rounded bg-amber-500/20 text-amber-200"
								: "text-xs text-green-400/80"
						}
					>
						{section.summary}
					</span>
				</span>
			</summary>
			<table className="table-fixed w-full text-sm border-collapse">
				<colgroup>
					<col style={{ width: `${SETTING_COLUMN_REM}rem` }} />
					{columns.map((c) => (
						<col key={c.server} style={{ width: `${SERVER_COLUMN_REM}rem` }} />
					))}
				</colgroup>
				<thead>
					<tr className="text-xs text-(--qbt-text-secondary)">
						<th
							scope="col"
							className="sticky left-0 z-10 bg-(--qbt-bg-primary) px-3 py-1.5 text-left font-normal"
						>
							Setting
						</th>
						{columns.map((c) => (
							<ServerHeader key={c.server} column={c} />
						))}
					</tr>
				</thead>
				<tbody>
					{rows.map((row) => (
						<SettingRow key={row.def.key} row={row} />
					))}
				</tbody>
			</table>
		</details>
	);
}

function ServerHeader({ column }: { column: ServerColumn }) {
	return (
		<th
			scope="col"
			className="px-3 py-1.5 text-left font-medium text-(--qbt-text-primary)"
		>
			<span className="flex items-center gap-1 min-w-0">
				<span className="truncate" title={column.server}>
					{column.server}
				</span>
				{column.values === null && (
					<span className="inline-flex shrink-0 items-center gap-1 text-amber-400 font-normal">
						<AlertTriangle size={12} aria-hidden="true" />
						unavailable
					</span>
				)}
			</span>
		</th>
	);
}

function SettingRow({ row }: { row: Row }) {
	return (
		<tr
			className={`border-t border-(--qbt-border)/60 ${row.differs ? "bg-amber-500/8" : ""}`}
		>
			{/* The sticky row header needs an opaque background to cover cells scrolling under it. */}
			<th
				scope="row"
				className={`sticky left-0 px-3 py-1.5 text-left font-normal ${
					row.differs
						? "bg-[color-mix(in_srgb,#f59e0b_8%,var(--qbt-bg-primary))] shadow-[inset_3px_0_0_#f59e0b]"
						: "bg-(--qbt-bg-primary)"
				}`}
			>
				<span className="flex flex-wrap items-center gap-2">
					<span className="break-words">{row.def.label}</span>
					{row.def.serverSpecific && (
						<span
							title="Server-specific setting: compared across Servers, never copied"
							className="shrink-0 text-[10px] uppercase leading-4 px-1 rounded bg-violet-900/60 text-violet-200"
						>
							server-specific
						</span>
					)}
				</span>
			</th>
			{row.cells.map((cell) => (
				<td key={cell.server} className="px-3 py-1.5 break-words">
					<CellValue row={row} cell={cell} />
				</td>
			))}
		</tr>
	);
}

function CellValue({ row, cell }: { row: Row; cell: Cell }) {
	switch (cell.state) {
		case "unavailable":
			return (
				<span className="text-(--qbt-text-secondary)/60">
					<span aria-hidden="true">—</span>
					<span className="sr-only">unavailable</span>
				</span>
			);
		case "unsupported":
			return (
				<span className="italic text-xs text-(--qbt-text-secondary)/70">
					not supported
				</span>
			);
		case "hidden":
			return (
				<span className="inline-flex items-center gap-1 text-(--qbt-text-secondary)">
					<Lock size={12} aria-hidden="true" /> hidden
				</span>
			);
		case "value": {
			const text = formatValue(row.def, cell.value);
			return (
				<span className={cell.differs ? "font-semibold text-amber-200" : ""}>
					{text === "" ? (
						<span className="italic text-(--qbt-text-secondary)/70">empty</span>
					) : (
						text
					)}
					{cell.differs && (
						<span className="sr-only"> (differs from majority)</span>
					)}
				</span>
			);
		}
	}
}
