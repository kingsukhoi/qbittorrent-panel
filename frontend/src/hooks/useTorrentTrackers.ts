import { useQuery } from "@tanstack/react-query";
import { graphqlClient } from "../lib/graphqlClient";
import { GET_TORRENT_TRACKERS } from "../queries";
import type { Torrent } from "../types";

export function useTorrentTrackers(
	infoHashV1: string | undefined,
	enabled: boolean,
) {
	return useQuery({
		queryKey: ["torrent-trackers", infoHashV1],
		// Partial: an unavailable server must not hide the details a working server returned.
		queryFn: async ({ signal }) => {
			const { data } = await graphqlClient.requestPartial<{
				Torrent: Torrent[];
			}>(GET_TORRENT_TRACKERS, { infoHashV1 }, signal);
			return data;
		},
		enabled: enabled && !!infoHashV1,
	});
}
