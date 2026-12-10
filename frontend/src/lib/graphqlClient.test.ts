import { afterEach, describe, expect, it, vi } from "vitest";
import { GraphQLError, graphqlClient } from "./graphqlClient";

vi.mock("./api", () => ({ getApiUrl: (path: string) => `http://test${path}` }));

function respondWith(body: unknown, status = 200) {
	vi.stubGlobal(
		"fetch",
		vi.fn(async () => new Response(JSON.stringify(body), { status })),
	);
}

afterEach(() => {
	vi.unstubAllGlobals();
});

const serverError = {
	message: "server http://nas:8080 unavailable: connection refused",
	extensions: { server: "http://nas:8080" },
};

describe("request", () => {
	it("throws when the response has errors, even with data", async () => {
		respondWith({ data: { Torrents: [] }, errors: [serverError] });
		await expect(graphqlClient.request("query")).rejects.toBeInstanceOf(
			GraphQLError,
		);
	});
});

describe("requestPartial", () => {
	it("returns data and errors when some servers are unavailable", async () => {
		respondWith({ data: { Torrents: [{ Name: "a" }] }, errors: [serverError] });

		const result = await graphqlClient.requestPartial<{
			Torrents: { Name: string }[];
		}>("query");

		expect(result.data.Torrents).toEqual([{ Name: "a" }]);
		expect(result.errors).toEqual([serverError]);
	});

	it("returns no errors for a clean response", async () => {
		respondWith({ data: { Torrents: [] } });

		const result = await graphqlClient.requestPartial("query");

		expect(result.errors).toEqual([]);
	});

	it("throws when data is null, so every server unavailable is a failure", async () => {
		respondWith({
			data: null,
			errors: [{ message: "all servers unavailable: ..." }],
		});

		await expect(graphqlClient.requestPartial("query")).rejects.toBeInstanceOf(
			GraphQLError,
		);
	});

	it("throws on a non-JSON HTTP failure", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn(async () => new Response("Bad Gateway", { status: 502 })),
		);

		await expect(graphqlClient.requestPartial("query")).rejects.toThrow(
			"HTTP 502",
		);
	});
});
