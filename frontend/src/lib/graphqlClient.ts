import { getApiUrl } from "./api";

export interface GraphQLErrorEntry {
	message: string;
	extensions?: { server?: string };
}

export class GraphQLError extends Error {
	constructor(public errors: GraphQLErrorEntry[]) {
		super(errors.map((e) => e.message).join("; "));
		this.name = "GraphQLError";
	}
}

interface GraphQLResponse<T> {
	data?: T | null;
	errors?: GraphQLErrorEntry[];
}

async function send<T>(
	query: string,
	variables?: Record<string, unknown>,
	signal?: AbortSignal,
): Promise<{ res: Response; json: GraphQLResponse<T> }> {
	const res = await fetch(getApiUrl("/query"), {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ query, variables }),
		signal,
	});

	try {
		return { res, json: await res.json() };
	} catch {
		throw new Error(`GraphQL request failed: HTTP ${res.status}`);
	}
}

/** Sends a GraphQL request and throws if the response carries any error. */
async function request<T = unknown>(
	query: string,
	variables?: Record<string, unknown>,
	signal?: AbortSignal,
): Promise<T> {
	const { res, json } = await send<T>(query, variables, signal);

	if (json.errors?.length) throw new GraphQLError(json.errors);
	if (!res.ok) throw new Error(`GraphQL request failed: HTTP ${res.status}`);
	return json.data as T;
}

/**
 * Sends a GraphQL request that may return a partial result: data from the servers that responded, plus one error per
 * unavailable server. Throws only when there is no data at all.
 * See docs/adr/0001-partial-graphql-errors-for-unavailable-servers.md.
 */
async function requestPartial<T = unknown>(
	query: string,
	variables?: Record<string, unknown>,
	signal?: AbortSignal,
): Promise<{ data: T; errors: GraphQLErrorEntry[] }> {
	const { res, json } = await send<T>(query, variables, signal);
	const errors = json.errors ?? [];

	if (json.data == null) {
		if (errors.length) throw new GraphQLError(errors);
		throw new Error(`GraphQL request failed: HTTP ${res.status}`);
	}
	if (!res.ok) throw new Error(`GraphQL request failed: HTTP ${res.status}`);
	return { data: json.data, errors };
}

export const graphqlClient = { request, requestPartial };
