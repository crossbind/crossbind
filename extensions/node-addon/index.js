// A Node-API module that a loader picks for the running machine.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import commonjs from '@rollup/plugin-commonjs';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import virtual from '@rollup/plugin-virtual';
import { rollup } from 'rollup';
import { cmake } from 'crossbind/kit';
import scopedEmbind from './scopedEmbind.js';

const folderOf = (name) => path.dirname(fs.realpathSync(fileURLToPath(import.meta.resolve(`${name}/package.json`))));
const NAPI = folderOf('@crossbind/core-embind-napi');
const JSI = folderOf('@crossbind/core-embind-jsi');
// Any machine that runs Node, an outsider's too: of Apple's that is macOS alone.
const isDesktop = ({ os, vendor }) => !['emscripten', 'wasi', 'android'].includes(os) && (vendor !== 'apple' || os === 'macos');
const debugOf = ({ buildType }) => (buildType === 'debug' ? '.debug' : '');
const addonOf = ({ project }, machine, target) => `${project.name}.${machine}${debugOf(target)}.node`;
const loaderOf = ({ project }, target) => `${project.name}.native${debugOf(target)}.cjs`;
// A project may publish each machine's addon as a package of its own, one of its optional dependencies: the file says which.
function packaged({ project, machine }) {
    const manifest = JSON.parse(fs.readFileSync(`${project.root}/package.json`, 'utf8'));
    const name = `${manifest.name}-${machine.name}`;
    return Object.hasOwn(manifest.optionalDependencies ?? {}, name) ? name : undefined;
}

async function bundle(input, file, plugins) {
    const made = await rollup({ input, plugins, onwarn: () => {} });
    try {
        await made.write({ file, format: 'cjs', exports: 'default' });
    } finally {
        await made.close();
    }
}

// Read the texts and versions from the same packages as the compiler and loader.
function bundled({ platform, crossbind }) {
    const version = root => JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version;
    const text = (root, file) => fs.readFileSync(path.join(root, file), 'utf8').trim();
    const rows = [
        { ...crossbind, licenseNotes: 'the embind-jsi and embind-napi runtime and the bindings crossbind generates' },
        {
            name: 'emscripten-embind', npmName: '@crossbind/core-embind-jsi', version: version(JSI),
            license: 'MIT OR NCSA', sourceUrl: 'https://github.com/emscripten-core/emscripten',
            licenseNotes: "Emscripten's embind, adapted by @crossbind/core-embind-jsi",
            licenseText: text(JSI, 'LICENSE'), isRuntime: true,
        },
    ];
    if (platform) rows.push({
        name: 'node-api-jsi', npmName: '@crossbind/core-embind-napi', version: version(NAPI),
        license: 'MIT', sourceUrl: 'https://github.com/microsoft/node-api-jsi',
        licenseNotes: 'JSI over Node-API, with the local patches @crossbind/core-embind-napi lists',
        licenseText: text(NAPI, 'third_party/node-api-jsi/LICENSE'),
    });
    return rows;
}

const addon = {
    bundled,
    runsOn: ({ machine }) => isDesktop(machine),
    binding: { nodeDev: { platform: 'host', format: 'napi' }, compileFlags: [`-I${JSI}/cpp/src`, `-I${NAPI}/third_party/node-api-jsi/jsi`] },
    packaged,
    inputs: () => [JSI, NAPI],
    build(context) {
        const { machine, link, work } = context;
        const file = addonOf(context, machine.name, context);
        fs.rmSync(`${work}/${file}`, { force: true });
        cmake({ ...context, source: `${NAPI}/cpp`, args: [`-DCROSSBIND_ADDON_FILE=${file}`, `-DCROSSBIND_JSI_ROOT=${JSI}`, `-DCROSSBIND_LINK_ARGS=${link.join(';')}`] });
        return [file];
    },
    // One loader for every machine's addon, also for those another machine builds.
    async assemble(context) {
        const { project, targets, data, work } = context;
        const files = [];
        for (const buildType of new Set(targets.filter(({ files: made }) => made).map((target) => target.buildType))) {
            const alike = targets.filter((target) => target.buildType === buildType);
            const packaged = alike.filter((target) => target.package);
            const config = {
                env: Object.fromEntries((packaged.length ? packaged : alike).map(({ machine, env }) => [machine.name, env])),
                general: { name: project.name },
                paths: { addon: addonOf(context, '{platform}-{arch}', { buildType }), ...(packaged.length ? { addonPackage: `${project.packageName}-{platform}-{arch}` } : {}) },
            };
            const loader = loaderOf(context, { buildType });
            await bundle(`${NAPI}/js/loader.js`, `${work}/${loader}`, [
                virtual({ 'crossbind/systemConfig': `export default ${JSON.stringify(config)};` }), scopedEmbind(`${JSI}/js/embind.js`), nodeResolve(), commonjs(),
            ]);
            files.push(loader);
        }
        // Each platform package can supply the same data tree (proj.db, CA certificates).
        // Use the first target for each destination, keeping conflicts within that target visible.
        const owners = new Map();
        for (const target of targets) {
            if (!target.package) continue;
            for (const to of Object.values(target.data ?? {})) {
                if (!owners.has(to)) owners.set(to, target.data);
            }
        }
        const shared = Object.entries(data).filter(([from, to]) => !owners.has(to) || owners.get(to)[from] === to);
        return Object.fromEntries([...files.map((file) => [file, file]), ...shared.map(([from, to]) => [from, `data/${to}`])]);
    },
    entry: (context) => {
        const loader = loaderOf(context, context.targets.find(({ buildType }) => buildType === 'release') ?? context.targets[0]);
        return { file: 'node/napi.mjs', hooks: true, imports: ["import { createRequire } from 'node:module';", `const boot = createRequire(import.meta.url)(${JSON.stringify('../' + loader)});`], config: 'config' };
    },
};

export default (options = {}) => ({ name: 'node-addon', contract: 13, root: import.meta.dirname, options, outputs: { 'node-addon': addon } });
