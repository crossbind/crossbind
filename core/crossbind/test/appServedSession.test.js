import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import { describe, expect, test, vi } from 'vitest';

// Whether this machine lets a test make a link, as Windows may not.
const canLink = (() => {
    const probe = fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-link-'));
    try {
        fs.symlinkSync(upath.join(probe, 'to'), upath.join(probe, 'from'));
        return true;
    } catch {
        return false;
    } finally {
        fs.rmSync(probe, { recursive: true, force: true });
    }
})();

// The folder a page's build recorded, which is there.
const DIR = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'served-pairs-')));
// The page kept leaves out the apps a build put beside it.
vi.mock('../../../extensions/app/src/actions/buildApp.js', () => ({ pageEntries: (dir) => fs.readdirSync(dir).filter((entry) => !entry.endsWith('.app')) }));
const {
    pairStore, previewPages, selfSetOffNote, servedPairs,
} = await import('../../../extensions/app/src/actions/appServedSession.js');

function deferred() {
    let resolve;
    const promise = new Promise((done) => {
        resolve = done;
    });
    return { promise, resolve };
}

// The session, the server and the kept pairs, stood in for: what crossbind's own session is asked, in turn. A host's
// build waits for the hold of its turn, if any, and the server says it serves a pair once its hold, if any, is let go.
function standIns({ versions = [1], holds = [], serving = [], unkept = null, isOutdated } = {}) {
    const steps = [];
    const kept = [];
    const dropped = [];
    let built = 0;
    let running = null;
    const session = {
        async prepare() {
            const turn = built;
            const version = versions[Math.min(turn, versions.length - 1)];
            built += 1;
            await holds[turn];
            if (version instanceof Error) throw version;
            steps.push(`host ${version}`);
            return version;
        },
        async relaunch(between) {
            steps.push('stop');
            await between();
            running = versions[Math.min(built - 1, versions.length - 1)];
            steps.push(`open ${running}`);
        },
        get runningVersion() {
            return running;
        },
        glueFile: () => '/project/.crossbind/build/app.js',
    };
    let serves = 0;
    const server = {
        async serve({ dir, glue }) {
            const turn = serves;
            serves += 1;
            steps.push(`serve ${dir} ${glue}`);
            await serving[turn];
        },
        reload: () => steps.push('reload'),
    };
    const store = {
        takePage: () => DIR,
        page: (dir, n) => {
            if (unkept) throw unkept;
            kept.push(n);
            return `${dir}#${n}`;
        },
        drop: (page) => dropped.push(page),
        glue: (file, version) => `glue#${version}`,
    };
    const reported = [];
    const pairs = servedPairs({ session, server, store, report: (message) => reported.push(message), isOutdated });
    return { pairs, steps, kept, dropped, reported, prepared: () => built };
}

