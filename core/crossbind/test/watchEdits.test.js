import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import watchEdits from '../src/page/watchEdits.js';

const SETTLE_MS = 60;
const wait = (ms) => new Promise((resolve) => {
    setTimeout(resolve, ms);
});
let project;
let native;
let watching;
let batches;

beforeEach(async () => {
    project = upath.normalize(fs.realpathSync(fs.mkdtempSync(upath.join(os.tmpdir(), 'watch-edits-'))));
    native = upath.normalize(fs.realpathSync(fs.mkdtempSync(upath.join(os.tmpdir(), 'watch-edits-native-'))));
    for (const dir of ['src', 'www', 'node_modules/pkg', '.cache']) fs.mkdirSync(upath.join(project, dir), { recursive: true });
    fs.writeFileSync(upath.join(project, 'src', 'style.css'), 'p { color: red; }');
    batches = [];
    watching = watchEdits({ project, ignored: [upath.join(project, 'www')], native: [native], settleMs: SETTLE_MS, onEdits: (files) => batches.push(files.map((file) => upath.toUnix(file)).sort()) });
    await wait(100);
});

afterEach(() => {
    watching.close();
    fs.rmSync(project, { recursive: true, force: true });
    fs.rmSync(native, { recursive: true, force: true });
});

describe("the edits of a page's sources, for crossbind's own session", () => {
    test("takes any file of the project's own folders and of the native code, settled into one batch", async () => {
        fs.writeFileSync(upath.join(project, 'src', 'style.css'), 'p { color: blue; }');
        fs.writeFileSync(upath.join(project, 'src', 'data.json'), '{}');
        fs.writeFileSync(upath.join(native, 'sample.cpp'), 'int x;');
        await wait(SETTLE_MS * 6);

        expect(batches.flat().sort()).toEqual([upath.join(native, 'sample.cpp'), upath.join(project, 'src', 'data.json'), upath.join(project, 'src', 'style.css')].sort());
        expect(batches.length).toBeLessThanOrEqual(2);
    });

    test('takes no write that leaves a file as it was', async () => {
        fs.writeFileSync(upath.join(project, 'src', 'style.css'), 'p { color: green; }');
        await wait(SETTLE_MS * 6);
        fs.writeFileSync(upath.join(project, 'src', 'style.css'), 'p { color: green; }');
        await wait(SETTLE_MS * 6);

        expect(batches).toEqual([[upath.join(project, 'src', 'style.css')]]);
    });

    test("takes nothing of the page's own folder, of what the project installs, or of its hidden folders", async () => {
        fs.writeFileSync(upath.join(project, 'www', 'style.css'), 'copied');
        fs.writeFileSync(upath.join(project, 'node_modules', 'pkg', 'index.js'), 'x');
        fs.writeFileSync(upath.join(project, '.cache', 'state'), 'x');
        await wait(SETTLE_MS * 6);

        expect(batches).toEqual([]);
    });

    test('an ignored output does not hide a simultaneous source edit', async () => {
        fs.writeFileSync(upath.join(project, 'www', 'index.html'), 'generated');
        const source = upath.join(project, 'src', 'style.css');
        fs.writeFileSync(source, 'edit');
        await wait(SETTLE_MS * 6);
        expect(batches).toEqual([[source]]);
    });
});
