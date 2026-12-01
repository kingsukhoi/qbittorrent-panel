import { getApiUrl } from "./api";

export class GraphQLError extends Error {
	constructor(public errors: { message: string }[]) {
		super(errors.map((e) => e.message).join("; "));
		this.name = "GraphQLError";
	}
}

async function request<T = unknown>(
	query: string,
	variables?: Record<string, unknown>,
	signal?: AbortSignal,
): Promise<T> {
	const res = await fetch(getApiUrl("/query"), {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ query, variables }),
		signal,
	});

	let json: { data?: T; errors?: { message: string }[] };
	try {
		json = await res.json();
	} catch {
		throw new Error(`GraphQL request failed: HTTP ${res.status}`);
	}

	if (json.errors?.length) throw new GraphQLError(json.errors);
	if (!res.ok) throw new Error(`GraphQL request failed: HTTP ${res.status}`);
	return json.data as T;
}

export const graphqlClient = { request };
