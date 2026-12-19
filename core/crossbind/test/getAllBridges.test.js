import {
    describe, test, expect, beforeEach, afterEach, vi,
} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';

import getAllBridges from '../src/actions/getAllBridges.js';

let config;
let work;

function addBridge(stem, { source } = {}) {
    const bridge = upath.join(config.paths.build, 'bridge', `${stem}.i.cpp`);
    fs.mkdirSync(upath.dirname(bridge), { recursive: true });
    fs.writeFileSync(bridge, `// bridge for ${stem}\n`);
    fs.writeFileSync(`${bridge}.exports.json`, '[]');
    if (source) fs.writeFileSync(`${bridge}.source`, `${source}\n`);
    return bridge;
}

// A header as a package source's stage holds it, by the path a bridge's sidecar records.
function stagedHeader(source, name, header) {
    const file = `${config.paths.cache}/${source}/packages/${name}/dist/prebuilt/ios-iphonesimulator-mt-release/include/${header}`;
    fs.mkdirSync(upath.dirname(file), { recursive: true });
    fs.writeFileSync(file, '// a staged header\n');
    return file;
}

beforeEach(() => {
    work = fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-bridges-'));
    config = {
        paths: { build: upath.join(work, 'build'), cache: upath.join(work, '.crossbind') },
        packages: { conan: {} },
    };
});

afterEach(() => {
    fs.rmSync(work, { recursive: true, force: true });
});

describe('getAllBridges', () => {
    test('keeps a bridge whose recorded header still exists', () => {
        const header = upath.join(work, 'native.h');
        fs.writeFileSync(header, 'class Native {};\n');
        const bridge = addBridge('native', { source: header });

        expect(getAllBridges(config, () => {})).toEqual([bridge]);
        expect(fs.existsSync(bridge)).toBe(true);
    });

    test('prunes a bridge whose recorded header is gone, with its sidecars', () => {
        const bridge = addBridge('deleted', { source: upath.join(work, 'deleted.h') });
        fs.writeFileSync(`${bridge}.deps`, '');
        const log = vi.fn();

        expect(getAllBridges(config, log)).toEqual([]);
        expect(fs.existsSync(bridge)).toBe(false);
        expect(fs.existsSync(`${bridge}.exports.json`)).toBe(false);
        expect(fs.existsSync(`${bridge}.source`)).toBe(false);
        expect(fs.existsSync(`${bridge}.deps`)).toBe(false);
        expect(log).toHaveBeenCalledWith(expect.stringContaining('deleted.i.cpp'));
    });

    // A package source's stage outlives the declaration: the header is still there, but its package's include
    // directory is off the compile, so the bridge would stop every build that compiles the cached ones.
    test('prunes a bridge of a header whose package the project no longer declares, and keeps one it declares', () => {
        const declared = addBridge('zlib', { source: stagedHeader('conan', 'zlib', 'zlib.h') });
        const header = stagedHeader('conan', 'lz4', 'lz4.h');
        const bridge = addBridge('lz4', { source: header });
        config.packages = { conan: { zlib: { version: '1.3.2', options: {} } } };
        const log = vi.fn();

        expect(getAllBridges(config, log)).toEqual([declared]);
        expect(fs.existsSync(bridge)).toBe(false);
        expect(fs.existsSync(`${bridge}.source`)).toBe(false);
        expect(fs.existsSync(header)).toBe(true);
        expect(log).toHaveBeenCalledTimes(1);
        expect(log).toHaveBeenCalledWith("crossbind: pruned stale bridge 'lz4.i.cpp' - conan({ … }) no longer declares lz4");
    });

    // Its stage is left as well, and no source of that name tells whose it was.
    test('prunes a bridge of a header from a package source the project no longer has', () => {
        const bridge = addBridge('core', { source: stagedHeader('vcpkg', 'fmt', 'fmt/core.h') });
        const log = vi.fn();

        expect(getAllBridges(config, log)).toEqual([]);
        expect(fs.existsSync(bridge)).toBe(false);
        expect(log).toHaveBeenCalledWith("crossbind: pruned stale bridge 'core.i.cpp' - vcpkg({ … }) no longer declares fmt");
    });

    // Only a stage's own layout reads as one: a header elsewhere in the cache, or beside it, stays.
    test('keeps a bridge of a header that lies in no stage', () => {
        const inCache = `${config.paths.cache}/build/generated/native.h`;
        fs.mkdirSync(upath.dirname(inCache), { recursive: true });
        fs.writeFileSync(inCache, 'class Native {};\n');
        const bridge = addBridge('native', { source: inCache });

        expect(getAllBridges(config, () => {})).toEqual([bridge]);
    });

    test('leaves bridges without a sidecar alone (pre-sidecar output)', () => {
        const bridge = addBridge('legacy');

        expect(getAllBridges(config, () => {})).toEqual([bridge]);
        expect(fs.existsSync(bridge)).toBe(true);
    });
});
