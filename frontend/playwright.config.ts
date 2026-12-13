import { defineConfig, devices } from "@playwright/test";

// E2E tests run against the stack of `make e2e-up` (see e2e/scripts/stack.sh).
// No webServer: the stack owns the panel and the qBittorrent containers.
export const PANEL_URL = process.env.E2E_PANEL_URL ?? "http://localhost:18080";

export default defineConfig({
	testDir: "./e2e/specs",
	outputDir: "./e2e/test-results",
	retries: 0,
	// Tests share one stack; support/test.ts serializes them with a lock, so
	// extra workers only wait.
	workers: 1,
	reporter: [["list"], ["html", { outputFolder: "e2e/playwright-report", open: "never" }]],
	use: {
		baseURL: PANEL_URL,
		trace: "retain-on-failure",
	},
	// Firefox first: it is the primary browser (see AGENTS.md).
	projects: [
		{ name: "firefox", use: { ...devices["Desktop Firefox"] } },
		{ name: "chromium", use: { ...devices["Desktop Chrome"] } },
	],
});
