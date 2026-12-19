import './hostFixture.js';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import upath from 'upath';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

// The downloader leaves the release's tree, every Apple platform's dSYM, with the archive beside it, and keeps it after.
const download = vi.fn(async (url, { to: output }) => {
    if (fs.existsSync(`${output}/source`)) return { isNew: false };
    ['iphoneos', 'iphonesimulator', 'macosx'].forEach((platform) => fs.mkdirSync(`${output}/source/${platform}/hermesvm.framework.dSYM`, { recursive: true }));
    fs.writeFileSync(`${output}/${path.basename(url)}`, 'archive');
    return { isNew: true };
});
vi.mock('../src/kit/download.js', () => ({ default: download }));
const said = [];
vi.mock('../src/utils/logger.js', () => ({ default: { info: (line) => said.push(line) } }));

const { HERMES, HERMES_DSYM, resolveHermesDsym } = await import('../../../extensions/app/src/utils/hermes.js');

let home;

beforeEach(() => {
    home = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-hermes-'));
    vi.spyOn(os, 'homedir').mockReturnValue(home);
    download.mockClear();
    said.length = 0;
});

afterEach(() => {
    vi.restoreAllMocks();
    fs.rmSync(home, { recursive: true, force: true });
});

describe("Hermes' dSYM", () => {
    test("comes from the release's pinned archive, of which an iOS device's and macOS's dSYMs alone stay, downloaded once", async () => {
        const dir = upath.join(home, '.crossbind', 'cache', 'hermes', `${HERMES.version}-dsym`);
        expect(upath.toUnix(await resolveHermesDsym())).toBe(`${dir}/source/iphoneos/hermesvm.framework.dSYM`);
        expect(download.mock.calls.map(([url, { to, sha256, unpack }]) => [url, upath.toUnix(to), sha256, unpack])).toEqual([[HERMES_DSYM.url, dir, HERMES_DSYM.sha256, true]]);
        expect(fs.readdirSync(dir)).toEqual(['source']);
        expect(fs.readdirSync(`${dir}/source`).sort()).toEqual(['iphoneos', 'macosx']);
        expect(said).toEqual([expect.stringContaining(`downloading the dSYM of Hermes ${HERMES.version} once`)]);

        expect(upath.toUnix(await resolveHermesDsym('macos'))).toBe(`${dir}/source/macosx/hermesvm.framework.dSYM`);
        await resolveHermesDsym('ios');
        expect(said).toHaveLength(1);
        expect(await Promise.all(download.mock.results.map(async ({ value }) => (await value).isNew))).toEqual([true, false, false]);
    });

    test('tells the logger it is given, as a step outside a command does', async () => {
        const told = [];
        await resolveHermesDsym('ios', { info: (line) => told.push(line) });
        expect(told).toEqual([expect.stringContaining(`downloading the dSYM of Hermes ${HERMES.version} once`)]);
        expect(said).toEqual([]);
    });

    test("downloads the archive again for a macOS app where the cache kept an iOS device's alone", async () => {
        const dir = upath.join(home, '.crossbind', 'cache', 'hermes', `${HERMES.version}-dsym`);
        fs.mkdirSync(`${dir}/source/iphoneos/hermesvm.framework.dSYM`, { recursive: true });

        expect(upath.toUnix(await resolveHermesDsym('macos'))).toBe(`${dir}/source/macosx/hermesvm.framework.dSYM`);
        expect(await Promise.all(download.mock.results.map(async ({ value }) => (await value).isNew))).toEqual([true]);
        expect(fs.readdirSync(`${dir}/source`).sort()).toEqual(['iphoneos', 'macosx']);
    });
});
