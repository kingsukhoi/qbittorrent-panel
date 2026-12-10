import { describe, expect, it } from "vitest";
import { unavailableServers } from "./useTorrents";

describe("unavailableServers", () => {
	it("keeps only errors that name a server", () => {
		expect(
			unavailableServers([
				{
					message: "server http://nas:8080 unavailable: connection refused",
					extensions: { server: "http://nas:8080" },
				},
				{ message: "something else" },
			]),
		).toEqual([
			{
				Server: "http://nas:8080",
				Message: "server http://nas:8080 unavailable: connection refused",
			},
		]);
	});
});
