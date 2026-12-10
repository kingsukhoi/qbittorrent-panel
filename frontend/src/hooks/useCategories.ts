import { useQuery } from "@tanstack/react-query";
import { graphqlClient } from "../lib/graphqlClient";
import { GET_CATEGORIES } from "../queries";
import type { Category } from "../types";

export function useCategories() {
	return useQuery({
		queryKey: ["categories"],
		// Categories from the servers that responded. Unavailable servers are shown from useTorrents instead.
		queryFn: async ({ signal }) => {
			const { data } = await graphqlClient.requestPartial<{
				Categories: Category[];
			}>(GET_CATEGORIES, undefined, signal);
			return data;
		},
		refetchInterval: 5000,
	});
}
