import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";
import { type GraphQLErrorEntry, graphqlClient } from "../lib/graphqlClient";
import {
	CONNECTION_SETTINGS,
	graphqlField,
	type ServerColumn,
	type ServerPlan,
	type ServerValues,
	type SettingValue,
	toServerValues,
	type WriteOutcome,
} from "../lib/serverSettings";
import { GET_SERVER_SETTINGS, SET_SERVER_SETTINGS } from "../queries";
import { unavailableServers } from "./useTorrents";

type ServerSettingsEntry = { Server: string } & Record<
	string,
	SettingValue | null
>;

const QUERY_KEY = ["server-settings"];

async function readServerSettings(
	servers: string[] | undefined,
	signal?: AbortSignal,
): Promise<{ entries: ServerSettingsEntry[]; errors: GraphQLErrorEntry[] }> {
	const { data, errors } = await graphqlClient.requestPartial<{
		ServerSettings: ServerSettingsEntry[];
	}>(GET_SERVER_SETTINGS, servers ? { servers } : undefined, signal);
	return { entries: data.ServerSettings, errors };
}

/**
 * Every Server's settings as table columns, sorted by base URL. An Unavailable
 * server is a column with null values.
 */
export function useServerSettings() {
	return useQuery({
		queryKey: QUERY_KEY,
		queryFn: async ({ signal }): Promise<ServerColumn[]> => {
			const { entries, errors } = await readServerSettings(undefined, signal);
			const columns: ServerColumn[] = [
				...entries.map((entry) => ({
					server: entry.Server,
					values: toServerValues(CONNECTION_SETTINGS, entry),
				})),
				...unavailableServers(errors).map((u) => ({
					server: u.Server,
					values: null,
				})),
			];
			return columns.sort((a, b) => a.server.localeCompare(b.server));
		},
	});
}

/** A Server's write, with the error message when it failed. */
export type ServerWrite = WriteOutcome & { error?: string };

/**
 * Writing and re-reading one Server at a time. A successful re-read replaces
 * that Server's column, so the table shows its Reported values.
 */
export function useApplyServerSettings() {
	const queryClient = useQueryClient();

	/** Reads one Server again; null when that fails. */
	const reread = useCallback(
		async (server: string): Promise<ServerValues | null> => {
			try {
				const { entries } = await readServerSettings([server]);
				const entry = entries.find((e) => e.Server === server);
				if (!entry) return null;
				const values = toServerValues(CONNECTION_SETTINGS, entry);
				queryClient.setQueryData<ServerColumn[]>(QUERY_KEY, (columns) =>
					columns?.map((c) => (c.server === server ? { server, values } : c)),
				);
				return values;
			} catch {
				return null;
			}
		},
		[queryClient],
	);

	/** Sends one Server its patch, then reads it again. */
	const write = useCallback(
		async (plan: ServerPlan): Promise<ServerWrite> => {
			const settings = Object.fromEntries(
				Object.entries(plan.patch).map(([key, value]) => [
					graphqlField(key),
					value,
				]),
			);
			try {
				await graphqlClient.request(SET_SERVER_SETTINGS, {
					server: plan.server,
					settings,
				});
			} catch (err) {
				return {
					written: false,
					error: err instanceof Error ? err.message : String(err),
				};
			}
			return { written: true, reported: await reread(plan.server) };
		},
		[reread],
	);

	return { write, reread };
}
