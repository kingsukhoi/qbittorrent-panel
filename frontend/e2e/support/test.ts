import { test as caseTest } from "./case-steps";
import { setStubMode } from "./servers";
import { acquireStackLock } from "./stack-lock";

export { action, verify, watchAppearance } from "./case-steps";

/**
 * The `test` of every e2e spec: case-steps' `test` plus an automatic fixture
 * that holds the stack lock for the whole test, so tests in parallel workers
 * or runs never clear or seed the Servers at the same time. It also puts the
 * stub Server back into "proxy" mode before and after each test.
 */
export const test = caseTest.extend<{ exclusiveStack: void }>({
	exclusiveStack: [
		async ({ request }, use) => {
			const release = await acquireStackLock();
			try {
				await setStubMode(request, "proxy");
				await use();
			} finally {
				await setStubMode(request, "proxy").catch(() => {});
				release();
			}
		},
		{ auto: true, timeout: 10 * 60_000 },
	],
});
