import { Search } from "lucide-react";
import { useEffect, useId, useState } from "react";

const SEARCH_DEBOUNCE_MS = 250;

export default function TorrentSearchField({
	value,
	onChange,
}: {
	value: string;
	onChange: (query: string) => void;
}) {
	// Rendered in both the desktop sidebar and the mobile drawer, so the id
	// must be unique per instance.
	const id = useId();
	// Local draft so typing stays responsive; the URL is updated after a pause.
	const [draft, setDraft] = useState(value);
	const [synced, setSynced] = useState(value);
	if (value !== synced) {
		// URL changed from outside (back/forward, link, Clear filters) — adopt it.
		setSynced(value);
		setDraft(value);
	}

	useEffect(() => {
		if (draft === synced) return;
		const timeout = setTimeout(() => {
			setSynced(draft);
			onChange(draft);
		}, SEARCH_DEBOUNCE_MS);
		return () => clearTimeout(timeout);
	}, [draft, synced, onChange]);

	return (
		<div className="mb-3">
			<label
				htmlFor={id}
				className="block px-1 mb-1 text-xs font-semibold uppercase tracking-wide text-[var(--qbt-text-secondary)]"
			>
				Search torrents
			</label>
			<div className="relative">
				<Search
					size={16}
					aria-hidden="true"
					className="absolute left-2 top-1/2 -translate-y-1/2 text-[var(--qbt-text-secondary)]"
				/>
				<input
					id={id}
					type="search"
					placeholder="Name, hash, path…"
					value={draft}
					onChange={(e) => setDraft(e.target.value)}
					enterKeyHint="search"
					autoCorrect="off"
					autoCapitalize="none"
					spellCheck={false}
					className="w-full pl-8 pr-3 py-1.5 bg-[var(--qbt-bg-primary)] border border-[var(--qbt-border)] rounded text-base md:text-sm text-[var(--qbt-text-primary)] placeholder:text-[var(--qbt-text-secondary)] focus:border-[var(--qbt-accent)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--qbt-accent)] transition-colors"
				/>
			</div>
		</div>
	);
}
