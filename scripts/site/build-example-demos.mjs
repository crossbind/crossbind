import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { scriptsOf } from '../../tooling/learn/src/project.js';
import { SAMPLE_LIST } from '../../tooling/learn/src/sampleList.js';
import { SANDBOX_URL } from '../../tooling/learn/src/sandbox.js';
import { configSource, packagesFor } from '../../tooling/cloud/compiler/packages.js';
import { deployCli, packModules } from '../../tooling/cloud/scripts/node-modules.mjs';
import { channelDistTag, distTagSuffix } from '../release/resolve-site-release.mjs';
import { execCommand } from '../lib/command.mjs';
import { readNativeVersions } from './native-versions.mjs';

// Builds the live demos the Examples page links to: each web example is scaffolded with the same
// `npm create crossbind@<tag>` command the page shows, installed from npm, built for its subpath
// and copied under landing/public/examples/<id>/. Every demo is then loaded in a browser from
// that subpath before it is accepted. A demo whose record shows that nothing it is built from
// changed is kept as it is. Needs the network, Docker (the toolchain image) and the workspace's
// Playwright. The output directory is generated, not committed.

export const REPOSITORY_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const DEMOS_ROOT = path.join(REPOSITORY_ROOT, 'landing', 'public', 'examples');
export const MANIFEST_NAME = 'demos.json';
// Each demo's own record, beside its files: what it was built from and the manifest entry it made.
export const RECORD_NAME = 'demo.json';

