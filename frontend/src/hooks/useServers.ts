import { useCategories } from "./useCategories";
import { useTorrents } from "./useTorrents";

/**
 * The servers a category can be created on, with how many torrents each holds.
 *
 * No query lists the servers, so they come from the torrents and the
 * categories that the servers report. A server with neither is not listed.
 */
export function useServers() {
	const { data: torrentsData } = useTorrents();
	const { data: categoriesData } = useCategories();

	const counts = new Map<string, number>();
	for (const c of categoriesData?.Categories ?? []) {
		for (const s of c.Servers) if (!counts.has(s)) counts.set(s, 0);
	}
	for (const t of torrentsData?.Torrents ?? []) {
		if (t.Server) counts.set(t.Server, (counts.get(t.Server) ?? 0) + 1);
	}

	return { servers: [...counts.keys()].sort(), counts };
}
