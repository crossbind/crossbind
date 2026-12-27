// @ts-check
const { test, expect } = require('@playwright/test');

test('boots the module in a worker and runs a std::thread', async ({ page }) => {
    // Playwright's WebKit ships a broken OPFS backend (getDirectory rejects with
    // UnknownError); the runtime's preflight falls back to /memfs there, so this
    // spec runs on all three engines.
    await page.goto('/')
    await expect(page.getByText('ready (worker + pthreads)')).toBeVisible()
    await expect(page.getByText('hello from thread')).toBeVisible()
    // Instance methods + plain-array vector coercion through the worker:
    // statics cannot catch `this`-identity regressions, this line can.
    await expect(page.getByText('count:42 a+b')).toBeVisible()
    // `new` through the worker proxy (Comlink CONSTRUCT + embind prototype
    // identity): factories cannot catch construct regressions, this line can.
    await expect(page.getByText('ctor:21')).toBeVisible()
});

test('conformance: every documented C++/Rust feature on this leg', async ({ page }) => {
    await page.goto('/')
    // pass === run (backreference), optionally with a skipped tail; NO lines break the match.
    await expect(page.locator('#conf')).toHaveText(/^CONFORMANCE (\d+)\/\1( \([a-z]+: \d+(, [a-z]+: \d+)*\))?$/, { timeout: 20000 })
});

const started = (page) => page.waitForFunction(() => 'Waiting' in globalThis);

test('C++ waits in ordinary functions, several at once', async ({ page }) => {
    const { startCurlProbeServer } = await import('../../config/curl-probe-server.mjs');
    const server = await startCurlProbeServer();
    try {
        await page.goto('/')
        await started(page)
        const { answers, order } = await page.evaluate(async (url) => {
            const order = [];
            const done = (name) => (answer) => { order.push(name); return answer; };
            const answers = await Promise.all([
                Waiting.get(url).then(done('slow')),
                // More threads than the loader keeps ready.
                ...[1, 2, 3, 4].map((answer) => Waiting.askThread(100, answer)),
                Waiting.add(1, 2).then(done('add')),
            ]);
            return { answers, order };
        }, `${server.url}/slow`);
        expect(answers).toEqual(['late', 1, 2, 3, 4, 3])
        expect(order).toEqual(['add', 'slow'])
    } finally {
        await server.close();
    }
});

test('m.FS and C++ work on files at the same time, beside a call that waits', async ({ page }) => {
    await page.goto('/')
    await started(page)
    const wrong = await page.evaluate(async () => {
        const root = await m.getDefaultPath();
        const names = Array.from({ length: 20 }, (_, i) => `${root}/file${i}.txt`);
        const beside = Waiting.askThread(1000, 1);
        const answers = await Promise.all(names.map((name, i) => (i % 2
            ? Waiting.note(name, name)
            : m.FS.writeFile(name, name).then(() => m.FS.readFile(name, { encoding: 'utf8' }))).catch((e) => e.message)));
        await beside;
        return answers.filter((answer, i) => answer !== names[i]);
    });
    expect(wrong).toEqual([])
});