// The web templates and how each one hosts under /examples/<id>/. `vite` builds with --base and
// `rspack` already emits relative asset URLs. Older releases need a compatibility patch for
// root-absolute loader URLs; current plugins respect the base. `vanilla` loads everything
// relative to its own index.html.
export const DEMOS = [
    { id: 'web-react-vite', args: ['Web', 'React', 'Vite'], kind: 'vite' },
    { id: 'web-vue-vite', args: ['Web', 'Vue', 'Vite'], kind: 'vite' },
    { id: 'web-svelte-vite', args: ['Web', 'Svelte', 'Vite'], kind: 'vite' },
    { id: 'web-vanilla', args: ['Web', 'Vanilla'], kind: 'vanilla' },
    { id: 'web-react-rspack', args: ['Web', 'React', 'Rspack'], kind: 'rspack' },
    // The home page's own demo. Its source lives in landing/demos/<id> instead of being
    // scaffolded, and the page loads the built artifact itself rather than framing the page, so
    // the result is rendered in the site's own markup. It is still verified the same way: its
    // index.html has to run on its own under the subpath.
    { id: 'panel-sqlite', kind: 'source', expect: '=> 2 rows' },
    // One module per library for the apps on /ports/<family>/; its index.html runs every app's core
    // call against numbers computed independently of the port.
    { id: 'lib-zstd', kind: 'source', expect: '=> 9/9 checks passed' },
    // The same examples with no C++: the library's own headers imported from JavaScript and bound by
    // the Vite plugin. Built from lib-<family>/direct; its page runs the examples that can work so.
    { id: 'lib-zstd-direct', kind: 'source', source: 'lib-zstd/direct', expect: '=> 4/4 checks passed' },
    { id: 'lib-geos', kind: 'source', expect: '=> 15/15 checks passed' },
    { id: 'lib-geos-direct', kind: 'source', source: 'lib-geos/direct', expect: '=> 5/5 checks passed' },
    { id: 'lib-lerc', kind: 'source', expect: '=> 14/14 checks passed' },
    { id: 'lib-lerc-direct', kind: 'source', source: 'lib-lerc/direct', expect: '=> 4/4 checks passed' },
    { id: 'lib-expat', kind: 'source', expect: '=> 19/19 checks passed' },
    { id: 'lib-expat-direct', kind: 'source', source: 'lib-expat/direct', expect: '=> 4/4 checks passed' },
    { id: 'lib-sqlite3', kind: 'source', expect: '=> 31/31 checks passed' },
    { id: 'lib-sqlite3-direct', kind: 'source', source: 'lib-sqlite3/direct', expect: '=> 5/5 checks passed' },
    { id: 'lib-zlib', kind: 'source', expect: '=> 14/14 checks passed' },
    { id: 'lib-zlib-direct', kind: 'source', source: 'lib-zlib/direct', expect: '=> 5/5 checks passed' },
    { id: 'lib-iconv', kind: 'source', expect: '=> 21/21 checks passed' },
    { id: 'lib-iconv-direct', kind: 'source', source: 'lib-iconv/direct', expect: '=> 4/4 checks passed' },
    { id: 'lib-jpegturbo', kind: 'source', expect: '=> 12/12 checks passed' },
    { id: 'lib-jpegturbo-direct', kind: 'source', source: 'lib-jpegturbo/direct', expect: '=> 5/5 checks passed' },
    { id: 'lib-webp', kind: 'source', expect: '=> 9/9 checks passed' },
    { id: 'lib-webp-direct', kind: 'source', source: 'lib-webp/direct', expect: '=> 4/4 checks passed' },
    { id: 'lib-tiff', kind: 'source', expect: '=> 12/12 checks passed' },
    { id: 'lib-tiff-direct', kind: 'source', source: 'lib-tiff/direct', expect: '=> 4/4 checks passed' },
    { id: 'lib-proj', kind: 'source', expect: '=> 21/21 checks passed' },
    { id: 'lib-proj-direct', kind: 'source', source: 'lib-proj/direct', expect: '=> 5/5 checks passed' },
    { id: 'lib-curl', kind: 'source', expect: '=> 11/11 checks passed' },
    { id: 'lib-curl-direct', kind: 'source', source: 'lib-curl/direct', expect: '=> 5/5 checks passed' },
    { id: 'lib-spatialite', kind: 'source', expect: '=> 39/39 checks passed' },
    { id: 'lib-spatialite-direct', kind: 'source', source: 'lib-spatialite/direct', expect: '=> 5/5 checks passed' },
    { id: 'lib-geotiff', kind: 'source', expect: '=> 19/19 checks passed' },
    { id: 'lib-geotiff-direct', kind: 'source', source: 'lib-geotiff/direct', expect: '=> 5/5 checks passed' },
    { id: 'lib-openssl', kind: 'source', expect: '=> 25/25 checks passed' },
    { id: 'lib-openssl-direct', kind: 'source', source: 'lib-openssl/direct', expect: '=> 5/5 checks passed' },
    { id: 'lib-gdal', kind: 'source', expect: '=> 21/21 checks passed' },
    { id: 'lib-gdal-direct', kind: 'source', source: 'lib-gdal/direct', expect: '=> 5/5 checks passed' },
    // The playground's samples (tooling/learn/src/samples), built ahead of time so an unedited one runs in the
    // tutorial and the playground without a compile. `sample-<name>` builds that sample as the playground compiler
    // would, and its page (landing/demos/sample) runs the sample's main.js in the playground's sandbox.
    { id: 'sample-function', kind: 'sample', expect: '2 + 3 = 5' },
    { id: 'sample-class', kind: 'sample', expect: 'the counter is at 42' },
    { id: 'sample-rustfile', kind: 'sample', expect: 'in Fahrenheit: 70.7' },
    { id: 'sample-library', kind: 'sample', expect: 'select 1; is complete: 1' },
    { id: 'sample-numbers', kind: 'sample', expect: 'fibonacci(90) = 2880067194370816120' },
    { id: 'sample-vectors', kind: 'sample', expect: 'the: 2' },
    { id: 'sample-structs', kind: 'sample', expect: 'west 0 0' },
    { id: 'sample-lifetime', kind: 'sample', expect: 'after delete: 1' },
    { id: 'sample-inheritance', kind: 'sample', expect: 'the larger: 4' },
    { id: 'sample-callbacks', kind: 'sample', expect: 'applied twice: 400' },
    { id: 'sample-errors', kind: 'sample', expect: 'std::out_of_range: not between 0 and 100' },
    { id: 'sample-buffers', kind: 'sample', expect: '[255,191,127,0]' },
    { id: 'sample-limits', kind: 'sample', expect: 'int takes a number, got "seven"' },
    { id: 'sample-collections', kind: 'sample', expect: '{"Rust":4,"a":1,"file":4,"import":6}' },
    { id: 'sample-results', kind: 'sample', expect: 'abc throws abc is not a number' },
    { id: 'sample-zstd', kind: 'sample', expect: '1000 bytes become' },
    { id: 'sample-capi', kind: 'sample', expect: 'rows added: 2' },
    { id: 'sample-wrapper', kind: 'sample', expect: 'rows added: 2' },
    { id: 'sample-crate', kind: 'sample', expect: '1.4.2 true' },
    { id: 'sample-conan', kind: 'sample', expect: '1000 bytes pack into 1013' },
    { id: 'sample-files', kind: 'sample', expect: 'lines: 3' },
    { id: 'sample-worker', kind: 'sample', expect: 'timer ticks while C++ ran: 0' },
    { id: 'sample-calls', kind: 'sample', expect: 'sum 1250025000' },
    { id: 'sample-sqlite', kind: 'sample', expect: 'Geospatial: 4' },
    { id: 'sample-hero', kind: 'sample', expect: '2880067194370816120n' },
];

const log = (message) => process.stderr.write(`${message}\n`);

async function run(command, args, cwd) {
    try {
        return await execCommand(command, args, { cwd, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, env: { ...process.env, CI: '1' } });
    } catch (error) {
        throw new Error(`${command} ${args.join(' ')} failed in ${cwd}:\n${(error.stderr || error.stdout || error.message).slice(-2000)}`, {
            cause: error,
        });
    }
}

function copyDir(from, to) {
    fs.mkdirSync(to, { recursive: true });
    fs.cpSync(from, to, { recursive: true });
}

