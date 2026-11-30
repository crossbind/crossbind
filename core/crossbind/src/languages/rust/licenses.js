import fs from 'node:fs';
import path from 'node:path';
import { appRustReleaseDirs } from '../../utils/appRustCrates.js';
import { cargoTripleFor } from '../../utils/cargoTarget.js';
import { isCopyleft } from '../../utils/licenseReport.js';
import { RUST_LICENSES, RUST_NOTICES, rustNotice } from '../../utils/rustLicenses.js';
import { TARGETS, targetPathOf } from '../../utils/targets.js';
import toolchainNoticesDir from '../../utils/toolchainNotices.js';

// The rows crossbind licenses lists of a build's Rust, in the shape of the core's rows: each crate a module links, and
// Rust's standard library. The core gives what its rows share (runtimeRow) and the crossbind release that reads them.
const CRATES_IO = /^(registry\+https:\/\/github\.com\/rust-lang\/crates\.io-index|sparse\+https:\/\/index\.crates\.io\/?)$/;
const RUST_STD_LICENSE = 'Apache-2.0 OR MIT';

// Where a crate's source is, from its record, which a package's prebuilt brings as a download's data: its page on
// crates.io, or the https address its source names past its `+`; any other scheme gives none.
function crateSourceUrl({ name, version, source }) {
    if (typeof source !== 'string') return null;
    if (CRATES_IO.test(source)) return `https://crates.io/crates/${encodeURIComponent(name)}/${encodeURIComponent(version)}`;
    try {
        const address = new URL(source.replace(/^[a-z]+\+/, '').replace(/[?#].*$/, ''));
        return address.protocol === 'https:' ? address.href : null;
    } catch {
        return null;
    }
}

// A license file a crate's manifest names and its build did not read: outside its source, or no regular file of it.
const unreadLicenseFile = ({ file, isOutside }) => `its manifest names ${JSON.stringify(file)} as its license file, ${isOutside ? 'outside its source' : 'which is no regular file of its source'}, and it was not read`;

const crateRow = (crate) => ({
    name: crate.name,
    npmName: null,
    version: null,
    nativeVersion: crate.version,
    license: crate.license,
    licenseDeclared: crate.license,
    licenseSelected: null,
    licenseNotes: [
        'a crate the module links, as cargo fetched it',
        ...(crate.licenseText ? [] : ['its source holds no license text']),
        ...(crate.licenseFileUnread ? [unreadLicenseFile(crate.licenseFileUnread)] : []),
    ].join('; '),
    licenseFileUnread: crate.licenseFileUnread ?? null,
    sha256: null,
    sourceUrl: crateSourceUrl(crate),
    licenseText: crate.licenseText,
    isCopyleft: isCopyleft(crate.license),
    isRust: true,
    isCrate: true,
    purl: `pkg:cargo/${crate.name}@${crate.version}`,
});

// Rust's standard library, which a module with Rust links, with the crates it carries: the notice its toolchain keeps
// names each with its license.
const rustStdRow = ({ version, licenseText }, runtimeRow) => ({
    ...runtimeRow,
    name: 'rust-std',
    npmName: null,
    version: null,
    nativeVersion: version,
    license: RUST_STD_LICENSE,
    licenseDeclared: RUST_STD_LICENSE,
    sourceUrl: 'https://github.com/rust-lang/rust',
    licenseNotes: "Rust's standard library, statically linked into the module, with the crates it carries, each named with its license in its toolchain's COPYRIGHT-library.html",
    licenseText,
    isRust: true,
});

// The archives Rust made for a platform, each with the node that builds it: the app's own Rust (none), and each Rust
// package's prebuilt, which a package publishes with the record its build wrote beside it of the crates it links.
function rustArchivesOf(platform, config) {
    const targets = TARGETS.filter((target) => target.platform === platform && cargoTripleFor(target));
    const cache = config.paths?.cache;
    const packages = [config, ...config.allDependencies]
        .filter((node) => node?.export?.type === 'cargo' && node.paths?.output)
        .flatMap((node) => [...new Set(targets.map(targetPathOf))].map((target) => ({ dir: `${node.paths.output}/prebuilt/${target}`, node })))
        .filter(({ dir }) => fs.existsSync(`${dir}/lib`));
    const app = cache ? appRustReleaseDirs(cache, targets).map((dir) => ({ dir, node: null })) : [];
    return [...app, ...packages];
}

// What the reader does about an archive built before its build recorded what it links: build the project's own Rust
// again, or the package it is, or one of its workspace in its folder; for a package it installed, take a release of it
// that this crossbind or a later one built.
function remedyOf({ dir, node }, platform, { config, crossbindVersion }) {
    if (!node) return `this project's Rust for ${platform} (${dir}): build it again`;
    const name = node.package?.name ?? node.general?.name;
    if (node === config) return `this package's prebuilt for ${platform} (${dir}): build it again`;
    if (node.paths.project.split(/[\\/]/).includes('node_modules')) {
        return `${name}'s prebuilt for ${platform} (${dir}): take a release of ${name} that crossbind ${crossbindVersion()} or a later one built`;
    }
    return `${name}'s prebuilt for ${platform} (${dir}): build ${name} again in ${node.paths.project}`;
}

// What the Rust of a platform's build links, as each archive's build recorded it where its cargo ran: each crate once,
// and Rust's own library. An archive built before such a record was written stops the list instead of leaving its
// crates out of it, saying what to do about each.
export function licenses(platform, { config, runtimeRow, crossbindVersion }) {
    const archives = rustArchivesOf(platform, config);
    if (archives.length === 0) return [];
    const unrecorded = archives.filter(({ dir }) => !fs.existsSync(`${dir}/${RUST_LICENSES}`));
    if (unrecorded.length > 0) {
        const remedies = unrecorded.map((archive) => `  ${remedyOf(archive, platform, { config, crossbindVersion })}`).join('\n');
        throw new Error(`crossbind: Rust built before crossbind recorded the crates it links, which the list would leave out:\n${remedies}`);
    }
    const crates = new Map();
    archives.forEach(({ dir }) => JSON.parse(fs.readFileSync(`${dir}/${RUST_LICENSES}`, 'utf8')).crates
        .forEach((crate) => crates.set(`${crate.name}@${crate.version}`, crate)));
    const build = config.paths?.build;
    const notice = rustNotice(build ? path.join(build, toolchainNoticesDir(platform), RUST_NOTICES.dir) : null);
    return [...[...crates.values()].map(crateRow), rustStdRow(notice, runtimeRow)];
}

// The Rust a list carries without the text of its license, which `--check` fails on as on a package's own: a crate whose
// source holds none, or whose manifest names a license file the build did not read, or Rust's own library where the
// build copied no notice of it from its toolchain.
export function missingTexts(rows) {
    return rows
        .filter((row) => row.isRust && (!row.licenseText || row.licenseFileUnread))
        .map((row) => {
            if (!row.isCrate) {
                return `x ${row.name}: no notice of Rust's standard library was copied beside the build; a build whose cargo runs, or which links in a toolchain image, copies its toolchain's`;
            }
            const why = row.licenseFileUnread ? unreadLicenseFile(row.licenseFileUnread) : 'its source, as cargo fetched it, holds no license text';
            return `x ${row.name} ${row.nativeVersion}: ${why}`;
        });
}
