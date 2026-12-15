import fs from 'node:fs';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import upath from 'upath';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import {
    crateLicense, writeRustLicenses, linkedCrates, noticeText, packageOfId, rustNotice,
} from '../../../extensions/rust/src/rustLicenses.js';

const CRATES_IO = 'registry+https://github.com/rust-lang/crates.io-index';
const TRIPLE = 'wasm32-unknown-emscripten';

let work;
let registry;
let targetDir;

beforeEach(() => {
    work = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-rust-licenses-')));
    registry = upath.join(work, 'cargo', 'registry', 'src', 'index.crates.io-1949cf8c6b5b557f');
    targetDir = upath.join(work, 'bridge', 'target');
});

afterEach(() => {
    fs.rmSync(work, { recursive: true, force: true });
});

// A crate as cargo fetches it into its registry: its manifest as crates.io publishes it, and its own files.
function addCrate(name, version, { license = null, licenseFile = null, files = {} } = {}) {
    const dir = upath.join(registry, `${name}-${version}`);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(upath.join(dir, 'Cargo.toml'), [
        '[package]',
        'edition = "2021"',
        `name = "${name}"`,
        `version = "${version}"`,
        ...(license ? [`license = "${license}"`] : []),
        ...(licenseFile ? [`license-file = "${licenseFile}"`] : []),
        '',
        '[dependencies.serde]',
        'version = "1"',
        'license = "not this table\'s"',
        '',
    ].join('\n'));
    Object.entries(files).forEach(([file, text]) => {
        fs.mkdirSync(upath.dirname(upath.join(dir, file)), { recursive: true });
        fs.writeFileSync(upath.join(dir, file), text);
    });
    return dir;
}

// One line of cargo's --message-format=json: a unit built for the target, under <target-dir>/<triple>, or for the host.
function artifact(name, version, { kind = ['lib'], forTarget = true, source = CRATES_IO, manifest = null } = {}) {
    const deps = forTarget ? upath.join(targetDir, TRIPLE, 'release', 'deps') : upath.join(targetDir, 'release', 'deps');
    return JSON.stringify({
        reason: 'compiler-artifact',
        package_id: `${source}#${name}@${version}`,
        manifest_path: manifest ?? upath.join(registry, `${name}-${version}`, 'Cargo.toml'),
        target: { kind, crate_types: kind, name },
        filenames: [upath.join(deps, `lib${name.replaceAll('-', '_')}-0123456789abcdef.rlib`)],
        fresh: true,
    });
}

describe('linkedCrates', () => {
    test('lists each crate cargo compiled for the target, once, and none that only builds it', () => {
        const messages = [
            artifact('semver', '1.0.28'),
            artifact('semver', '1.0.28', { kind: ['custom-build'], forTarget: false }),
            artifact('serde_derive', '1.0.228', { kind: ['proc-macro'], forTarget: false }),
            artifact('cc', '1.2.30', { forTarget: false }),
            artifact('memchr', '2.7.6', { forTarget: false }),
            artifact('memchr', '2.7.6'),
            artifact('crate-semver-crossbind-app', '0.0.0', { source: `path+file://${work}/bridge` }),
            JSON.stringify({ reason: 'build-script-executed', package_id: `${CRATES_IO}#semver@1.0.28` }),
            JSON.stringify({ reason: 'build-finished', success: true }),
        ].join('\n');

        const crates = linkedCrates(messages, { targetDir, triple: TRIPLE });

        expect(crates.map(({ name, version }) => `${name}@${version}`)).toEqual(['semver@1.0.28', 'memchr@2.7.6']);
        expect(crates[0].dir).toBe(upath.join(registry, 'semver-1.0.28'));
    });

    test('takes the paths a container gave it as this machine has them', () => {
        const messages = JSON.stringify({
            reason: 'compiler-artifact',
            package_id: `${CRATES_IO}#semver@1.0.28`,
            manifest_path: '/var/cache/crossbind/cargo/registry/src/index/semver-1.0.28/Cargo.toml',
            target: { kind: ['lib'] },
            filenames: [`/crossbind/base/bridge/target/${TRIPLE}/release/deps/libsemver.rlib`],
        });
        const toHost = (file) => file.replace('/var/cache/crossbind/cargo', upath.join(work, 'cargo')).replace('/crossbind/base', work);

        const crates = linkedCrates(messages, { targetDir, triple: TRIPLE, toHost });

        expect(crates).toEqual([{
            name: 'semver', version: '1.0.28', source: CRATES_IO, dir: upath.join(work, 'cargo', 'registry', 'src', 'index', 'semver-1.0.28'),
        }]);
    });

    test('lists nothing for a build whose cargo said nothing, as one made before it was asked to', () => {
        expect(linkedCrates('', { targetDir, triple: TRIPLE })).toEqual([]);
    });
});