// Replace legacy URLs when present. verifyDemo checks the resulting page under its real subpath.
function patchFile(file, replacements) {
    let text = fs.readFileSync(file, 'utf8');
    let changed = false;
    for (const [from, to] of replacements) {
        if (text.includes(from)) {
            text = text.split(from).join(to);
            changed = true;
        }
    }
    if (changed) fs.writeFileSync(file, text);
    return changed;
}

function listJs(directory) {
    return fs
        .readdirSync(directory, { withFileTypes: true })
        .flatMap((entry) => (entry.isDirectory() ? listJs(path.join(directory, entry.name)) : [path.join(directory, entry.name)]))
        .filter((file) => file.endsWith('.js') && path.basename(file) !== 'crossbind.js');
}

// The generated boot code imports `/crossbind.js` and lets the runtime default `path` to the
// site root; both are rewritten to the demo's subpath. Vite emits a template literal, Rspack a
// plain string.
export function patchBundles(out, id) {
    const base = `/examples/${id}/`;
    const patched = listJs(out)
        .map((file) =>
            patchFile(file, [
                ['import(`/crossbind.js`)', `import(\`${base}crossbind.js\`)`],
                ['import("/crossbind.js")', `import("${base}crossbind.js")`],
                ['window.Crossbind.initNative({...e,', `window.Crossbind.initNative({path:'${base.slice(0, -1)}',...e,`],
            ]),
        )
        .filter(Boolean).length;
    return patched;
}

async function buildVite(project, id, out) {
    await run('npx', ['vite', 'build', '--base', `/examples/${id}/`], project);
    copyDir(path.join(project, 'dist'), out);
    patchBundles(out, id);
}

async function buildRspack(project, id, out) {
    await run('npm', ['run', 'build'], project);
    copyDir(path.join(project, 'dist'), out);
    patchBundles(out, id);
}

async function buildVanilla(project, id, out) {
    await run('npm', ['run', 'build'], project);
    fs.mkdirSync(path.join(out, 'dist'), { recursive: true });
    fs.copyFileSync(path.join(project, 'index.html'), path.join(out, 'index.html'));
    // The template boots with `path: './dist'`; the runtime turns any non-absolute path into a
    // root-relative one, so under a subpath it must be spelled out.
    if (!patchFile(path.join(out, 'index.html'), [["path: './dist'", `path: '/examples/${id}/dist'`]])) {
        throw new Error(`${id}: index.html no longer passes path: './dist'; the template changed shape.`);
    }
    const dist = path.join(project, 'dist');
    for (const name of fs.readdirSync(dist)) {
        if (/\.(js|wasm|txt)$/.test(name)) fs.copyFileSync(path.join(dist, name), path.join(out, 'dist', name));
    }
}

// A demo whose source is in the repository: compile it, copy the loader, the wasm and its own
// page, and report where the artifact landed so the home page can load it directly.
async function buildSource(project, id, out) {
    await run('npm', ['run', 'build'], project);
    fs.mkdirSync(path.join(out, 'dist'), { recursive: true });
    fs.copyFileSync(path.join(project, 'index.html'), path.join(out, 'index.html'));
    if (!patchFile(path.join(out, 'index.html'), [["path: './dist'", `path: '/examples/${id}/dist'`]])) {
        throw new Error(`${id}: index.html no longer passes path: './dist'; the demo changed shape.`);
    }
    // A library module's usage examples are ES modules its page imports and checks, against the
    // native versions this install pulled in.
    if (fs.existsSync(path.join(project, 'examples'))) copyDir(path.join(project, 'examples'), path.join(out, 'examples'));
    const nativeVersions = readNativeVersions(project);
    fs.writeFileSync(path.join(out, 'native-versions.js'), `export default ${JSON.stringify(nativeVersions)};\n`);
    const build = path.join(project, '.crossbind', 'build');
    // Libraries with runtime data (PROJ's proj.db, GDAL's tables) preload a `.data.txt` next to the wasm.
    const artifacts = fs.readdirSync(build).filter((name) => /\.browser\.(js|wasm|data\.txt)$/.test(name));
    for (const name of artifacts) fs.copyFileSync(path.join(build, name), path.join(out, 'dist', name));
    const script = artifacts.find((name) => name.endsWith('.js'));
    const wasm = artifacts.find((name) => name.endsWith('.wasm'));
    if (!script || !wasm) throw new Error(`${id}: the build produced no browser artifact.`);
    const bytes = artifacts.reduce((total, name) => total + fs.statSync(path.join(build, name)).size, 0);
    return { script: `/examples/${id}/dist/${script}`, path: `/examples/${id}/dist`, bytes, nativeVersions };
}

