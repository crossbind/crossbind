import fs from 'node:fs';
import path from 'node:path';
import { RUST_TOOL_NOTICES, RUST_TOOL_ROOT } from './rustTool.js';
import services from './services.js';

// What a Rust build links, known where its cargo ran and recorded beside the archive it made, for crossbind licenses,
// which runs no cargo and fetches nothing: each crate cargo compiled for the target, with the license its manifest
// declares and the texts of its own source as cargo fetched it. Rust's standard library is told of by its toolchain's
// own notice, which a build copies beside it with the other toolchains' (RUST_NOTICES).
export const RUST_LICENSES = 'rust-licenses.json';

// What a toolchain keeps of Rust's standard library in its share/doc/rust, the rust tool image's too: the notice of the
// library and of every crate it carries, and the texts of the licenses it names.
export const RUST_NOTICES = {
    dir: 'rust',
    notice: 'COPYRIGHT-library.html',
    licenses: 'licenses',
    version: 'rustc-version.txt',
};
const TOOL_RUST = `${RUST_TOOL_ROOT}${RUST_TOOL_NOTICES}`;

const TEXT_FILE = /^(licen[cs]e|copying|copyright|notice|unlicense)([._-].*)?$/i;
// A crate cargo fetched; a path crate is the project's own code.
const FETCHED = /^(registry|sparse|git)\+/;
// Units that only build the target's: they run on the host.
const HOST_ONLY_KINDS = ['proc-macro', 'custom-build'];

