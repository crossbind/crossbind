import fs from 'node:fs';
import upath from 'upath';
import { describe, expect, test } from 'vitest';

const SRC = upath.join(import.meta.dirname, '..', 'src');
// Rust's code, which @crossbind/extension-rust is to hold. It takes what it uses of crossbind through its services
// (languages/rust/services.js), as crossbind's own extensions take it through the api (ownExtensionsImports.test.js).
const RUST = [
    'actions/buildCargo.js',
    'languages/rust/index.js',
    'languages/rust/licenses.js',
    'languages/rust/marks.js',
    'languages/rust/services.js',
    'languages/rust/surface.js',
    'utils/appRustCrates.js',
    'utils/cargoImport.js',
    'utils/cargoLock.js',
    'utils/cargoTarget.js',
    'utils/embindRsFingerprint.js',
    'utils/resolveEmbindRust.js',
    'utils/runCargo.js',
    'utils/rustBridgeGen.js',
    'utils/rustLicenses.js',
    'utils/rustMt.js',
    'utils/rustSources.js',
    'utils/rustSysroot.js',
    'utils/rustSysrootPin.js',
    'utils/rustTool.js',
];

// What a file imports or re-exports, statically or not. An import holds no = ( ) or ;, so a declaration's text cannot run
// on to a `from '…'` in a comment below it.
const specifiersOf = (file) => [...fs.readFileSync(upath.join(SRC, file), 'utf8')
    .matchAll(/^\s*(?:import|export)\b[^'"=();]*?from\s+['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)/gm)]
    .map((match) => match[1] ?? match[2]);
const isRust = (file, specifier) => specifier.startsWith('.') && RUST.includes(upath.relative(SRC, upath.join(SRC, upath.dirname(file), specifier)));

describe("Rust's code", () => {
    test.each(RUST)('%s imports nothing of crossbind but Rust\'s own code: what it uses comes through its services', (file) => {
        expect(specifiersOf(file).filter((specifier) => !specifier.startsWith('node:') && !isRust(file, specifier))).toEqual([]);
    });
});