const SAMPLES_ROOT = path.join(REPOSITORY_ROOT, 'tooling', 'learn', 'src', 'samples');
// The playground compiler's template: what every compile starts from, with the locks that pin its Conan recipes and
// crates. A sample with no native file and no package runs the template's C++, as tooling/learn/src/samples.js does.
const COMPILER_TEMPLATE = path.join(REPOSITORY_ROOT, 'tooling', 'cloud', 'compiler', 'template');
const SAMPLE_PAGE = path.join(REPOSITORY_ROOT, 'landing', 'demos', 'sample', 'index.html');
// The playground's own runner, beside each sample's page, so the page runs the sample as the playground does: its
// sandbox.js and every module that imports.
const RUNNER_FILES = ['sandbox.js', 'modules.js', 'text.js'].map((name) => `tooling/learn/src/${name}`);
export const PLAYGROUND_RUNNER = RUNNER_FILES.map((file) => path.join(REPOSITORY_ROOT, file));
// The page the runner frames, which the site serves at SANDBOX_URL.
const SANDBOX_PAGE = path.join(REPOSITORY_ROOT, 'tooling', 'learn', 'src', 'sandbox.html');

const sampleOf = (demo) => demo.id.replace(/^sample-/, '');

// Dotfiles such as .DS_Store stay out, as they do from the page's import.meta.glob.
function filesUnder(dir, prefix = '') {
    return fs
        .readdirSync(dir, { withFileTypes: true })
        .filter((entry) => !entry.name.startsWith('.'))
        .flatMap((entry) =>
            entry.isDirectory()
                ? filesUnder(path.join(dir, entry.name), `${prefix}${entry.name}/`)
                : [[`${prefix}${entry.name}`, fs.readFileSync(path.join(dir, entry.name), 'utf8')]],
        );
}

// A sample as the playground holds it: main.js, its native files and the ids of its packages. `dir` holds the files of
// one that is not the playground's own, of no package.
export function sampleProject(sample, dir = path.join(SAMPLES_ROOT, sample)) {
    const own = Object.fromEntries(filesUnder(dir));
    const packages = SAMPLE_LIST.find(({ id }) => id === sample)?.packages ?? [];
    const binds = packages.length > 0 || Object.keys(own).some((name) => name.startsWith('native/'));
    const native = binds ? {} : Object.fromEntries(filesUnder(path.join(COMPILER_TEMPLATE, 'src', 'native'), 'native/'));
    return { files: { ...own, ...native }, packages: [...packages] };
}

const TEMPLATE_LOCKS = ['conan.lock', 'crossbind.cargo.lock'].map((name) => path.join(COMPILER_TEMPLATE, name));

// Recorded with the build and compared before a deploy, so a sample never ships a module older than what goes into
// it: its files, its packages as the catalog pins them, the config the compiler writes and the template's locks.
export function sampleSourceHash(sample, dir) {
    const { files, packages } = sampleProject(sample, dir);
    const ids = [...packages].sort();
    const hash = crypto.createHash('sha256');
    Object.keys(files)
        .sort()
        .forEach((name) => hash.update(`${name}\0${files[name]}\0`));
    hash.update(`${JSON.stringify(packagesFor(ids))}\0${configSource(ids, Object.keys(files))}\0`);
    TEMPLATE_LOCKS.forEach((file) => hash.update(fs.readFileSync(file)));
    return hash.digest('hex');
}

// What a demo is built with besides its own files.
const BUILDER_INPUTS = ['scripts/site/build-example-demos.mjs', 'scripts/site/native-versions.mjs'];
// What every sample takes from this repository besides its project: crossbind and the Rust kit as the compiler image
// carries them, the lockfile and settings they deploy with, the compiler's packages and the playground's runner.
const SAMPLE_INPUTS = [
    'core/crossbind',
    'extensions/cargo',
    'extensions/conan',
    'extensions/metro',
    'extensions/rollup',
    'extensions/rust',
    'extensions/vite',
    'extensions/webpack',
    'tooling/cloud/compiler',
    'tooling/cloud/scripts/node-modules.mjs',
    'landing/demos/sample',
    ...RUNNER_FILES,
    'tooling/learn/src/project.js',
    'package.json',
    'pnpm-workspace.yaml',
    'pnpm-lock.yaml',
];

// The files under each path that a checkout holds, by name and content; what git ignores, an install say, stays out.
export function treeHash(paths, root = REPOSITORY_ROOT) {
    const listed = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard', '--', ...paths], {
        cwd: root,
        encoding: 'utf8',
    });
    const hash = crypto.createHash('sha256');
    [...new Set(listed.split('\0').filter(Boolean))]
        .filter((file) => fs.statSync(path.join(root, file), { throwIfNoEntry: false })?.isFile())
        .sort()
        .forEach((file) =>
            hash
                .update(`${file}\0`)
                .update(fs.readFileSync(path.join(root, file)))
                .update('\0'),
        );
    return hash.digest('hex');
}

