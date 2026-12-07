import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import {
    afterEach, beforeEach, describe, expect, test,
} from 'vitest';
import { languageInputs, languageLink } from '../src/utils/languageInputs.js';
import connectCpp from './connectCpp.js';
import connectRust from './connectRust.js';

connectCpp();
connectRust();

let dir;
beforeEach(() => {
    dir = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-language-inputs-')));
});
afterEach(() => fs.rmSync(dir, { recursive: true, force: true }));

const write = (file) => {
    fs.mkdirSync(upath.dirname(upath.join(dir, file)), { recursive: true });
    fs.writeFileSync(upath.join(dir, file), '');
};
const relative = (files) => files.map((file) => upath.relative(dir, file));

describe("what a build outside crossbind's own steps takes of the languages crossbind binds", () => {
    test("C and C++'s headers and Rust's sources under the roots, past cargo's target folders, and the bridges and crates crossbind generated", () => {
        ['app/src/lib.rs', 'app/target/debug/build.rs', 'app/src/native.h', 'cache/rust-bridges/math/Cargo.toml', 'cache/rust-bridges/math/src/lib.rs', 'cache/rust-crates/uuid.rs']
            .forEach(write);

        expect(relative(languageInputs({ roots: [upath.join(dir, 'app')] }))).toEqual(['app/src/native.h', 'app/src/lib.rs']);
        expect(relative(languageInputs({ roots: [upath.join(dir, 'app')], cache: upath.join(dir, 'cache') }))).toEqual([
            'app/src/native.h', 'app/src/lib.rs', 'cache/rust-bridges/math/Cargo.toml', 'cache/rust-bridges/math/src/lib.rs', 'cache/rust-crates/uuid.rs',
        ]);
    });

    test('a project with no Rust of its own or among its depends links nothing of it, nor the adapter', () => {
        const target = {
            platform: 'android', arch: 'arm64-v8a', runtime: 'mt', buildType: 'release',
        };
        const link = languageLink(target, { config: { paths: { cache: upath.join(dir, 'cache'), project: dir }, packages: {} }, depends: [] });

        expect([link.isPresent, link.archives, link.sources('native')]).toEqual([false, [], []]);
    });
});
