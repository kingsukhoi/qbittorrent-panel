import {
	Listbox,
	ListboxButton,
	ListboxOption,
	ListboxOptions,
} from "@headlessui/react";
import {
	AlertCircle,
	AlertTriangle,
	Check,
	ChevronDown,
	ChevronRight,
	Copy,
	Lock,
	MoveHorizontal,
	Undo2,
} from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import ApplyServerSettingsModal from "../components/ApplyServerSettingsModal";
import CopyServerValuesModal from "../components/CopyServerValuesModal";
import InitialLoadStatus from "../components/InitialLoadStatus";
import LeaveWithDraftsGuard from "../components/LeaveWithDraftsGuard";
import { useServerSettings } from "../hooks/useServerSettings";
import {
	buildApplyPlan,
	buildSections,
	type Cell,
	SERVER_SETTINGS,
	copyServerValues,
	type Drafts,
	draftOnEveryServer,
	draftSummary,
	formatValue,
	fromInputValue,
	inputError,
	isCopyable,
	type Row,
	type Section,
	type ServerColumn,
	type ServerPlan,
	type SettingDef,
	type SettingValue,
	setDraft,
	toInputValue,
	undoDraft,
} from "../lib/serverSettings";

// Column widths, so the tables of every section line up. The setting column is
// fixed; Server columns are at least this wide and share any extra width.
const SETTING_COLUMN_REM = 18;
const SERVER_COLUMN_MIN_REM = 13;
// Room kept free at the top of the scroll area when a control is scrolled into
// view: at least the height of the sticky column headers.
const HEADER_ROOM_REM = 2.5;

// The icon buttons in cells and Server headers: a 24px target that takes no
// more room than its 14px icon needs. The negative margins let it reach into
// the cell's padding, so it neither makes a row taller nor squeezes the value.
const ICON_BUTTON =
	"inline-flex shrink-0 items-center justify-center min-w-6 min-h-6 -my-[3px] last:-me-2 rounded";