// What a demo's files are made from: its entry, the channel and the builder, then a source demo's directory or a
// sample's project and what it takes from this repository. A demo from npm is also bound to the crossbind its record
// shows, which reusableEntry compares.
export function demoFingerprint(demo, { distTag, builder, samples }) {
    const hash = crypto.createHash('sha256').update(`${JSON.stringify(demo)}\0${distTag}\0${builder}\0`);
    if (demo.kind === 'source') hash.update(treeHash([`landing/demos/${demo.source ?? demo.id}`]));
    if (demo.kind === 'sample') hash.update(`${sampleSourceHash(sampleOf(demo))}\0${samples}`);
    return hash.digest('hex');
}

// A demo is already built while its record names the same inputs and, for one installed from npm, the crossbind the
// channel resolves to now.
export function reusableEntry(demo, record, { fingerprint, version }) {
    if (record?.fingerprint !== fingerprint) return null;
    return demo.kind === 'sample' || record.demo.crossbind === version ? record.demo : null;
}

// A demo dropped from DEMOS would otherwise live on in a restored cache, and in the deployed site.
export function removeDroppedDemos(root = DEMOS_ROOT) {
    if (!fs.existsSync(root)) return;
    fs.readdirSync(root)
        .filter((name) => !DEMOS.some((demo) => demo.id === name) && fs.existsSync(path.join(root, name, RECORD_NAME)))
        .forEach((name) => fs.rmSync(path.join(root, name), { recursive: true, force: true }));
}

// The sample in the compiler's template as a compile writes it (tooling/cloud/compiler/compile.js), with crossbind and
// the packages in node_modules: inside the project, which is all a build's container sees.
function writeSampleProject(sample, project, { cli, modules }, dir) {
    const { files, packages } = sampleProject(sample, dir);
    copyDir(COMPILER_TEMPLATE, project);
    fs.cpSync(modules, path.join(project, 'node_modules'), { recursive: true, verbatimSymlinks: true });
    fs.cpSync(cli, path.join(project, 'node_modules', 'crossbind'), { recursive: true, verbatimSymlinks: true });
    fs.rmSync(path.join(project, 'src', 'native'), { recursive: true, force: true });
    Object.entries(files).forEach(([name, text]) => {
        const file = path.join(project, 'src', name);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, text);
    });
    fs.writeFileSync(path.join(project, 'crossbind.config.js'), configSource([...packages].sort(), Object.keys(files)));
}

// crossbind and every package the compiler image carries, set up once for all the samples; a port's config reaches
// the ports it depends on, so they come as the image has them.
function sampleModules(workspace) {
    const cli = path.join(workspace, 'crossbind');
    const modules = path.join(workspace, 'node_modules');
    deployCli(cli);
    packModules(modules);
    withRepositoryDescriptors(modules);
    return { cli, modules };
}

// Each port package of this repository by its name, with its folder.
function portFolders() {
    const ports = path.join(REPOSITORY_ROOT, 'ports');
    return new Map(
        fs
            .readdirSync(ports, { withFileTypes: true })
            .filter((entry) => entry.isDirectory())
            .flatMap(({ name }) => fs.readdirSync(path.join(ports, name)).map((dir) => path.join(ports, name, dir)))
            .filter((dir) => fs.existsSync(path.join(dir, 'package.json')))
            .map((dir) => [JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8')).name, dir]),
    );
}

// Until compiler/packages.js pins ports released with their crossbind.extension.js, and the pin PR takes this out: a
// pinned family package without one takes this repository's, and its packages this repository's configs, over npm's.
function withRepositoryDescriptors(modules) {
    const folders = portFolders();
    const installed = fs
        .readdirSync(path.join(modules, '@crossbind'))
        .map((dir) => `@crossbind/${dir}`)
        .filter((name) => folders.has(name));
    const families = installed.filter(
        (name) =>
            fs.existsSync(path.join(folders.get(name), 'crossbind.extension.js')) &&
            !fs.existsSync(path.join(modules, name, 'crossbind.extension.js')),
    );
    families.forEach((family) => {
        const port = path.dirname(folders.get(family));
        const manifestFile = path.join(modules, family, 'package.json');
        const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));
        const { extension } = JSON.parse(fs.readFileSync(path.join(folders.get(family), 'package.json'), 'utf8')).crossbind;
        fs.copyFileSync(path.join(folders.get(family), 'crossbind.extension.js'), path.join(modules, family, 'crossbind.extension.js'));
        fs.writeFileSync(manifestFile, JSON.stringify({ ...manifest, crossbind: { ...manifest.crossbind, extension } }, null, 4));
        installed
            .filter((name) => path.dirname(folders.get(name)) === port && fs.existsSync(path.join(folders.get(name), 'crossbind.config.js')))
            .forEach((name) => fs.copyFileSync(path.join(folders.get(name), 'crossbind.config.js'), path.join(modules, name, 'crossbind.config.js')));
        log(`${family}@${manifest.version} has no crossbind.extension.js: its descriptor and its packages' configs are this repository's`);
    });
}