describe("the pairs crossbind's own session serves", () => {
    test('opens the app once the first page and its host have built, the pair served between the old app and the new', async () => {
        const { pairs, steps } = standIns();

        await pairs.take(true);

        expect(steps).toEqual(['host 1', 'stop', `serve ${DIR}#1 glue#1`, 'open 1']);
    });

    test('reloads the page that built against the host the app runs, the runtime of that host served with it', async () => {
        const { pairs, steps, dropped } = standIns({ versions: [1, 1] });
        await pairs.take(true);
        steps.length = 0;

        await pairs.take(true);

        expect(steps).toEqual(['host 1', `serve ${DIR}#2 glue#1`, 'reload']);
        expect(dropped).toEqual([`${DIR}#1`]);
    });

    test('opens the app anew once with a page that needs another host, the old pair dropped', async () => {
        const { pairs, steps, dropped } = standIns({ versions: [1, 2] });
        await pairs.take(true);
        steps.length = 0;

        await pairs.take(true);

        expect(steps).toEqual(['host 2', 'stop', `serve ${DIR}#2 glue#2`, 'open 2']);
        expect(dropped).toEqual([`${DIR}#1`, 'glue#1']);
    });

    test('keeps the pair it serves when a page cannot be kept, and says why', async () => {
        const { pairs, steps, reported } = standIns({ unkept: new Error('ENOSPC: no space left on device') });

        await pairs.take(true);

        expect(steps).toEqual([]);
        expect(reported).toEqual(['crossbind: the page was not kept: ENOSPC: no space left on device']);
    });

    test('keeps the pair it serves when the page or its host fails, and says so', async () => {
        const { pairs, steps, dropped, reported } = standIns({ versions: [1, new Error('crossbind: the host did not build')] });
        await pairs.take(true);
        steps.length = 0;

        await pairs.take(false);
        await pairs.take(true);

        expect(steps).toEqual([]);
        expect(dropped).toEqual([`${DIR}#2`]);
        expect(reported).toEqual(['crossbind: the page did not build, and the app keeps the page it has.', 'crossbind: the host did not build']);
    });

    test('keeps each page as its build left it at once, while another is still paired, before its tool writes over it', async () => {
        const hostBuilt = deferred();
        const { pairs, kept, prepared } = standIns({ versions: [1, 1, 1], holds: [undefined, hostBuilt.promise] });
        await pairs.take(true);
        const second = pairs.take(true);
        await vi.waitFor(() => expect(prepared()).toBe(2));

        const third = pairs.take(true);

        expect(kept).toEqual([1, 2, 3]);
        hostBuilt.resolve();
        await Promise.all([second, third]);
    });

    test('two edits in a row, the second while the first builds its host, open the app anew once, with the newest page', async () => {
        // The first edit binds a new name, whose host builds while the page of the second, a text alone, builds.
        const hostBuilt = deferred();
        const { pairs, steps, dropped, prepared } = standIns({ versions: [1, 2, 2], holds: [undefined, hostBuilt.promise] });
        await pairs.take(true);
        steps.length = 0;
        const first = pairs.take(true);
        await vi.waitFor(() => expect(prepared()).toBe(2));

        const second = pairs.take(true);
        hostBuilt.resolve();
        await Promise.all([first, second]);

        expect(steps).toEqual(['host 2', 'host 2', 'stop', `serve ${DIR}#3 glue#2`, 'open 2']);
        expect(dropped).toEqual([`${DIR}#2`, `${DIR}#1`, 'glue#1']);
    });

    test('takes the newest of the pages that built while a pair was done, and drops the older and those served before', async () => {
        const hostBuilt = deferred();
        const { pairs, steps, dropped, prepared } = standIns({ versions: [1, 1, 1], holds: [undefined, hostBuilt.promise] });
        await pairs.take(true);
        steps.length = 0;
        const first = pairs.take(true);
        await vi.waitFor(() => expect(prepared()).toBe(2));

        const waits = [pairs.take(true), pairs.take(true)];
        hostBuilt.resolve();
        await Promise.all([first, ...waits]);

        expect(steps.filter((step) => step.startsWith('serve'))).toEqual([`serve ${DIR}#4 glue#1`]);
        expect(dropped).toEqual([`${DIR}#3`, `${DIR}#2`, `${DIR}#1`]);
    });

    test('puts no page that edits made old while its host built into an app that has one, but the first page goes in', async () => {
        const { pairs, steps, dropped } = standIns({ versions: [1, 1], isOutdated: () => true });

        await pairs.take(true);
        await pairs.take(true);

        expect(steps).toEqual(['host 1', 'stop', `serve ${DIR}#1 glue#1`, 'open 1', 'host 1']);
        expect(dropped).toEqual([`${DIR}#2`]);
    });

    test('drops the pair served before only once the server serves the new one', async () => {
        const served = deferred();
        const { pairs, steps, dropped } = standIns({ versions: [1, 1], serving: [undefined, served.promise] });
        await pairs.take(true);

        const second = pairs.take(true);
        await vi.waitFor(() => expect(steps).toContain(`serve ${DIR}#2 glue#1`));

        expect(dropped).toEqual([]);
        expect(steps.at(-1)).not.toBe('reload');
        served.resolve();
        await second;
        expect(dropped).toEqual([`${DIR}#1`]);
        expect(steps.at(-1)).toBe('reload');
    });
});