export default function ServerSettingsPage() {
	const query = useServerSettings();
	const columns = query.data;
	const [differencesOnly, setDifferencesOnly] = useState(false);
	// Sections the user opened or closed. The others follow the default:
	// open when they contain differences.
	const [toggled, setToggled] = useState<Record<string, boolean>>({});
	const [drafts, setDrafts] = useState<Drafts>({});
	// The apply plan, fixed when the confirmation opens; null while it is closed.
	const [plan, setPlan] = useState<ServerPlan[] | null>(null);
	// The Server whose values the copy picker copies; null while it is closed.
	const [copySource, setCopySource] = useState<string | null>(null);
	const summary = draftSummary(drafts);
	const draftActions: DraftActions = {
		drafts,
		bulk: (columns?.length ?? 0) > 1,
		set: (server, key, value, reported) =>
			setDrafts((d) => setDraft(d, server, key, value, reported)),
		undo: (server, key) => setDrafts((d) => undoDraft(d, server, key)),
		everyServer: (def, value) =>
			columns && setDrafts((d) => draftOnEveryServer(d, def, columns, value)),
		copyFrom: setCopySource,
	};

	let body: React.ReactNode;
	if (!columns) {
		// Spinner while loading; the error with a Retry button if every Server
		// is unavailable, as on the Torrents and RSS pages.
		body = <InitialLoadStatus query={query} />;
	} else {
		const sections = buildSections(SERVER_SETTINGS, columns);
		const tabs = [...new Set(sections.map((s) => s.tab))];
		// Fill the area, or overflow it (and scroll sideways) when the minimum
		// widths do not fit. The extra 2rem is the p-4 padding on both sides.
		const areaWidth = `max(${SETTING_COLUMN_REM + SERVER_COLUMN_MIN_REM * columns.length + 2}rem, 100%)`;
		body = (
			// The table scrolls sideways inside this region; the page never does.
			// The scroll padding is the part the sticky headers and setting column
			// cover. isolate keeps their z-indexes inside the region. The margin is
			// room for the focus outline: inside, sticky cells would paint over it.
			<section
				aria-label="Server settings of every Server"
				// biome-ignore lint/a11y/noNoninteractiveTabindex: a scroll area must be reachable by keyboard, and Chrome skips one that contains focusable controls.
				tabIndex={0}
				onFocus={revealFocusedControl}
				className="relative isolate m-0.5 flex-1 min-h-0 overflow-auto focus-visible:outline-2 focus-visible:outline-(--qbt-accent)"
				style={{
					scrollPaddingTop: `${HEADER_ROOM_REM}rem`,
					scrollPaddingLeft: `${SETTING_COLUMN_REM}rem`,
				}}
			>
				<div className="p-4 space-y-2" style={{ width: areaWidth }}>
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
											differencesOnly={differencesOnly}
											draftActions={draftActions}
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
				{summary.changes > 0 && (
					<span className="text-sm text-(--qbt-text-secondary)">
						{summary.changes} change{summary.changes > 1 ? "s" : ""} on{" "}
						{summary.servers} server{summary.servers > 1 ? "s" : ""}
					</span>
				)}
				<button
					type="button"
					onClick={() => setDrafts({})}
					disabled={summary.changes === 0}
					className="px-3 py-1 text-sm rounded bg-(--qbt-bg-tertiary) hover:bg-(--qbt-bg-primary) disabled:opacity-50 disabled:cursor-not-allowed"
				>
					Discard
				</button>
				<button
					type="button"
					onClick={() =>
						columns && setPlan(buildApplyPlan(SERVER_SETTINGS, columns, drafts))
					}
					disabled={summary.changes === 0}
					className="px-3 py-1 text-sm rounded bg-(--qbt-accent) hover:bg-(--qbt-accent)/80 text-(--qbt-on-accent) disabled:opacity-50 disabled:cursor-not-allowed"
				>
					Review &amp; apply
				</button>
			</div>
			{body}
			<LeaveWithDraftsGuard changes={summary.changes} />
			<ApplyServerSettingsModal
				plan={plan}
				onClose={() => setPlan(null)}
				onReconciled={(reconcile) => setDrafts(reconcile)}
			/>
			<CopyServerValuesModal
				source={copySource}
				columns={columns ?? []}
				onClose={() => setCopySource(null)}
				onCopy={(targets) => {
					if (columns && copySource !== null) {
						const source = copySource;
						setDrafts((d) =>
							copyServerValues(d, SERVER_SETTINGS, columns, source, targets),
						);
					}
					setCopySource(null);
				}}
			/>
		</main>
	);
}

/**
 * Brings a control focused with the keyboard fully into the part of the scroll
 * area that no sticky cell covers. On their own, browsers can leave a control
 * that is only partly covered where it is.
 */
function revealFocusedControl(e: React.FocusEvent<HTMLElement>) {
	const { target, currentTarget: area } = e;
	// React also reports focus in a Listbox's options, which are outside the area.
	if (target === area || !area.contains(target)) return;
	if (target.matches(":focus-visible")) {
		target.scrollIntoView({ block: "nearest", inline: "nearest" });
	}
}

function SettingsSection({
	section,
	columns,
	differencesOnly,
	draftActions,
	open,
	onToggle,
}: {
	section: Section;
	columns: ServerColumn[];
	differencesOnly: boolean;
	draftActions: DraftActions;
	open: boolean;
	onToggle: (open: boolean) => void;
}) {
	const nameId = useId();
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
		>
			<summary className="list-none cursor-pointer px-3 py-2 bg-(--qbt-bg-secondary) rounded group-open:rounded-b-none">
				{/* Sticky, so the section name stays in view while the table scrolls sideways. */}
				<span className="sticky left-7 inline-flex items-center gap-2">
					<ChevronRight
						size={14}
						aria-hidden="true"
						className="shrink-0 transition-transform group-open:rotate-90 motion-reduce:transition-none"
					/>
					<span id={nameId} className="font-medium text-sm">
						{section.section}
					</span>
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
			{/* Separate borders: collapsed ones do not move with sticky cells. */}
			<table
				aria-labelledby={nameId}
				className="table-fixed w-full text-sm border-separate border-spacing-0"
			>
				<colgroup>
					<col style={{ width: `${SETTING_COLUMN_REM}rem` }} />
					{/* No width: the fixed table layout shares the rest equally among them. */}
					{columns.map((c) => (
						<col key={c.server} />
					))}
				</colgroup>
				{/* Sticky within its own table, so it leaves with the section. Above the sticky row names (z-10). */}
				<thead className="sticky top-0 z-20">
					<tr className="text-xs text-(--qbt-text-secondary)">
						<th
							scope="col"
							className="sticky left-0 z-10 border-b border-(--qbt-border) bg-(--qbt-bg-primary) px-3 py-1.5 text-left font-normal"
						>
							Setting
						</th>
						{columns.map((c) => (
							<ServerHeader
								key={c.server}
								column={c}
								draftActions={draftActions}
							/>
						))}
					</tr>
				</thead>
				<tbody>
					{rows.map((row) => (
						<SettingRow
							key={row.def.key}
							row={row}
							draftActions={draftActions}
						/>
					))}
				</tbody>
			</table>
		</details>
	);
}