// A playground sample's module, built with this repository's crossbind as the playground compiler builds it: its
// loader, its wasm and the list of what main.js imports, in `dist`. Answers the loader's and the wasm's bytes.
async function buildSampleModule(project, dist) {
    const cli = path.join(project, 'node_modules', 'crossbind', 'src', 'bin.js');
    await run(
        process.execPath,
        [cli, 'build', '-p', 'wasm', '-a', 'wasm32', '-r', 'st', '-e', 'browser', '-b', 'release', '--bind-imports'],
        project,
    );
    const build = path.join(project, '.crossbind', 'build');
    fs.mkdirSync(dist, { recursive: true });
    fs.copyFileSync(path.join(build, 'playground-wasm-wasm32-st-release.browser.js'), path.join(dist, 'sample.js'));
    fs.copyFileSync(path.join(build, 'playground-wasm-wasm32-st-release.browser.wasm'), path.join(dist, 'sample.wasm'));
    fs.copyFileSync(path.join(build, 'browser', 'imports.json'), path.join(dist, 'imports.json'));
    return ['sample.js', 'sample.wasm'].reduce((total, name) => total + fs.statSync(path.join(dist, name)).size, 0);
}

// A playground sample, with the list of what main.js imports. Its page runs main.js in the playground's sandbox.
async function buildSample(project, id, out) {
    const dist = path.join(out, 'dist');
    const bytes = await buildSampleModule(project, dist);
    fs.copyFileSync(path.join(project, 'src', 'main.js'), path.join(out, 'main.js'));
    fs.writeFileSync(path.join(out, 'scripts.json'), JSON.stringify(scriptsOf(sampleProject(sampleOf({ id })))));
    fs.copyFileSync(SAMPLE_PAGE, path.join(out, 'index.html'));
    PLAYGROUND_RUNNER.forEach((file) => fs.copyFileSync(file, path.join(out, path.basename(file))));
    const base = `/examples/${id}/dist`;
    return {
        script: `${base}/sample.js`,
        wasm: `${base}/sample.wasm`,
        imports: `${base}/imports.json`,
        path: base,
        bytes,
        sources: sampleSourceHash(sampleOf({ id })),
    };
}

const BUILDERS = { vite: buildVite, vanilla: buildVanilla, rspack: buildRspack, source: buildSource, sample: buildSample };

// The demo sources carry `beta` so they install from the prerelease channel by default; a site
// built from another channel has to install that channel's packages instead.
function pinDependencies(file, distTag) {
    const manifest = JSON.parse(fs.readFileSync(file, 'utf8'));
    for (const field of ['dependencies', 'devDependencies']) {
        for (const [name, range] of Object.entries(manifest[field] ?? {})) {
            if (range === 'beta') manifest[field][name] = distTag;
        }
    }
    fs.writeFileSync(file, `${JSON.stringify(manifest, null, 4)}\n`);
}

// Loads the demo from its subpath on a throwaway static server; a failed request or an empty
// page fails the build.
async function verifyDemo(id) {
    // The workspace carries Playwright through the e2e packages, not at the root.
    const { createRequire } = await import('node:module');
    const require = createRequire(path.join(REPOSITORY_ROOT, 'e2e', 'web-vite', 'package.json'));
    const { chromium } = require('@playwright/test');
    const http = await import('node:http');
    const root = path.join(REPOSITORY_ROOT, 'landing', 'public');
    const types = {
        '.html': 'text/html',
        '.js': 'text/javascript',
        '.wasm': 'application/wasm',
        '.css': 'text/css',
        '.svg': 'image/svg+xml',
        '.txt': 'text/plain',
    };
    // Only this machine's browser asks it, and only for files under root and the sandbox page a sample's page frames.
    const server = http.createServer((request, response) => {
        const url = decodeURIComponent(request.url.split('?')[0]);
        let file = url === SANDBOX_URL ? SANDBOX_PAGE : path.join(root, url);
        if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
        if ((file !== SANDBOX_PAGE && !file.startsWith(`${root}${path.sep}`)) || !fs.existsSync(file)) {
            response.writeHead(404);
            response.end('404');
            return;
        }
        response.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' });
        fs.createReadStream(file).pipe(response);
    });
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const port = server.address().port;
    // Playwright's own browser download is absent on a machine that never ran `playwright
    // install`; the system Chrome answers the only question this check asks, which is whether the
    // demo loads and renders under its subpath.
    const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
    try {
        const page = await browser.newPage();
        const failed = [];
        page.on('requestfailed', (request) => failed.push(request.url()));
        page.on('response', (response) => {
            if (response.status() >= 400) failed.push(`${response.status()} ${response.url()}`);
        });
        await page.goto(`http://127.0.0.1:${port}/examples/${id}/`, { waitUntil: 'networkidle' });
        await page.waitForFunction(() => document.body.innerText.includes('=>'), null, { timeout: 30000 }).catch(() => {});
        const shown = await page.evaluate(() => document.body.innerText);
        const text = shown.replace(/\s+/g, ' ').trim();
        if (failed.length) throw new Error(`${id}: requests failed under the subpath: ${failed.join(', ')}`);
        if (!text.includes('=>')) throw new Error(`${id}: the page did not render its C++ result; saw "${text.slice(0, 120)}"`);
        return { text, shown };
    } finally {
        await browser.close();
        server.close();
    }
}