// cargo 1.77 and later name a package `registry+https://github.com/rust-lang/crates.io-index#semver@1.0.28`, and leave
// the name out where the source's last segment is it; earlier ones `semver 1.0.28 (registry+https://…)`.
export function packageOfId(id) {
    const spec = id.match(/^([a-z]+\+[^#]+)#(?:([^@]+)@)?(.+)$/);
    if (spec) {
        const [, source, name, version] = spec;
        return { name: name ?? path.posix.basename(source.split(/[?#]/)[0]).replace(/\.git$/, ''), version, source };
    }
    const old = id.match(/^(\S+) (\S+) \(([^)]+)\)$/);
    return old ? { name: old[1], version: old[2], source: old[3] } : null;
}

const isInside = (file, dir) => {
    const relative = path.relative(dir, file);
    return relative !== '' && !relative.startsWith('..') && !path.isAbsolute(relative);
};

// The crates a build linked into the target, from cargo's JSON messages: a unit for the target goes under
// <target-dir>/<triple>, and what only builds it (build scripts, procedural macros and the crates they take) under
// <target-dir> itself, for the host; development dependencies a build never compiles. A fresh unit is reported too.
// toHost maps a path cargo gave in a container to this machine's.
export function linkedCrates(messages, { targetDir, triple, toHost = (file) => file }) {
    const forTarget = path.resolve(targetDir, triple);
    const crates = new Map();
    messages.split(/\r?\n/).filter((line) => line.startsWith('{')).forEach((line) => {
        const message = JSON.parse(line);
        if (message.reason !== 'compiler-artifact') return;
        if (message.target.kind.some((kind) => HOST_ONLY_KINDS.includes(kind))) return;
        if (!message.filenames.some((file) => isInside(path.resolve(toHost(file)), forTarget))) return;
        const pkg = packageOfId(message.package_id);
        if (!pkg || !FETCHED.test(pkg.source)) return;
        crates.set(`${pkg.name}@${pkg.version}`, { ...pkg, dir: path.dirname(toHost(message.manifest_path)) });
    });
    return [...crates.values()];
}

// A string key of the [package] table of a manifest as cargo publishes it: one key to a line.
function packageField(manifest, key) {
    const lines = manifest.split(/\r?\n/);
    const start = lines.findIndex((line) => line.trim() === '[package]');
    if (start === -1) return null;
    for (const line of lines.slice(start + 1)) {
        if (/^\s*\[/.test(line)) break;
        const match = line.match(/^\s*([\w-]+)\s*=\s*(?:"((?:[^"\\]|\\.)*)"|'([^']*)')\s*$/);
        if (match?.[1] === key) return match[2] ?? match[3];
    }
    return null;
}

const textsOf = (dir, files) => (files.length > 0
    ? files.map((file) => `=== ${file} ===\n\n${fs.readFileSync(path.join(dir, file), 'utf8').trim()}`).join('\n\n')
    : null);

// A file of a crate's own source, which is a download: a regular file whose real path lies inside the crate's folder
// `root`, itself a real path. A name that leads out of it, by `..`, an absolute path or a link, is read from nowhere.
function ownFile(root, name) {
    const full = path.resolve(root, name);
    const real = fs.existsSync(full) ? fs.realpathSync(full) : full;
    if (!isInside(real, root)) return { file: null, isOutside: true };
    return { file: fs.existsSync(real) && fs.statSync(real).isFile() ? real : null, isOutside: false };
}

// A crate as its own source has it: the license its manifest declares, an expression kept whole, and the texts of its
// license files and of the file its manifest names, each a regular file inside its source; readdir's entry of a link
// is no file. A license file its manifest names and that is no such file is not read, and the record says so. A
// source with no text gives none.
export function crateLicense({ name, version, source, dir }) {
    const root = fs.realpathSync(dir);
    const manifestFile = ownFile(root, 'Cargo.toml').file;
    const manifest = manifestFile ? fs.readFileSync(manifestFile, 'utf8') : '';
    const files = fs.readdirSync(root, { withFileTypes: true })
        .filter((entry) => entry.isFile() && TEXT_FILE.test(entry.name))
        .map((entry) => entry.name);
    const named = packageField(manifest, 'license-file');
    const own = named ? ownFile(root, named) : null;
    const ownName = own?.file ? path.relative(root, own.file).split(path.sep).join('/') : null;
    if (ownName && !files.includes(ownName)) files.push(ownName);
    return {
        name,
        version,
        source,
        license: packageField(manifest, 'license'),
        licenseText: textsOf(root, files.sort()),
        ...(named && !own.file ? { licenseFileUnread: { file: named, isOutside: own.isOutside } } : {}),
    };
}

export function writeRustLicenses(file, crates) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const ordered = crates.map(crateLicense).sort((a, b) => {
        for (const key of ['name', 'version', 'source']) {
            if (a[key] !== b[key]) return a[key] < b[key] ? -1 : 1;
        }
        return 0;
    });
    fs.writeFileSync(file, `${JSON.stringify({ crates: ordered }, null, 2)}\n`);
}

const ENTITIES = {
    amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
};
// A tag, by what it holds between its < and >, that ends a line of an HTML notice: a block's end, a break, a <pre>'s start.
const LINE_ENDS = /^(?:\/(?:p|h[1-6]|li|ul|div|summary|details|pre|title)|br|pre)(?![\w-])/i;

const entityOf = (entity, body) => {
    if (body[0] !== '#') return ENTITIES[body.toLowerCase()] ?? entity;
    const code = body[1].toLowerCase() === 'x' ? Number.parseInt(body.slice(2), 16) : Number.parseInt(body.slice(1), 10);
    return code <= 0x10ffff ? String.fromCodePoint(code) : entity;
};

// The text outside a notice's tags, from its head's end: from a < to the next > is markup, and so is all after a < that
// no > ends. The notice gives a < of its text as &#60;, which is read after.
function withoutTags(html) {
    const head = html.search(/<\/head\s*>/i);
    let text = '';
    let at = head === -1 ? 0 : head;
    for (;;) {
        const open = html.indexOf('<', at);
        if (open === -1) return text + html.slice(at);
        text += html.slice(at, open);
        const close = html.indexOf('>', open);
        if (close === -1) return text;
        if (LINE_ENDS.test(html.slice(open + 1, close))) text += '\n';
        at = close + 1;
    }
}

// The text of an HTML notice: its markup taken out, each of its blocks on lines of its own, and its entities read.
export function noticeText(html) {
    return withoutTags(html)
        .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, entityOf)
        .split('\n')
        .map((line) => line.trimEnd())
        .join('\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}

// Rust's standard library as the notice a build copied tells of it: its version, and the notice, kept as text, with the
// texts of the licenses it names.
export function rustNotice(dir) {
    const read = (file) => (dir && fs.existsSync(path.join(dir, file)) ? fs.readFileSync(path.join(dir, file), 'utf8') : null);
    const version = read(RUST_NOTICES.version)?.match(/^rustc (\S+)/)?.[1] ?? null;
    const html = read(RUST_NOTICES.notice);
    if (!html) return { version, licenseText: null };
    const notice = noticeText(html);
    const named = new Set([...notice.matchAll(/License:\s*([^\n]+)/g)].flatMap(([, expression]) => expression.match(/[\w.+-]+/g) ?? []));
    const licenses = path.join(dir, RUST_NOTICES.licenses);
    const texts = (fs.existsSync(licenses) ? fs.readdirSync(licenses) : [])
        .filter((file) => named.has(file.replace(/\.txt$/, '')))
        .map((file) => `${RUST_NOTICES.licenses}/${file}`);
    return { version, licenseText: [`=== ${RUST_NOTICES.notice} ===\n\n${notice}`, textsOf(dir, texts.sort())].filter(Boolean).join('\n\n') };
}

// The lines a toolchain image's link runs to copy Rust's notice beside the build, into `dir`/rust: the rust tool's,
// which the container mounts.
export function rustNoticeScript(dir) {
    const to = `${dir}/${RUST_NOTICES.dir}`;
    return [
        `if [ -f ${TOOL_RUST}/${RUST_NOTICES.notice} ]; then mkdir -p ${to} && cp ${TOOL_RUST}/${RUST_NOTICES.notice} ${to}/ && cp -r ${TOOL_RUST}/${RUST_NOTICES.licenses} ${to}/; fi`,
        `if [ -d ${to} ] && command -v rustc >/dev/null 2>&1; then rustc --version > ${to}/${RUST_NOTICES.version}; fi`,
    ];
}

// Rust's notice beside the build, from `from`, a share/doc/rust; `versionOf` tells the rustc that keeps it, or null.
function copyRustNotice(build, platform, from, versionOf) {
    if (!build || !from || !fs.existsSync(path.join(from, RUST_NOTICES.notice))) return;
    const to = path.join(build, services().toolchainNoticesDir(platform), RUST_NOTICES.dir);
    fs.mkdirSync(to, { recursive: true });
    fs.copyFileSync(path.join(from, RUST_NOTICES.notice), path.join(to, RUST_NOTICES.notice));
    fs.cpSync(path.join(from, RUST_NOTICES.licenses), path.join(to, RUST_NOTICES.licenses), { recursive: true });
    const version = versionOf();
    if (version !== null) fs.writeFileSync(path.join(to, RUST_NOTICES.version), `${version}\n`);
}

// From the toolchain of this machine, where a LOCAL build's cargo ran: rustc answers its sysroot and version.
export function copyHostRustNotice(build, platform, rustc) {
    const sysroot = rustc(['--print', 'sysroot']).stdout?.trim();
    copyRustNotice(build, platform, sysroot ? path.join(sysroot, 'share', 'doc', 'rust') : null, () => rustc(['--version']).stdout?.trim() ?? '');
}

// From the notices this machine keeps of the rust tool a container's cargo ran with, where the tool's build wrote its
// rustc's version.
export function copyToolRustNotice(build, platform, from) {
    const versionFile = from ? path.join(from, RUST_NOTICES.version) : null;
    copyRustNotice(build, platform, from, () => (versionFile && fs.existsSync(versionFile) ? fs.readFileSync(versionFile, 'utf8').trim() : null));
}
