import { useId, useMemo, useState } from "react";
import {
	Combobox,
	ComboboxButton,
	ComboboxInput,
	ComboboxOption,
	ComboboxOptions,
	Field,
	Label,
} from "@headlessui/react";
import { AlertTriangle, Check, ChevronDown, Plus } from "lucide-react";
import { showAsPopover } from "../lib/popover";

export interface FilterOption {
	value: string;
	label: string;
	count: number;
	/** Shown with a warning icon and no count, e.g. an unavailable server. */
	warning?: boolean;
}

const optionClass =
	"group flex items-center gap-2 px-3 py-2 min-h-11 md:min-h-0 md:py-1.5 text-sm cursor-pointer select-none text-[var(--qbt-text-primary)] data-[focus]:bg-[var(--qbt-bg-tertiary)] data-[selected]:text-[var(--qbt-accent)]";

export default function FilterCombobox({
	label,
	icon,
	value,
	options,
	allCount,
	onChange,
	onAdd,
}: {
	label: string;
	icon: React.ReactNode;
	value: string | null;
	options: FilterOption[];
	allCount: number;
	onChange: (value: string | null) => void;
	onAdd?: () => void;
}) {
	const [query, setQuery] = useState("");
	// Rendered in both the desktop sidebar and the mobile drawer, so the anchor
	// name must be unique per instance. useId() output may hold characters
	// that are not valid in a CSS ident.
	const anchorName = `--filter-${useId().replace(/[^\w-]/g, "")}`;

	const labelByValue = useMemo(
		() => new Map(options.map((o) => [o.value, o.label])),
		[options],
	);

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		if (!q) return options;
		return options.filter((o) => o.label.toLowerCase().includes(q));
	}, [options, query]);

	return (
		<Field className="mt-3 first:mt-0">
			<div className="flex items-center justify-between px-1 mb-1">
				<Label className="text-xs font-semibold uppercase tracking-wide text-[var(--qbt-text-secondary)]">
					{label}
				</Label>
				{onAdd && (
					<button
						type="button"
						onClick={onAdd}
						className="p-1 rounded hover:bg-[var(--qbt-bg-tertiary)] text-[var(--qbt-text-secondary)] hover:text-[var(--qbt-text-primary)] transition-colors"
						aria-label={`Add ${label.toLowerCase().replace(/s$/, "")}`}
					>
						<Plus size={14} />
					</button>
				)}
			</div>
			<Combobox
				as="div"
				value={value}
				onChange={onChange}
				onClose={() => setQuery("")}
				immediate
			>
				<div className="relative" style={{ anchorName }}>
					<span
						className={`pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2 ${
							value === null
								? "text-[var(--qbt-text-secondary)]"
								: "text-[var(--qbt-accent)]"
						}`}
						aria-hidden="true"
					>
						{icon}
					</span>
					<ComboboxInput
						displayValue={(v: string | null) =>
							v === null ? "" : (labelByValue.get(v) ?? v)
						}
						onChange={(e) => setQuery(e.target.value)}
						placeholder={`All (${allCount})`}
						autoComplete="off"
						autoCorrect="off"
						autoCapitalize="none"
						spellCheck={false}
						enterKeyHint="done"
						className="w-full pl-8 pr-8 py-2 md:py-1.5 text-base md:text-sm bg-[var(--qbt-bg-primary)] border border-[var(--qbt-border)] rounded text-[var(--qbt-text-primary)] placeholder:text-[var(--qbt-text-secondary)] focus:border-[var(--qbt-accent)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--qbt-accent)] transition-colors truncate"
					/>
					<ComboboxButton
						className="group absolute inset-y-0 right-0 flex items-center px-2"
						aria-label={`Show ${label.toLowerCase()}`}
					>
						<ChevronDown
							size={16}
							className="text-[var(--qbt-text-secondary)] transition-transform group-data-[open]:rotate-180"
						/>
					</ComboboxButton>
				</div>
				<ComboboxOptions
					ref={showAsPopover}
					popover="manual"
					modal={false}
					transition
					style={{ positionAnchor: anchorName }}
					className="anchored-popover min-w-48 max-h-72 bg-[var(--qbt-bg-secondary)] border border-[var(--qbt-border)] rounded-lg shadow-xl overflow-y-auto overscroll-contain py-1 transition duration-100 ease-in data-[leave]:opacity-0"
				>
					{!query.trim() && (
						<ComboboxOption value={null} className={optionClass}>
							<span className="flex-1 truncate">All</span>
							<span className="text-xs text-[var(--qbt-text-secondary)] tabular-nums">
								{allCount}
							</span>
							<Check
								size={16}
								className="flex-shrink-0 invisible group-data-[selected]:visible"
								aria-hidden="true"
							/>
						</ComboboxOption>
					)}
					{filtered.map((option) => (
						<ComboboxOption
							key={option.value}
							value={option.value}
							className={optionClass}
						>
							{option.warning && (
								<AlertTriangle
									size={14}
									className="flex-shrink-0 text-yellow-400"
									aria-hidden="true"
								/>
							)}
							<span className="flex-1 truncate" title={option.label}>
								{option.label}
							</span>
							{option.warning ? (
								<span className="text-xs text-[var(--qbt-text-secondary)]">
									<span aria-hidden="true">—</span>
									<span className="sr-only">unavailable</span>
								</span>
							) : (
								<span className="text-xs text-[var(--qbt-text-secondary)] tabular-nums">
									{option.count}
								</span>
							)}
							<Check
								size={16}
								className="flex-shrink-0 invisible group-data-[selected]:visible"
								aria-hidden="true"
							/>
						</ComboboxOption>
					))}
					{query.trim() && filtered.length === 0 && (
						<div
							role="status"
							className="px-3 py-3 text-center text-sm text-[var(--qbt-text-secondary)]"
						>
							No matches
						</div>
					)}
				</ComboboxOptions>
			</Combobox>
		</Field>
	);
}