// What a page that missed its expectation shows: a library page's FAIL lines and its "=>" line, else how it starts.
export function mismatchReport(shown) {
    const told = shown.split('\n').filter((line) => line.startsWith('FAIL') || line.includes('=>'));
    return told.length ? told.join('\n') : shown.replace(/\s+/g, ' ').trim().slice(0, 120);
}

// Deploy-time check: the page's live frames must be the same crossbind version the site says it
// is, and every demo the builder knows must be present, so a partial `--only` run or a stale
// public/examples/ never ships. `distRoot` is the built site; the demo pages live under it. The
// playground's samples are built from this repository, as the playground compiler is, so their
// sources hash keeps them current instead of the published version.
export function assertDemosMatchSnapshot(manifest, snapshot, { distRoot = null } = {}) {
    const demos = Array.isArray(manifest?.demos) ? manifest.demos : null;
    if (!demos) throw new Error(`no live demos manifest; run \`pnpm --filter @crossbind/landing demos\` before deploying.`);
    const byId = new Map(demos.map((demo) => [demo.id, demo]));
    const missing = DEMOS.map((demo) => demo.id).filter((id) => !byId.has(id));
    if (missing.length) throw new Error(`live demos missing: ${missing.join(', ')}; rerun the demo build.`);
    const stale = DEMOS.filter((demo) => demo.kind !== 'sample')
        .map((demo) => byId.get(demo.id))
        .filter((demo) => demo.crossbind !== snapshot.version);
    if (stale.length) {
        throw new Error(
            `live demos built with crossbind ${stale.map((demo) => `${demo.id}@${demo.crossbind}`).join(', ')} but the site resolved ${snapshot.version}; rerun the demo build.`,
        );
    }
    const outdated = DEMOS.filter((demo) => demo.kind === 'sample' && byId.get(demo.id).sources !== sampleSourceHash(sampleOf(demo)));
    if (outdated.length) {
        throw new Error(
            `playground samples changed after their modules were built: ${outdated.map((demo) => demo.id).join(', ')}; rerun the demo build.`,
        );
    }
    if (distRoot) {
        const absent = DEMOS.map((demo) => demo.id).filter((id) => !fs.existsSync(path.join(distRoot, 'examples', id, 'index.html')));
        if (absent.length) throw new Error(`live demos not in the build: ${absent.join(', ')}; rebuild the site.`);
    }
    return manifest;
}

