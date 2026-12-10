import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { type GraphQLErrorEntry, graphqlClient } from "../lib/graphqlClient";
import { GET_TORRENTS } from "../queries";
import type { Torrent, UnavailableServer } from "../types";

interface TorrentsVariables {
	categories?: string[];
	servers?: string[];
}

/** Picks out the per-server errors of a partial Torrents response. */
export function unavailableServers(
	errors: GraphQLErrorEntry[],
): UnavailableServer[] {
	return errors.flatMap((e) =>
		e.extensions?.server
			? [{ Server: e.extensions.server, Message: e.message }]
			: [],
	);
}

export function useTorrents(variables?: TorrentsVariables) {
	return useQuery({
		queryKey: ["torrents", variables ?? {}],
		queryFn: async ({ signal }) => {
			const { data, errors } = await graphqlClient.requestPartial<{
				Torrents: Torrent[];
			}>(GET_TORRENTS, variables as Record<string, unknown>, signal);
			return {
				Torrents: data.Torrents,
				UnavailableServers: unavailableServers(errors),
			};
		},
		refetchInterval: 2000,
		// Keep showing the old rows while a filter change fetches new ones.
		placeholderData: keepPreviousData,
	});
}