describe('the pages crossbind app preview serves for a tool with no dev server', () => {
    // The server, the kept pages and the reports, stood in for; the page's build recorded `recorded`.
    function previewStandIns(recorded = DIR) {
        const steps = [];
        const server = {
            serve: async ({ dir, glue }) => { steps.push(`serve ${dir} ${glue}`); },
            reload: () => steps.push('reload'),
        };
        const serverOf = vi.fn(async () => server);
        const store = {
            takePage: () => recorded,
            page: (dir, n) => `${dir}#${n}`,
            drop: (page) => steps.push(`drop ${page}`),
        };
        const reported = [];
        const onPage = vi.fn();
        const pages = previewPages({
            serverOf, store, report: (message) => reported.push(message), onPage,
        });
        return {
            pages, steps, serverOf, reported, onPage,
        };
    }

    test('serves each page that built, kept with its own glue, drops the one before once the new one is served, and reloads the page', async () => {
        const {
            pages, steps, serverOf, onPage,
        } = previewStandIns();
        await pages.take(true);
        await pages.take(true);
        expect(steps).toEqual([`serve ${DIR}#1 ${DIR}#1/crossbind.js`, 'reload', `serve ${DIR}#2 ${DIR}#2/crossbind.js`, `drop ${DIR}#1`, 'reload']);
        expect(serverOf).toHaveBeenCalledTimes(2);
        expect(onPage).toHaveBeenCalledWith(DIR);
    });

    test('keeps the page it serves, and starts no server, when the page did not build or its build named no folder, and says why', async () => {
        const failed = previewStandIns();
        await failed.pages.take(false);
        expect(failed.reported).toEqual(['crossbind: the page did not build, and the preview keeps the page it has.']);
        const unnamed = previewStandIns(null);
        await unnamed.pages.take(true);
        expect(unnamed.reported).toEqual(["crossbind: the page's build named no folder it wrote the page to: crossbind() must be among the plugins of the build crossbind app preview runs."]);
        expect([...failed.steps, ...unnamed.steps]).toEqual([]);
        expect(unnamed.serverOf).not.toHaveBeenCalled();
    });
});

describe('the note of a build that sets itself off', () => {
    test('notes once, when the same files, edited while the page built, set off three builds in a row', () => {
        const reported = [];
        const note = selfSetOffNote((message) => reported.push(message));

        note(['/p/src/a.css'], false);
        note(['/p/src/stamp.js'], true);
        note(['/p/src/stamp.js'], true);
        note(['/p/src/b.js'], false);
        note(['/p/src/stamp.js'], true);
        note(['/p/src/stamp.js'], true);
        expect(reported).toEqual([]);
        note(['/p/src/stamp.js'], true);
        note(['/p/src/stamp.js'], true);

        expect(reported).toHaveLength(1);
        expect(reported[0]).toContain('crossbind: the page has built 3 times in a row on edits of /p/src/stamp.js alone');
    });
});

describe("the pairs a session keeps, in crossbind's build folder", () => {
    test("keeps them in its own session's folder, takes the page's record as it reads it, and takes away what sessions that ended left", () => {
        const build = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'served-store-')));
        const ended = upath.join(build, 'app-dev', '999999999');
        const running = upath.join(build, 'app-dev', String(process.ppid));
        [ended, running].forEach((dir) => fs.mkdirSync(dir, { recursive: true }));
        const page = upath.join(build, 'dist');
        fs.mkdirSync(upath.join(page, 'demo.app'), { recursive: true });
        fs.writeFileSync(upath.join(page, 'index.html'), 'page');

        const store = pairStore(build);
        fs.writeFileSync(store.record, JSON.stringify({ dir: page }));

        expect(store.record).toBe(upath.join(build, 'app-dev', String(process.pid), 'page.json'));
        expect(fs.existsSync(ended)).toBe(false);
        expect(fs.existsSync(running)).toBe(true);
        expect(store.takePage()).toBe(page);
        expect(store.takePage()).toBeNull();
        expect(fs.readdirSync(store.page(page, 1))).toEqual(['index.html']);
        store.close();
        expect(fs.existsSync(upath.join(build, 'app-dev', String(process.pid)))).toBe(false);
    });

    test.runIf(canLink)('keeps a link inside the page as the page has it, to the page kept', () => {
        const build = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'served-store-')));
        const page = upath.join(build, 'dist');
        fs.mkdirSync(page, { recursive: true });
        fs.writeFileSync(upath.join(page, 'index.html'), 'page');
        fs.symlinkSync('index.html', upath.join(page, 'alias.html'));
        const store = pairStore(build);

        const kept = store.page(page, 1);

        expect(fs.readlinkSync(upath.join(kept, 'alias.html'))).toBe('index.html');
        store.close();
    });
});