export async function buildExampleDemos({ channel, only = null } = {}) {
    const distTag = channelDistTag(channel);
    const suffix = distTagSuffix(channel);
    const workspace = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-demos-'));
    const version = (await run('npm', ['view', `crossbind@${distTag}`, 'version'], workspace)).stdout.trim();
    const inputs = { distTag, builder: treeHash(BUILDER_INPUTS), samples: treeHash(SAMPLE_INPUTS) };
    removeDroppedDemos();
    const built = [];
    let samples = null;
    for (const demo of DEMOS.filter((entry) => !only || only.includes(entry.id))) {
        const out = path.join(DEMOS_ROOT, demo.id);
        const recordFile = path.join(out, RECORD_NAME);
        const fingerprint = demoFingerprint(demo, inputs);
        const record =
            fs.existsSync(recordFile) && fs.existsSync(path.join(out, 'index.html')) ? JSON.parse(fs.readFileSync(recordFile, 'utf8')) : null;
        const reused = reusableEntry(demo, record, { fingerprint, version });
        if (reused) {
            log(`${demo.id}: unchanged since its last build, kept`);
            built.push(reused);
            continue;
        }
        const project = path.join(workspace, demo.id);
        if (demo.kind === 'source') {
            const source = demo.source ?? demo.id;
            log(`${demo.id}: building landing/demos/${source} against npm ${distTag}`);
            copyDir(path.join(REPOSITORY_ROOT, 'landing', 'demos', source), project);
            pinDependencies(path.join(project, 'package.json'), distTag);
        } else if (demo.kind === 'sample') {
            log(`${demo.id}: building a playground sample with this repository's crossbind`);
            samples ??= sampleModules(workspace);
            writeSampleProject(sampleOf(demo), project, samples);
        } else {
            log(`${demo.id}: npm create crossbind${suffix} -- ${demo.id} ${demo.args.join(' ')}`);
            await run('npm', ['create', `crossbind${suffix}`, '--', demo.id, ...demo.args], workspace);
        }
        if (demo.kind !== 'sample') await run('npm', ['install', '--no-audit', '--no-fund'], project);
        // crossbind is usually a transitive dependency (through the bundler plugin), so read the
        // installed package directly instead of asking npm ls, which exits non-zero for those.
        const installed = path.join(project, 'node_modules', 'crossbind', 'package.json');
        const crossbindVersion = fs.existsSync(installed) ? JSON.parse(fs.readFileSync(installed, 'utf8')).version : null;
        fs.rmSync(out, { recursive: true, force: true });
        const artifact = await BUILDERS[demo.kind](project, demo.id, out);
        const { text: onScreen, shown } = await verifyDemo(demo.id);
        if (demo.expect && !onScreen.includes(demo.expect)) {
            throw new Error(`${demo.id}: expected "${demo.expect}" on the page, saw:\n${mismatchReport(shown)}`);
        }
        // A sample's page ends with "=> done" only once its whole main.js ran.
        if (demo.kind === 'sample' && !onScreen.endsWith('=> done')) {
            throw new Error(`${demo.id}: main.js did not run to its end; saw "${onScreen.slice(-120)}"`);
        }
        log(`${demo.id}: ok - "${onScreen.slice(0, 80)}"`);
        const entry = { id: demo.id, href: `/examples/${demo.id}/`, crossbind: crossbindVersion, onScreen, ...(artifact ?? {}) };
        fs.writeFileSync(recordFile, `${JSON.stringify({ fingerprint, demo: entry }, null, 2)}\n`);
        built.push(entry);
    }
    // A partial run (--only) keeps the other demos already on disk in the manifest.
    const manifestFile = path.join(DEMOS_ROOT, MANIFEST_NAME);
    const previous = fs.existsSync(manifestFile) ? (JSON.parse(fs.readFileSync(manifestFile, 'utf8')).demos ?? []) : [];
    const kept = previous.filter(
        (demo) => !built.some((entry) => entry.id === demo.id) && fs.existsSync(path.join(DEMOS_ROOT, demo.id, 'index.html')),
    );
    const order = DEMOS.map((demo) => demo.id);
    const demos = [...kept, ...built].sort((left, right) => order.indexOf(left.id) - order.indexOf(right.id));
    const manifest = { builtAt: new Date().toISOString(), distTag, demos };
    fs.mkdirSync(DEMOS_ROOT, { recursive: true });
    fs.writeFileSync(path.join(DEMOS_ROOT, MANIFEST_NAME), `${JSON.stringify(manifest, null, 2)}\n`);
    return manifest;
}

// What a sample's module carries, as `crossbind licenses` lists a wasm build's, in `file`. Answers its hash.
async function writeSampleLicenses(project, file) {
    const cli = path.join(project, 'node_modules', 'crossbind', 'src', 'bin.js');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    await run(process.execPath, [cli, 'licenses', '--platform', 'wasm', '--json', file], project);
    return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

// The playground's samples alone, each one's module as the demo build makes it, for the crossbind app (app/), which
// carries them in `root`/<sample>/ beside samples.json: the sources each was built from, its bytes and its licenses'
// hash. The licenses of what each carries go to `licensesRoot`/<sample>.json, which the app's build reads. `others`
// are the app's own, { id, dir }, built beside them.
export async function buildSampleModules(root, licensesRoot, others = []) {
    const workspace = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-samples-'));
    const modules = sampleModules(workspace);
    fs.rmSync(root, { recursive: true, force: true });
    fs.rmSync(licensesRoot, { recursive: true, force: true });
    const samples = [];
    for (const { id, dir } of [...SAMPLE_LIST, ...others]) {
        log(`sample-${id}: building a playground sample with this repository's crossbind`);
        const project = path.join(workspace, id);
        const dist = path.join(root, id);
        writeSampleProject(id, project, modules, dir);
        const bytes = await buildSampleModule(project, dist);
        const licenses = await writeSampleLicenses(project, path.join(licensesRoot, `${id}.json`));
        samples.push({ id, sources: sampleSourceHash(id, dir), bytes, licenses });
    }
    fs.writeFileSync(path.join(root, 'samples.json'), `${JSON.stringify({ samples }, null, 2)}\n`);
    fs.rmSync(workspace, { recursive: true, force: true });
    return samples;
}

async function main(argv) {
    const valueOf = (flag) => {
        const index = argv.indexOf(flag);
        return index === -1 ? undefined : argv[index + 1];
    };
    const configFile = valueOf('--config');
    let channel = valueOf('--channel');
    if (!channel && configFile) channel = (await import(pathToFileURL(path.resolve(configFile)).href)).default.channel;
    if (!channel) throw new Error('Pass --channel <beta|rc|stable> or --config <release.config.js>.');
    const only = valueOf('--only')?.split(',');
    const manifest = await buildExampleDemos({ channel, only });
    log(`Wrote ${path.join(DEMOS_ROOT, MANIFEST_NAME)}: ${manifest.demos.length} demos.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    main(process.argv.slice(2)).catch((error) => {
        process.stderr.write(`${error.message}\n`);
        process.exit(1);
    });
}
