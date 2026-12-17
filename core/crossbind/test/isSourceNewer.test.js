import {
    describe, test, expect, beforeEach, afterEach,
} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import { writeNativeSourceStamp } from '../src/utils/nativeSourceStamp.js';

import { isNativeSourceNewerThan } from '../src/actions/isSourceNewer.js';

let config;
const OLD = new Date('2026-01-01T00:00:00Z');
const NEW = new Date('2026-06-01T00:00:00Z');

let work;

function writeAt(file, when) {
    fs.mkdirSync(upath.dirname(file), { recursive: true });
    fs.writeFileSync(file, 'x');
    fs.utimesSync(file, when, when);
}

beforeEach(() => {
    work = fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-source-newer-'));
    config = { paths: { native: [upath.join(work, 'native')], build: upath.join(work, 'build') } };
});

afterEach(() => {
    fs.rmSync(work, { recursive: true, force: true });
});

describe('isNativeSourceNewerThan (file artifact)', () => {
    test('false when the artifact does not exist yet', () => {
        writeAt(upath.join(work, 'native/a.cpp'), NEW);
        expect(isNativeSourceNewerThan(config, config.paths.build + '/out.js')).toBe(false);
    });

    test('true when a native source is newer than the built js', () => {
        writeAt(upath.join(work, 'build/out.js'), OLD);
        writeAt(upath.join(work, 'native/deep/a.h'), NEW);
        expect(isNativeSourceNewerThan(config, config.paths.build + '/out.js')).toBe(true);
    });

    test('false when the built js is newer than every source', () => {
        writeAt(upath.join(work, 'native/a.cpp'), OLD);
        writeAt(upath.join(work, 'build/out.js'), NEW);
        writeNativeSourceStamp(upath.join(work, 'build/out.js'), config.paths.native);
        expect(isNativeSourceNewerThan(config, config.paths.build + '/out.js')).toBe(false);
    });

    test('rebuilds after a source is deleted, even though the remaining files are older', () => {
        const source = upath.join(work, 'native/removed.cpp');
        const artifact = upath.join(work, 'build/out.js');
        writeAt(source, OLD);
        writeAt(artifact, NEW);
        writeNativeSourceStamp(artifact, config.paths.native);
        fs.unlinkSync(source);

        expect(isNativeSourceNewerThan(config, config.paths.build + '/out.js')).toBe(true);
    });

    test('rebuilds once when an older build has no source inventory', () => {
        writeAt(upath.join(work, 'native/a.cpp'), OLD);
        writeAt(upath.join(work, 'build/out.js'), NEW);

        expect(isNativeSourceNewerThan(config, config.paths.build + '/out.js')).toBe(true);
    });
});

describe('isNativeSourceNewerThan (directory artifact)', () => {
    test('true when sources are newer than the staged prebuilt dir', () => {
        const libDir = upath.join(work, 'dist/prebuilt/wasm/lib');
        writeAt(upath.join(libDir, 'libx.a'), OLD);
        writeAt(upath.join(work, 'native/a.cpp'), NEW);
        expect(isNativeSourceNewerThan(config, libDir)).toBe(true);
    });

    test('false when the staged prebuilt dir is newer than every source', () => {
        const libDir = upath.join(work, 'dist/prebuilt/wasm/lib');
        writeAt(upath.join(work, 'native/a.cpp'), OLD);
        writeAt(upath.join(libDir, 'libx.a'), NEW);
        writeNativeSourceStamp(libDir, config.paths.native);
        expect(isNativeSourceNewerThan(config, libDir)).toBe(false);
    });

    test('false when the artifact dir is missing', () => {
        writeAt(upath.join(work, 'native/a.cpp'), NEW);
        expect(isNativeSourceNewerThan(config, upath.join(work, 'dist/nope'))).toBe(false);
    });
});