describe('packageOfId', () => {
    test("reads a package id as cargo 1.77 and later write it, the name left out where it is the source's", () => {
        expect(packageOfId(`${CRATES_IO}#semver@1.0.28`)).toEqual({ name: 'semver', version: '1.0.28', source: CRATES_IO });
        expect(packageOfId('git+https://github.com/dtolnay/semver.git?rev=abc#1.0.29')).toEqual({
            name: 'semver', version: '1.0.29', source: 'git+https://github.com/dtolnay/semver.git?rev=abc',
        });
    });

    test('reads a package id as earlier cargo wrote it', () => {
        expect(packageOfId(`semver 1.0.28 (${CRATES_IO})`)).toEqual({ name: 'semver', version: '1.0.28', source: CRATES_IO });
    });
});

describe('crateLicense', () => {
    const crate = (name, version) => ({
        name, version, source: CRATES_IO, dir: upath.join(registry, `${name}-${version}`),
    });

    test('keeps a crate of two licenses as its manifest declares them, with the text of each from its own source', () => {
        addCrate('semver', '1.0.28', {
            license: 'MIT OR Apache-2.0',
            files: { 'LICENSE-MIT': 'Permission is hereby granted\n', 'LICENSE-APACHE': 'Apache License\nVersion 2.0\n', 'README.md': 'not a license' },
        });

        const row = crateLicense(crate('semver', '1.0.28'));

        expect(row.license).toBe('MIT OR Apache-2.0');
        expect(row.licenseText).toBe('=== LICENSE-APACHE ===\n\nApache License\nVersion 2.0\n\n=== LICENSE-MIT ===\n\nPermission is hereby granted');
    });

    test('gives a crate whose source holds no license text none', () => {
        addCrate('bare', '0.1.0', { license: 'MIT' });

        expect(crateLicense(crate('bare', '0.1.0'))).toMatchObject({ license: 'MIT', licenseText: null });
    });

    test('reads the file its manifest names, and a license it declares by no expression as none', () => {
        addCrate('own', '2.0.0', { licenseFile: 'docs/TERMS.txt', files: { 'docs/TERMS.txt': 'Our own terms\n' } });

        expect(crateLicense(crate('own', '2.0.0'))).toMatchObject({ license: null, licenseText: '=== docs/TERMS.txt ===\n\nOur own terms' });
    });

    // A file of this machine's, which the crate's own code could not read where its cargo ran in a container.
    const secret = () => {
        const file = upath.join(registry, 'secret.txt');
        fs.mkdirSync(registry, { recursive: true });
        fs.writeFileSync(file, 'a file of this machine');
        return file;
    };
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
    const unread = (licenseFile, isOutside, files = {}) => {
        addCrate('leaky', '0.1.0', { license: 'MIT', licenseFile, files: { 'LICENSE-MIT': 'MIT text\n', ...files } });
        const row = crateLicense(crate('leaky', '0.1.0'));
        expect(row.licenseText).toBe('=== LICENSE-MIT ===\n\nMIT text');
        expect(row.licenseFileUnread).toEqual({ file: licenseFile, isOutside });
    };

    test('reads no license file its manifest names beside its source, by ..', () => {
        secret();
        unread('../secret.txt', true);
    });

    test('reads no license file its manifest names by an absolute path', () => {
        unread(secret(), true);
    });

    test.runIf(canLink)('reads no license file its manifest names through a link it carries to a file outside it', () => {
        const file = secret();
        const dir = addCrate('leaky', '0.1.0');
        fs.symlinkSync(file, upath.join(dir, 'TERMS'));
        unread('TERMS', true);
    });

    test('reads no license file its manifest names that is a folder', () => {
        unread('docs', false, { 'docs/README': 'not a license' });
    });

    test.runIf(canLink)('takes no link into the license files its folder holds', () => {
        const file = secret();
        const dir = addCrate('linked', '0.1.0', { license: 'MIT', files: { 'LICENSE-MIT': 'MIT text\n' } });
        fs.symlinkSync(file, upath.join(dir, 'LICENSE-APACHE'));

        expect(crateLicense(crate('linked', '0.1.0'))).toEqual({
            name: 'linked', version: '0.1.0', source: CRATES_IO, license: 'MIT', licenseText: '=== LICENSE-MIT ===\n\nMIT text',
        });
    });
});

