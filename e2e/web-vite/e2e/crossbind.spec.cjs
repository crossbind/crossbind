// @ts-check
const { test, expect } = require('@playwright/test');

test('check string receiving from c++', async ({ page }) => {
    await page.goto('/')
    // The playground native's sample() returns "hello".
    await expect(page.getByText('Matrix multiplier with c++ => hello')).toBeVisible()
});

test('check rust class through the package import', async ({ page }) => {
    await page.goto('/')
    // RustyCounter comes from `import { RustyCounter } from '@crossbind/embind-rust-demo'`:
    // new(10)+increment(5)+increment(27) => 42; scale(2.5) => 105; fromText(' 42 ').label('n=')
    // => n=42 (&str param); fromText('nope') rejects (Result); parseOpt('nope') => null (Option);
    // Gauge toString (Display), addBig/maxU64 (BigInt i64/u64), doubleIt/greet (free functions),
    // the DIRECT `import { Uuid } from 'uuid'` crate import (v4 format + parse rejection),
    // geo's ConvexHull through the app-local surface, and Option returns (Some -> value,
    // None -> undefined: half/ratio(0)/maybeLabel/parseEven).
    // ...plus Option params, the &RustyCounter class param, and the semver/regex crate imports
    // (VersionReq.matches(Version) across classes; Regex throwing ctor + isMatch).
    await expect(page.locator('#rust')).toHaveText(
        'rust current=42 scale=105 label=n=42 err=true none=true gstr=gauge(40) big=true u64=true free=42:hello web uuid=true uuidErr=true hull=true opt=true'
        + ' optP=true ref=true sv=true re=true',
        { timeout: 15000 },
    )
});

test('conformance: every documented C++/Rust feature on this leg', async ({ page }) => {
    await page.goto('/')
    // pass == run from the shared @crossbind/conformance list, with no NO line appended. The
    // live-JS section is a documented SKIP on this worker-backed leg, hence the suffix.
    await expect(page.locator('#conf')).toHaveText(/^CONFORMANCE (\d+)\/\1( \([a-z]+: \d+(, [a-z]+: \d+)*\))?$/, { timeout: 20000 })
});

async function withServer(work) {
    const { startCurlProbeServer, remoteRaster } = await import('../../config/curl-probe-server.mjs');
    const server = await startCurlProbeServer();
    try {
        await work(server.url, remoteRaster.side, `${remoteRaster.side}x${remoteRaster.side} sum=${remoteRaster.sum}`);
    } finally {
        await server.close();
    }
}

const started = (page) => page.waitForFunction(() => 'Waiting' in globalThis);

test('C++ waits for the network in ordinary functions, several at once', async ({ page }) => {
    await withServer(async (url, side, raster) => {
        await page.goto('/')
        await started(page)
        const answers = await page.evaluate(async ({ at, side }) => {
            const file = `/vsicurl/${at}/raster.tif`;
            const mosaic = `<VRTDataset rasterXSize="${side}" rasterYSize="${side}"><VRTRasterBand dataType="Byte" band="1"><SimpleSource>`
                + `<SourceFilename>${file}</SourceFilename><SourceBand>1</SourceBand></SimpleSource></VRTRasterBand></VRTDataset>`;
            const order = [];
            const done = (name) => (answer) => { order.push(name); return answer; };
            const answers = await Promise.all([
                Waiting.get(`${at}/slow`, '20').then(done('slow')),
                Waiting.get(`${at}/slow`, '0.3').then(done('late')),
                ...[file, file, mosaic, mosaic].map((name) => RemoteRaster.read(name, '')),
                Waiting.add(1, 2).then(done('add')),
            ]);
            return { answers, order };
        }, { at: url, side });
        expect(answers.answers).toEqual(['late', expect.stringMatching(/timed out/), raster, raster, raster, raster, 3])
        expect(answers.order).toEqual(['add', 'late', 'slow'])
    });
});

test('files of C++ under /opfs are there after a reload', async ({ page }) => {
    await page.goto('/')
    await started(page)
    // Playwright's WebKit has no storage that works, so the runtime keeps to /memfs there.
    const root = await page.evaluate(() => globalThis.root);
    const note = () => page.evaluate(() => Waiting.note(`${globalThis.root}/note.txt`, 'one;'));
    expect(await note()).toBe('one;')
    await page.reload()
    await started(page)
    expect(await note()).toBe(root === '/opfs' ? 'one;one;' : 'one;')
});

test('C++ goes on with a file of /opfs after m.FS could not reach it', async ({ page }) => {
    await page.goto('/')
    await started(page)
    const { root, read, notes } = await page.evaluate(async () => {
        const path = `${globalThis.root}/kept.txt`;
        const first = await Waiting.note(path, 'one;');
        const read = await m.FS.readFile(path, { encoding: 'utf8' }).catch((e) => e.message);
        return { root: globalThis.root, read, notes: [first, await Waiting.note(path, 'two;')] };
    });
    expect(read).toMatch(root === '/opfs' ? /cannot wait/ : /^one;$/)
    expect(notes).toEqual(['one;', 'one;two;'])
});

test('the same build runs in a browser without JSPI', async ({ page }) => {
    await page.addInitScript(() => {
        const { Worker } = globalThis;
        globalThis.Worker = function worker(url) {
            const script = `delete WebAssembly.Suspending; delete WebAssembly.promising; importScripts('${new URL(url, location.href)}');`;
            return new Worker(URL.createObjectURL(new Blob([script], { type: 'text/javascript' })));
        };
    });
    await withServer(async (url, side, raster) => {
        await page.goto('/')
        await started(page)
        expect(await page.evaluate(() => globalThis.root)).toBe('/memfs')
        expect(await page.evaluate((at) => RemoteRaster.read(`/vsicurl/${at}/raster.tif`, ''), url)).toBe(raster)
        await expect(page.locator('#conf')).toHaveText(/^CONFORMANCE (\d+)\/\1\b/, { timeout: 20000 })
    });
});
