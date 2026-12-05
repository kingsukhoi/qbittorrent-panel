import { createContext, useContext } from "react";
import type { Torrent } from "./types";

interface LayoutContextValue {
	sortResetKey: number;
	onSelectionChange: (torrents: Torrent[]) => void;
}

export const LayoutContext = createContext<LayoutContextValue | null>(null);

export function useLayout() {
	const ctx = useContext(LayoutContext);
	if (!ctx) {
		throw new Error("useLayout must be used inside LayoutContext");
	}
	return ctx;
}
