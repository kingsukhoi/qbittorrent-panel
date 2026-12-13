import { expect, test as base, type BrowserContextOptions, type Page } from "@playwright/test";

/**
 * `session()` opens the browser session of one person of the case. Import `test` from this file to
 * use it. Take every page of a test from `session` or from the project's own page fixture, not from
 * both: only those pages are recorded on video.
 */
export const test = base.extend<{ session: (options?: BrowserContextOptions) => Promise<Page> }>({
  session: async ({ browser, video, viewport }, use, info) => {
    const mode = typeof video === "string" ? video : video.mode;
    const size = (typeof video === "string" ? undefined : video.size) ?? viewport ?? undefined;
    const pages: Page[] = [];
    await use(async (options = {}) => {
      const alone = browser.contexts().length === pages.length;
      const context = await browser.newContext({
        ...(mode === "on" && alone ? { recordVideo: { dir: info.outputPath("sessions"), size } } : {}),
        ...options
      });
      const page = await context.newPage();
      pages.push(page);
      return page;
    });
    // Each video is matched to its page by the order the sessions were opened.
    for (const page of pages) {
      await page.context().close();
      const recorded = page.video();
      if (recorded) await info.attach("video", { path: await recorded.path(), contentType: "video/webm" });
    }
  }
});

/** The longest one Playwright action or wait inside a step may take. */
const ACTION_LIMIT_MS = 15_000;
/** The longest a whole step may take. */
const STEP_LIMIT_MS = 60_000;

/** A step that ran out of STEP_LIMIT_MS: its body may still run, so the test stops. */
class StuckStep extends Error {}

/** Saves what the page shows at the moment a step fails, as an attachment of that step. */
async function capture(page: Page | undefined): Promise<void> {
  if (!page || page.isClosed()) return;
  const info = test.info();
  try {
    await info.attach("page at the failed step", { body: await page.screenshot(), contentType: "image/png" });
  } catch (error) {
    // The step's own error stays the result.
    await info.attach("page at the failed step: no screenshot", { body: (error as Error).message, contentType: "text/plain" });
  }
}

/** Runs the body of one step inside its limits, so a stuck step fails in seconds and names itself. */
async function run(body: () => Promise<void>, page: Page | undefined): Promise<void> {
  if (page && !page.isClosed()) page.setDefaultTimeout(ACTION_LIMIT_MS);
  let timer: ReturnType<typeof setTimeout> | undefined;
  const work = body();
  const limit = new Promise<never>((_, reject) => {
    timer = setTimeout(
      () => reject(new StuckStep(`The step did not finish in ${STEP_LIMIT_MS / 1000} s. The test is stuck; this says nothing about the app.`)),
      STEP_LIMIT_MS
    );
  });
  try {
    await Promise.race([work, limit]);
  } finally {
    clearTimeout(timer);
    // A late error of a body still pending after the limit is not an unhandled rejection.
    work.catch(() => undefined);
  }
}

/** One action step of the case. A failure stops the test. Pass the page the step works on last. */
export async function action(title: string, body: () => Promise<void>, page?: Page): Promise<void> {
  await test.step(`action: ${title}`, async () => {
    try {
      await run(body, page);
    } catch (error) {
      await capture(page);
      throw error;
    }
  });
}

/** One verify step of the case. A failure is recorded and the test goes on. Pass the page last. */
export async function verify(title: string, body: () => Promise<void>, page?: Page): Promise<void> {
  await test.step(`verify: ${title}`, async () => {
    try {
      await run(body, page);
    } catch (error) {
      await capture(page);
      if (error instanceof StuckStep) throw error;
      // A timed-out action or wait observed nothing.
      const reason = (error as Error).name === "TimeoutError" ? "Case expectation could not be checked" : "Case expectation not met";
      expect.soft(null, `${reason}: ${title}\n${(error as Error).message}`).toBe("expectation met");
    }
  });
}

/**
 * Records the texts of the elements matching `selector` that are added after it starts, also one
 * that goes away again: checks that something does NOT appear after an action, or shows up only for
 * a moment. Start it before the action. `settled` must wait for an event that shows the action
 * reached the app, or "nothing appeared" is true also when the action did nothing.
 *
 *   const watch = await watchAppearance(page, ".toast");            // in the action step, first
 *   const answered = page.waitForResponse((r) => r.request().method() === "PATCH");
 *   await orders.cancel("A-17");
 *   ...
 *   const shown = await watch.appeared(() => answered);              // in the verify step
 *   expect(shown).not.toContain("Order cancelled.");
 */
export async function watchAppearance(page: Page, selector: string) {
  const key = `watch-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  await page.evaluate(
    ([sel, id]) => {
      const known = new Set<Element>(Array.from(document.querySelectorAll(sel)));
      const seen: string[] = [];
      const scan = () => {
        for (const node of Array.from(document.querySelectorAll(sel))) {
          if (!known.has(node)) {
            known.add(node);
            seen.push((node.textContent ?? "").trim());
          }
        }
      };
      const observer = new MutationObserver(scan);
      observer.observe(document.documentElement, { childList: true, subtree: true });
      const store = window as unknown as Record<string, { seen: string[]; observer: MutationObserver }>;
      store[id] = { seen, observer };
    },
    [selector, key] as const
  );
  return {
    /** The texts of the elements that appeared since the start. */
    async appeared(settled: () => Promise<unknown>, graceMs = 1_000): Promise<string[]> {
      await settled();
      await page.waitForTimeout(graceMs);
      return page.evaluate((id) => {
        const store = window as unknown as Record<string, { seen: string[]; observer: MutationObserver } | undefined>;
        const watch = store[id];
        if (!watch) throw new Error("The page was loaded again after the watch started: start the watch after the last load.");
        watch.observer.disconnect();
        return watch.seen;
      }, key);
    }
  };
}
