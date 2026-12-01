import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { graphqlClient } from "../lib/graphqlClient";
import {
	ADD_RSS_FEED,
	GET_RSS_FEEDS,
	GET_RSS_MATCHING_ARTICLES,
	GET_RSS_RULES,
	GET_RSS_SETTINGS,
	MARK_RSS_READ,
	REFRESH_RSS_FEED,
	REMOVE_RSS_FEED,
	REMOVE_RSS_RULE,
	SET_RSS_RULE,
	SET_RSS_SETTINGS,
} from "../queries";
import type {
	RssFeed,
	RssMatch,
	RssRule,
	RssRuleInput,
	RssSettings,
} from "../types";

export function useRssSettings() {
	return useQuery({
		queryKey: ["rss-settings"],
		queryFn: ({ signal }) =>
			graphqlClient.request<{ RssSettings: RssSettings[] }>(
				GET_RSS_SETTINGS,
				undefined,
				signal,
			),
	});
}

export function useRssFeeds(server: string | null) {
	return useQuery({
		queryKey: ["rss-feeds", server],
		queryFn: ({ signal }) =>
			graphqlClient.request<{ RssFeeds: RssFeed[] }>(
				GET_RSS_FEEDS,
				{
					servers: server ? [server] : undefined,
				},
				signal,
			),
		enabled: !!server,
		refetchInterval: 10000,
	});
}

export function useRssRules(server: string | null) {
	return useQuery({
		queryKey: ["rss-rules", server],
		queryFn: ({ signal }) =>
			graphqlClient.request<{ RssRules: RssRule[] }>(
				GET_RSS_RULES,
				{
					servers: server ? [server] : undefined,
				},
				signal,
			),
		enabled: !!server,
	});
}

export function useRssMatchingArticles(
	server: string | null,
	ruleName: string | null,
) {
	return useQuery({
		queryKey: ["rss-matching", server, ruleName],
		queryFn: ({ signal }) =>
			graphqlClient.request<{ RssMatchingArticles: RssMatch[] }>(
				GET_RSS_MATCHING_ARTICLES,
				{ server, ruleName },
				signal,
			),
		enabled: !!server && !!ruleName,
	});
}

function useRssMutation<TVars extends object>(
	document: string,
	invalidate: string[],
) {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (vars: TVars) =>
			graphqlClient.request(document, vars as Record<string, unknown>),
		onSuccess: () => {
			for (const key of invalidate) {
				queryClient.invalidateQueries({ queryKey: [key] });
			}
		},
	});
}

export const useAddRssFeed = () =>
	useRssMutation<{ server: string; url: string; path?: string }>(ADD_RSS_FEED, [
		"rss-feeds",
	]);

export const useRemoveRssFeed = () =>
	useRssMutation<{ server: string; path: string }>(REMOVE_RSS_FEED, [
		"rss-feeds",
	]);

export const useRefreshRssFeed = () =>
	useRssMutation<{ server: string; path: string }>(REFRESH_RSS_FEED, [
		"rss-feeds",
	]);

export const useMarkRssRead = () =>
	useRssMutation<{ server: string; path: string; articleId?: string }>(
		MARK_RSS_READ,
		["rss-feeds"],
	);

export const useSetRssRule = () =>
	useRssMutation<{ server: string; name: string; rule: RssRuleInput }>(
		SET_RSS_RULE,
		["rss-rules", "rss-matching"],
	);

export const useRemoveRssRule = () =>
	useRssMutation<{ server: string; name: string }>(REMOVE_RSS_RULE, [
		"rss-rules",
	]);

export const useSetRssSettings = () =>
	useRssMutation<{
		server: string;
		processingEnabled?: boolean;
		autoDownloadingEnabled?: boolean;
		refreshIntervalMinutes?: number;
	}>(SET_RSS_SETTINGS, ["rss-settings"]);
