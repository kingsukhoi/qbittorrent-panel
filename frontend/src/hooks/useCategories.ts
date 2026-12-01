import { useQuery } from "@tanstack/react-query";
import { graphqlClient } from "../lib/graphqlClient";
import { GET_CATEGORIES } from "../queries";
import type { Category } from "../types";

export function useCategories() {
	return useQuery({
		queryKey: ["categories"],
		queryFn: ({ signal }) =>
			graphqlClient.request<{ Categories: Category[] }>(
				GET_CATEGORIES,
				undefined,
				signal,
			),
		refetchInterval: 5000,
	});
}
