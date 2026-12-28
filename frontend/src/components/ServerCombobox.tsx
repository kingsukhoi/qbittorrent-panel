import {
	Combobox,
	ComboboxButton,
	ComboboxInput,
	ComboboxOption,
	ComboboxOptions,
} from "@headlessui/react";
import { Check, ChevronDown } from "lucide-react";
import { type Ref, useId, useState } from "react";
import { useServers } from "../hooks/useServers";
import { showAsPopover } from "../lib/popover";

interface ServerComboboxProps {
	value: string;
	onChange: (server: string) => void;
	/** Set when the form was submitted without a server. */
	invalid: boolean;
	inputRef?: Ref<HTMLInputElement>;
}

/**
 * Required server picker for a new category, with each server's torrent
 * count. It is not a native select, so the form checks it on submit: pass
 * `invalid` and focus `inputRef` when no server is chosen.
 */
export default function ServerCombobox({
	value,
	onChange,
	invalid,
	inputRef,
}: ServerComboboxProps) {
	const id = useId();
	const errorId = `${id}-error`;
	// Both modals that use this can be in the DOM at once, so the anchor
	// name must be unique per instance. useId() output may hold characters
	// that are not valid in a CSS dashed ident.
	const anchorName = `--server-${id.replace(/[^\w-]/g, "")}`;
	const [search, setSearch] = useState("");
	const { servers, counts } = useServers();

	const filtered = servers.filter((s) =>
		s.toLowerCase().includes(search.toLowerCase()),
	);

	return (
		<div>
			<label
				htmlFor={id}
				className="block text-sm font-medium text-[var(--qbt-text-primary)] mb-1"
			>
				Server <span className="text-red-400">*</span>
			</label>
			<Combobox
				as="div"
				value={value}
				onChange={(val) => onChange(val ?? "")}
				onClose={() => setSearch("")}
				immediate
			>
				<div className="relative" style={{ anchorName }}>
					<ComboboxInput
						ref={inputRef}
						id={id}
						aria-invalid={invalid}
						aria-describedby={invalid ? errorId : undefined}
						displayValue={(val: string) =>
							val ? `${val} (${counts.get(val) ?? 0})` : ""
						}
						onChange={(e) => setSearch(e.target.value)}
						placeholder="Select server"
						className="w-full px-3 py-2 pr-10 bg-[var(--qbt-bg-primary)] border border-[var(--qbt-border)] rounded text-[var(--qbt-text-primary)] placeholder:text-[var(--qbt-text-secondary)] focus:border-[var(--qbt-accent)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--qbt-accent)] transition-colors"
					/>
					<ComboboxButton className="group absolute inset-y-0 right-0 flex items-center px-2">
						<ChevronDown
							size={20}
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
					className="anchored-popover bg-[var(--qbt-bg-secondary)] border border-[var(--qbt-border)] rounded-lg shadow-xl max-h-56 overflow-y-auto empty:invisible transition duration-100 ease-in data-[leave]:opacity-0"
				>
					{filtered.length > 0 ? (
						filtered.map((s) => (
							<ComboboxOption
								key={s}
								value={s}
								className="group px-3 py-2 flex items-center justify-between gap-2 cursor-pointer data-[focus]:bg-[var(--qbt-bg-tertiary)]"
							>
								<span className="text-[var(--qbt-text-primary)]">{s}</span>
								<span className="flex items-center gap-2 text-[var(--qbt-text-secondary)] text-xs">
									{counts.get(s)} torrents
									<Check
										size={16}
										className="text-[var(--qbt-accent)] invisible group-data-[selected]:visible"
									/>
								</span>
							</ComboboxOption>
						))
					) : (
						<div className="px-3 py-4 text-center text-[var(--qbt-text-secondary)] text-sm">
							No servers found
						</div>
					)}
				</ComboboxOptions>
			</Combobox>
			{invalid && (
				<p id={errorId} role="alert" className="mt-1 text-sm text-red-400">
					Error: select a server.
				</p>
			)}
		</div>
	);
}