function ServerHeader({
	column,
	draftActions,
}: {
	column: ServerColumn;
	draftActions: DraftActions;
}) {
	return (
		<th
			scope="col"
			className="border-b border-(--qbt-border) bg-(--qbt-bg-primary) px-3 py-1.5 text-left font-medium text-(--qbt-text-primary)"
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
				{draftActions.bulk && column.values !== null && (
					<button
						type="button"
						aria-label={`Copy ${column.server}'s values to…`}
						title="Copy this server's values to…"
						onClick={() => draftActions.copyFrom(column.server)}
						className={`${ICON_BUTTON} ms-auto font-normal text-(--qbt-text-secondary) hover:text-(--qbt-text-primary) hover:bg-(--qbt-bg-tertiary)`}
					>
						<Copy size={14} aria-hidden="true" />
					</button>
				)}
			</span>
		</th>
	);
}

function SettingRow({
	row,
	draftActions,
}: {
	row: Row;
	draftActions: DraftActions;
}) {
	return (
		<tr
			className={`*:border-(--qbt-border)/60 not-first:*:border-t ${row.differs ? "bg-amber-500/8" : ""}`}
		>
			{/* The sticky row header needs an opaque background to cover cells scrolling under it. */}
			<th
				scope="row"
				className={`sticky left-0 z-10 px-3 py-1.5 text-left font-normal ${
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
			{row.cells.map((cell) => {
				const draft = draftActions.drafts[cell.server]?.[row.def.key];
				return (
					<td
						key={cell.server}
						className={`group/cell px-3 py-1.5 break-words ${
							draft !== undefined
								? "bg-sky-500/15 shadow-[inset_0_0_0_1px_#0ea5e9]"
								: ""
						}`}
					>
						<EditableCell
							def={row.def}
							cell={cell}
							draft={draft}
							onSet={(value) =>
								draftActions.set(
									cell.server,
									row.def.key,
									value,
									cell.state === "value" ? cell.value : undefined,
								)
							}
							onUndo={() => draftActions.undo(cell.server, row.def.key)}
							onEveryServer={
								draftActions.bulk &&
								isCopyable(row.def) &&
								cell.state === "value"
									? (value) => draftActions.everyServer(row.def, value)
									: undefined
							}
						/>
					</td>
				);
			})}
		</tr>
	);
}

function CellValue({ def, cell }: { def: SettingDef; cell: Cell }) {
	switch (cell.state) {
		case "unavailable":
			return (
				<span className="text-(--qbt-text-secondary)">
					<span aria-hidden="true">—</span>
					<span className="sr-only">unavailable</span>
				</span>
			);
		case "unsupported":
			return (
				<span className="italic text-xs text-(--qbt-text-secondary)">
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
			const text = formatValue(def, cell.value);
			return (
				<span className={cell.differs ? "font-semibold text-amber-200" : ""}>
					{text === "" ? (
						<span className="italic text-(--qbt-text-secondary)">empty</span>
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

/** The page's Drafts and the actions on them, passed down to every cell. */
interface DraftActions {
	drafts: Drafts;
	set: (
		server: string,
		key: string,
		value: SettingValue,
		reported: SettingValue | undefined,
	) => void;
	undo: (server: string, key: string) => void;
	/** True when there are Servers to copy to, so the bulk actions are offered. */
	bulk: boolean;
	/** "Use this value on every server" for a row. */
	everyServer: (def: SettingDef, value: SettingValue) => void;
	/** Opens "copy this server's values to…" for a column. */
	copyFrom: (server: string) => void;
}

/**
 * A cell that edits in place. Booleans and enums change with one click;
 * numbers, text and the password open an input. A Draft shows its value with
 * an Undo. "Not supported" cells cannot be edited. onEveryServer, when given,
 * offers "use this value on every server".
 */
function EditableCell({
	def,
	cell,
	draft,
	onSet,
	onUndo,
	onEveryServer,
}: {
	def: SettingDef;
	cell: Cell;
	draft: SettingValue | undefined;
	onSet: (value: SettingValue) => void;
	onUndo: () => void;
	onEveryServer?: (value: SettingValue) => void;
}) {
	const [editing, setEditing] = useState(false);
	const root = useRef<HTMLSpanElement>(null);
	/**
	 * Runs an update that removes the focused element, then focuses the cell's
	 * control (always its first). flushSync, because that control may only exist
	 * once the update has rendered.
	 */
	const updateAndFocusControl = (update: () => void) => {
		flushSync(update);
		root.current?.querySelector<HTMLElement>("button, input")?.focus();
	};
	if (cell.state === "unsupported") return <CellValue def={def} cell={cell} />;

	const name = `${def.label} on ${cell.server}`;
	const reported = cell.state === "value" ? cell.value : undefined;
	const value = draft ?? reported;
	const { kind } = def;

	let control: React.ReactNode;
	if (kind.type === "bool" && value !== undefined) {
		control = (
			<label className="inline-flex items-center gap-2 cursor-pointer">
				<input
					type="checkbox"
					aria-label={name}
					checked={value === true}
					onChange={(e) => onSet(e.target.checked)}
					className="accent-(--qbt-accent)"
				/>
				<span aria-hidden="true">{formatValue(def, value)}</span>
			</label>
		);
	} else if (kind.type === "bool" || kind.type === "enum") {
		// A Listbox, not a <select>: closed, the cell holds only the current
		// value (or "—" when unknown), never every option's text.
		const options =
			kind.type === "enum"
				? kind.options
				: [
						{ value: true, label: "On" },
						{ value: false, label: "Off" },
					];
		control = (
			<Listbox
				as="div"
				value={value ?? null}
				onChange={(v) => v !== null && onSet(v)}
			>
				<ListboxButton
					// The name carries the value, which aria-label would otherwise hide.
					aria-label={`${name}: ${value === undefined ? "unknown" : formatValue(def, value)}`}
					// The max width adds back the -mx-1 margins: they shrink the parent
					// by 0.5rem, and max-w-full alone would squeeze the value to wrap.
					className="inline-flex max-w-[calc(100%+0.5rem)] items-center gap-1 rounded px-1 -mx-1 text-left hover:bg-(--qbt-bg-tertiary) data-open:bg-(--qbt-bg-tertiary)"
				>
					<DisplayValue def={def} cell={cell} draft={draft} />
					<ChevronDown
						size={12}
						aria-hidden="true"
						className="shrink-0 text-(--qbt-text-secondary)"
					/>
				</ListboxButton>
				<ListboxOptions
					anchor="bottom start"
					className="z-30 min-w-(--button-width) rounded border border-(--qbt-border) bg-(--qbt-bg-secondary) py-1 shadow-xl text-sm focus:outline-none"
				>
					{options.map((o) => (
						<ListboxOption
							key={String(o.value)}
							value={o.value}
							className="flex items-center gap-2 px-2 py-1 cursor-pointer data-focus:bg-(--qbt-bg-tertiary)"
						>
							<Check
								size={12}
								aria-hidden="true"
								className="invisible in-data-selected:visible"
							/>
							{o.label}
						</ListboxOption>
					))}
				</ListboxOptions>
			</Listbox>
		);
	} else if (editing) {
		control = (
			<CellInput
				def={def}
				name={name}
				initial={
					kind.type === "password" || value === undefined
						? ""
						: toInputValue(def, value)
				}
				onDone={(typed, endedBy) => {
					const end = () => {
						setEditing(false);
						if (typed === null) return;
						const next = fromInputValue(def, typed);
						if (next !== null) onSet(next);
					};
					// After a blur, focus is already where the user sent it.
					if (endedBy === "key") updateAndFocusControl(end);
					else end();
				}}
			/>
		);
	} else if (kind.type === "password") {
		// The password stays hidden; the button beside it sets a new one.
		control = (
			<span className="flex flex-wrap items-center gap-x-2">
				{draft !== undefined ? (
					<span>new password set</span>
				) : (
					<CellValue def={def} cell={cell} />
				)}
				<button
					type="button"
					aria-label={`Set new ${name}`}
					onClick={() => setEditing(true)}
					className="text-xs rounded px-1 text-(--qbt-accent) hover:bg-(--qbt-bg-tertiary)"
				>
					Set new password
				</button>
			</span>
		);
	} else {
		control = (
			<button
				type="button"
				aria-label={`Edit ${name}`}
				onClick={() => setEditing(true)}
				// The max width adds back the -mx-1 margins, as on the Listbox button.
				className="max-w-[calc(100%+0.5rem)] text-left rounded px-1 -mx-1 hover:bg-(--qbt-bg-tertiary) cursor-text"
			>
				<DisplayValue def={def} cell={cell} draft={draft} />
			</button>
		);
	}

	return (
		<span ref={root} className="flex items-center gap-1 min-w-0">
			<span className="min-w-0">{control}</span>
			{onEveryServer && value !== undefined && (
				// Shown on hover or focus, and always where there is no hover.
				<button
					type="button"
					aria-label={`Use ${formatValue(def, value)} on every server for ${def.label}`}
					title="Use this value on every server"
					onClick={() => onEveryServer(value)}
					className={`${ICON_BUTTON} ms-auto text-(--qbt-text-secondary) hover:text-(--qbt-text-primary) hover:bg-(--qbt-bg-tertiary) opacity-0 group-hover/cell:opacity-100 group-focus-within/cell:opacity-100 [@media(hover:none)]:opacity-100`}
				>
					<MoveHorizontal size={14} aria-hidden="true" />
				</button>
			)}
			{draft !== undefined && (
				<>
					<span className="sr-only"> (draft)</span>
					<button
						type="button"
						aria-label={`Undo ${name}`}
						title="Undo this Draft"
						onClick={() => updateAndFocusControl(onUndo)}
						className={`${ICON_BUTTON} text-sky-300 hover:bg-(--qbt-bg-tertiary) ${onEveryServer && value !== undefined ? "-ms-1" : "ms-auto"}`}
					>
						<Undo2 size={14} aria-hidden="true" />
					</button>
				</>
			)}
		</span>
	);
}

/** How an edit ended: by Enter or Esc ("key"), or by leaving the field ("blur"). */
type EndedBy = "key" | "blur";

/** How long an error waits, so its announcement does not talk over the next field's. */
const ANNOUNCE_DELAY_MS = 500;

/**
 * The input a number, text or password cell opens. Enter or leaving the field
 * keeps the value; Esc, or leaving it untouched, cancels (typed is null). An
 * invalid value keeps the input open with an error, until it is valid or
 * cancelled.
 */
function CellInput({
	def,
	name,
	initial,
	onDone,
}: {
	def: SettingDef;
	name: string;
	initial: string;
	onDone: (typed: string | null, endedBy: EndedBy) => void;
}) {
	const [typed, setTyped] = useState(initial);
	const input = useRef<HTMLInputElement>(null);
	// Leaving the field after Enter or Esc must not end the edit a second time.
	const done = useRef(false);
	// Set by every edit, also one that leaves `typed` as it was: a number input
	// reports text that is not a number as "".
	const touched = useRef(false);
	// A new object for each refused attempt, so that each one is announced.
	const [error, setError] = useState<{ message: string } | null>(null);
	const [announcement, setAnnouncement] = useState("");
	const errorId = useId();
	const afterMousePress = useAfterMousePress();
	const finish = (value: string | null, endedBy: EndedBy) => {
		if (done.current) return;
		const message = value === null ? null : inputError(def, value);
		if (message !== null) {
			if (endedBy === "key") setError({ message });
			// The error makes the row taller, which would move a control below it
			// from under the mouse and lose the click that left the field.
			else if (!error) afterMousePress(() => setError({ message }));
			return;
		}
		done.current = true;
		onDone(value, endedBy);
	};
	useEffect(() => input.current?.focus(), []);
	useEffect(() => {
		setAnnouncement("");
		if (!error) return;
		const timer = setTimeout(
			() => setAnnouncement(`${name}: Error: ${error.message}`),
			ANNOUNCE_DELAY_MS,
		);
		return () => clearTimeout(timer);
	}, [error, name]);
	const type =
		def.kind.type === "password"
			? "password"
			: def.kind.type === "number"
				? "number"
				: "text";
	return (
		<form
			// The browser's own validation would refuse on Enter what blur accepts.
			noValidate
			onSubmit={(e) => {
				e.preventDefault();
				finish(typed, "key");
			}}
		>
			<input
				ref={input}
				type={type}
				step={type === "number" ? "any" : undefined}
				aria-label={name}
				aria-invalid={error ? true : undefined}
				aria-describedby={error ? errorId : undefined}
				value={typed}
				onInput={() => {
					touched.current = true;
				}}
				onChange={(e) => {
					setTyped(e.target.value);
					if (inputError(def, e.target.value) === null) setError(null);
				}}
				onBlur={() => finish(touched.current || error ? typed : null, "blur")}
				onKeyDown={(e) => {
					if (e.key === "Escape") {
						e.preventDefault();
						finish(null, "key");
					}
				}}
				autoComplete={type === "password" ? "new-password" : "off"}
				spellCheck={false}
				autoCorrect="off"
				autoCapitalize="none"
				className="w-full rounded border border-(--qbt-input-border) aria-invalid:border-red-400 bg-(--qbt-bg-secondary) px-1 py-0.5"
			/>
			{error && (
				// As wide as the input, however long the message is.
				<p
					id={errorId}
					className="mt-1 flex w-0 min-w-full items-start gap-1 text-xs text-red-300"
				>
					<AlertCircle
						size={12}
						aria-hidden="true"
						className="mt-0.5 shrink-0"
					/>
					<span>
						<span className="sr-only">Error: </span>
						{error.message}
					</span>
				</p>
			)}
			{/* Always present: a live region is only announced when its text changes. */}
			<span aria-live="polite" className="sr-only">
				{announcement}
			</span>
		</form>
	);
}

/**
 * Returns a function that runs a callback now, or, while a mouse button is
 * held down, once it is released and its click has been delivered.
 */
function useAfterMousePress(): (callback: () => void) => void {
	const pressed = useRef(false);
	const waiting = useRef<(() => void) | null>(null);
	useEffect(() => {
		const press = () => {
			pressed.current = true;
		};
		const release = () => {
			pressed.current = false;
			// The click event follows the release in the same task.
			if (waiting.current) setTimeout(waiting.current);
			waiting.current = null;
		};
		document.addEventListener("mousedown", press, true);
		document.addEventListener("mouseup", release, true);
		// A drag ends without a mouseup.
		document.addEventListener("dragend", release, true);
		return () => {
			document.removeEventListener("mousedown", press, true);
			document.removeEventListener("mouseup", release, true);
			document.removeEventListener("dragend", release, true);
		};
	}, []);
	return (callback) => {
		if (pressed.current) waiting.current = callback;
		else callback();
	};
}

/** A cell's value as shown: the Draft when there is one, else the Reported value (or the cell's state). */
function DisplayValue({
	def,
	cell,
	draft,
}: {
	def: SettingDef;
	cell: Cell;
	draft: SettingValue | undefined;
}) {
	if (draft === undefined) return <CellValue def={def} cell={cell} />;
	return (
		<CellValue
			def={def}
			cell={{
				server: cell.server,
				state: "value",
				value: draft,
				differs: false,
			}}
		/>
	);
}
