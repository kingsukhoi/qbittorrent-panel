import { mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The e2e stack is one set of Servers that every test clears and seeds. Tests
// in parallel workers or parallel runs would wipe each other's data, so each
// test holds this lock for its whole run (see support/test.ts).
// A fixed path next to the stack (not os.tmpdir(), which differs per run when
// a runner sets TMPDIR).
const LOCK_DIR = join(import.meta.dirname, "..", ".run", "e2e.lock");
const WAIT_LIMIT_MS = 10 * 60_000;

/** The pid that holds the lock, or undefined when there is no lock. */
function ownerPid(): number | undefined {
	try {
		return Number(readFileSync(join(LOCK_DIR, "pid"), "utf8"));
	} catch {
		return undefined;
	}
}

function alive(pid: number): boolean {
	try {
		process.kill(pid, 0);
		return true;
	} catch {
		return false;
	}
}

/**
 * Takes the lock atomically: the lock folder appears, by rename, with its pid
 * file already inside, so a waiter never sees a lock without an owner.
 */
export async function acquireStackLock(): Promise<() => void> {
	const started = Date.now();
	const mine = `${LOCK_DIR}.${process.pid}.${Math.random().toString(36).slice(2)}`;
	for (;;) {
		mkdirSync(mine, { recursive: true });
		writeFileSync(join(mine, "pid"), String(process.pid));
		try {
			renameSync(mine, LOCK_DIR);
			break;
		} catch {
			rmSync(mine, { recursive: true, force: true });
			// Taken. Break it only when its owner process is gone (a crashed run).
			const pid = ownerPid();
			if (pid !== undefined && !alive(pid)) {
				const stale = `${LOCK_DIR}.stale.${process.pid}`;
				try {
					renameSync(LOCK_DIR, stale);
					rmSync(stale, { recursive: true, force: true });
				} catch {
					// Another waiter broke it first.
				}
				continue;
			}
			if (Date.now() - started > WAIT_LIMIT_MS) {
				throw new Error(`Another e2e test still holds ${LOCK_DIR}`);
			}
			await new Promise((r) => setTimeout(r, 100));
		}
	}
	const release = () => {
		process.off("exit", release);
		if (ownerPid() === process.pid) {
			rmSync(LOCK_DIR, { recursive: true, force: true });
		}
	};
	process.once("exit", release);
	return release;
}
