import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { APP_LIST, PREVIEW_THEMES, previewOf } from '../../../landing/src/apps/appList.js';
import { RECORD_NAME } from '../build-example-demos.mjs';
import { assertAppPreviews, captureAppPreviews, missingPreviews, planAppPreviews, previewArea, previewsRecord } from '../capture-app-previews.mjs';

const EVERY_PICTURE = APP_LIST.flatMap((app) => PREVIEW_THEMES.map((theme) => previewOf(app.id, theme)));

function withDist(pictures, check) {
    const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-app-previews-'));
    try {
        for (const href of pictures) {
            const file = path.join(dist, href);
            fs.mkdirSync(path.dirname(file), { recursive: true });
            fs.writeFileSync(file, 'webp');
        }
        check(dist);
    } finally {
        fs.rmSync(dist, { recursive: true, force: true });
    }
}

test('a tall output keeps its full width and is cut at the frame height', () => {
    assert.deepEqual(previewArea(1424, 2000, 712, 451), { width: 1424, height: 902, drawnHeight: 451 });
});

test('a short output is drawn whole at the same scale, and leaves the rest of the frame', () => {
    assert.deepEqual(previewArea(1424, 300, 712, 451), { width: 1424, height: 300, drawnHeight: 150 });
});

test('the gate passes a build with a picture of every app in both themes', () => {
    withDist(EVERY_PICTURE, (dist) => {
        assert.deepEqual(missingPreviews(dist), []);
        assert.equal(assertAppPreviews(dist), APP_LIST.length);
        fs.truncateSync(path.join(dist, EVERY_PICTURE[0]));
        assert.deepEqual(missingPreviews(dist), [EVERY_PICTURE[0]]);
    });
});

test('the gate names a missing picture and the command that makes it', () => {
    const missing = previewOf(APP_LIST[0].id, 'dark');
    withDist(
        EVERY_PICTURE.filter((href) => href !== missing),
        (dist) => {
            assert.deepEqual(missingPreviews(dist), [missing]);
            assert.throws(() => assertAppPreviews(dist), {
                message: `app pictures are missing: ${missing}; run pnpm run previews before the build.`,
            });
        },
    );
});

test('a capture of an app that does not exist stops before it starts a browser', async () => {
    await assert.rejects(captureAppPreviews({ only: [APP_LIST[0].id, 'nope'] }), { message: 'there is no app nope.' });
});

test('the gate counts what it does not list', () => {
    withDist([], (dist) => {
        assert.throws(() => assertAppPreviews(dist), new RegExp(` and ${EVERY_PICTURE.length - 3} more; `));
    });
});

function cachedPreviews(t) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-preview-cache-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    execFileSync('git', ['init', '--quiet'], { cwd: root });
    const publicDir = path.join(root, 'landing', 'public');
    const write = (name, content) => {
        const file = path.join(root, name);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, content);
    };
    const record = (id, version) =>
        write(`landing/public/examples/${id}/${RECORD_NAME}`, JSON.stringify({ fingerprint: 'f', demo: { id, crossbind: version } }));
    write('landing/src/apps/AppCard.jsx', 'shared card');
    for (const family of new Set(APP_LIST.map((app) => app.family))) record(`lib-${family}`, '1');
    for (const href of EVERY_PICTURE) write(`landing/public${href}`, 'webp');
    const plan = (options) => planAppPreviews(options, root);
    const { fingerprints } = plan();
    fs.writeFileSync(previewsRecord(publicDir), JSON.stringify({ fingerprints }));
    return { plan, write, record, publicDir };
}

test('site copy, translations, tests and demos the apps do not run keep every cached picture', (t) => {
    const { plan, write, record } = cachedPreviews(t);
    write('landing/src/guide/pages/mcp.js', 'change');
    write('landing/src/i18n/tr/guide/mcp.js', 'translation');
    write('landing/test/agent-api.test.mjs', 'test');
    for (const id of ['sample-class', 'web-vanilla', 'lib-zstd-direct']) record(id, '2');
    const { pending, kept } = plan();
    assert.equal(pending, 0);
    assert.equal(kept, EVERY_PICTURE.length);
});

test('a module upgrade or app edit refreshes both themes of just the affected families', (t) => {
    const { plan, record, write } = cachedPreviews(t);
    record('lib-zstd', '2');
    write('landing/src/apps/curl.jsx', 'changed');
    write('landing/src/apps/gdal/terrain.jsx', 'changed');
    const apps = APP_LIST.filter((app) => ['zstd', 'curl', 'gdal'].includes(app.family));
    assert.deepEqual(
        plan().batches,
        PREVIEW_THEMES.map((theme) => ({ theme, apps })),
    );
    write('landing/src/theme.js', 'new palette');
    assert.equal(plan().pending, EVERY_PICTURE.length);
});

test('one missing WebP needs only that theme, and a PR shard checks only its own apps', (t) => {
    const { plan, publicDir } = cachedPreviews(t);
    const [app] = APP_LIST;
    const other = APP_LIST.find((entry) => entry.family !== app.family);
    fs.rmSync(path.join(publicDir, previewOf(app.id, 'dark')));
    assert.deepEqual(plan().batches, [{ theme: 'dark', apps: [app] }]);
    assert.equal(plan({ only: [other.id], reuse: true }).pending, 0);
    assert.equal(plan({ only: [other.id] }).pending, PREVIEW_THEMES.length);
    assert.equal(plan({ baseUrl: 'http://localhost' }).pending, EVERY_PICTURE.length);
    fs.rmSync(path.join(publicDir, 'examples', `lib-${app.family}`, RECORD_NAME));
    assert.equal(plan({ only: [other.id], reuse: true }).pending, 0);
    fs.rmSync(path.join(publicDir, 'examples', `lib-${other.family}`, RECORD_NAME));
    assert.equal(plan({ only: [other.id], reuse: true }).pending, PREVIEW_THEMES.length);
});

test('an old or damaged preview record cannot pass the cache check', (t) => {
    const { plan, publicDir } = cachedPreviews(t);
    for (const content of ['{"fingerprint":"old"}', '{']) {
        fs.writeFileSync(previewsRecord(publicDir), content);
        assert.equal(plan().pending, EVERY_PICTURE.length);
    }
});
