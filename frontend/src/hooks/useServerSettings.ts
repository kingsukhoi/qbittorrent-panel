import { useQuery } from "@tanstack/react-query";
import { graphqlClient } from "../lib/graphqlClient";
import {
	CONNECTION_SETTINGS,
	type ServerColumn,
	type SettingValue,
	toServerValues,
} from "../lib/serverSettings";
import { GET_SERVER_SETTINGS } from "../queries";
import { unavailableServers } from "./useTorrents";

type ServerSettingsEntry = { Server: string } & Record<
	string,
	SettingValue | null
>;

/**
 * Every Server's settings as table columns, sorted by base URL. An Unavailable
 * server is a column with null values.
 */
export function useServerSettings() {
	return useQuery({
		queryKey: ["server-settings"],
		queryFn: async ({ signal }): Promise<ServerColumn[]> => {
			const { data, errors } = await graphqlClient.requestPartial<{
				ServerSettings: ServerSettingsEntry[];
			}>(GET_SERVER_SETTINGS, undefined, signal);
			const columns: ServerColumn[] = [
				...data.ServerSettings.map((entry) => ({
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