describe('rustNotice', () => {
    test("is the toolchain's notice of the standard library, with the texts of the licenses it names, and its version", () => {
        const dir = upath.join(work, 'rust');
        fs.mkdirSync(upath.join(dir, 'licenses'), { recursive: true });
        fs.writeFileSync(upath.join(dir, 'COPYRIGHT-library.html'), '<p><b>License:</b> Apache-2.0 OR MIT</p>\n<p><b>License:</b> Unicode-3.0</p>\n');
        ['Apache-2.0', 'MIT', 'Unicode-3.0', 'GPL-3.0-or-later'].forEach((id) => fs.writeFileSync(upath.join(dir, 'licenses', `${id}.txt`), `${id} text`));
        fs.writeFileSync(upath.join(dir, 'rustc-version.txt'), 'rustc 1.99.1 (58cf8f9c3 2026-10-13)\n');

        const notice = rustNotice(dir);

        expect(notice.version).toBe('1.99.1');
        expect(notice.licenseText.match(/^=== .+ ===$/gm)).toEqual([
            '=== COPYRIGHT-library.html ===', '=== licenses/Apache-2.0.txt ===', '=== licenses/MIT.txt ===', '=== licenses/Unicode-3.0.txt ===',
        ]);
    });

    test("keeps the toolchain's own notice as text: every license it names and every crate it tells of, with no markup", () => {
        const dir = upath.join(work, 'rust');
        fs.mkdirSync(upath.join(dir, 'licenses'), { recursive: true });
        // An excerpt of Rust 1.99.1's share/doc/rust/COPYRIGHT-library.html: its in-tree files and its first crate.
        fs.copyFileSync(upath.join(upath.dirname(fileURLToPath(import.meta.url)), 'rustCopyrightLibrary.html'), upath.join(dir, 'COPYRIGHT-library.html'));
        ['Apache-2.0', 'BSD-2-Clause', 'MIT', 'Unicode-3.0', 'GPL-3.0-or-later'].forEach((id) => fs.writeFileSync(upath.join(dir, 'licenses', `${id}.txt`), `${id} text`));

        const { licenseText } = rustNotice(dir);
        const [notice] = licenseText.split('\n\n=== licenses/');

        [
            'Copyright notices for The Rust Standard Library',
            'License: Apache-2.0 OR MIT',
            'License: Unicode-3.0',
            'License: BSD-2-Clause AND (Apache-2.0 OR MIT)',
            '📦 aho-corasick-1.1.4',
            'License: Unlicense OR MIT',
            'Authors: Andrew Gallant <jamslam@gmail.com>',
            'documentation files (the "Software"), to deal',
            'This is free and unencumbered software released into the public domain.',
        ].forEach((line) => expect(notice).toContain(line));
        // Its tags gone and its entities read: an address its text gives between < and > stays.
        expect(notice).not.toMatch(/<\/?(?:html|head|body|meta|title|h\d|p|b|a|code|div|ul|li|details|summary|pre)\b[^>]*>/i);
        expect(notice).not.toMatch(/&(?:#\d+|#x[0-9a-f]+|amp|lt|gt|quot|apos|nbsp);/i);
        expect(licenseText.match(/^=== .+ ===$/gm)).toEqual([
            '=== COPYRIGHT-library.html ===', '=== licenses/Apache-2.0.txt ===', '=== licenses/BSD-2-Clause.txt ===', '=== licenses/MIT.txt ===', '=== licenses/Unicode-3.0.txt ===',
        ]);
    });

    test('leaves no tag a notice holds, nor what follows a < no > ends, and keeps the < its text gives as an entity', () => {
        expect(noticeText('<p>a<scr<script>ipt>b &#60;c&#62;</p><script src=x')).toBe('aipt>b <c>');
    });

    test('gives no text where the build copied no notice', () => {
        expect(rustNotice(upath.join(work, 'none'))).toEqual({ version: null, licenseText: null });
        expect(rustNotice(null)).toEqual({ version: null, licenseText: null });
    });
});

test('license output is independent of the order of cargo messages', () => {
    const crates = ['z', 'a'].map(name => ({ name, version: '1', dir: addCrate(name, '1') }));
    const file = upath.join(work, 'rust-licenses.json');
    writeRustLicenses(file, crates);
    const first = fs.readFileSync(file, 'utf8');
    writeRustLicenses(file, [...crates].reverse());
    expect(fs.readFileSync(file, 'utf8')).toBe(first);
});
