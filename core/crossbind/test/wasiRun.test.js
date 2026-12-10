import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import upath from 'upath';
import {
    afterEach, beforeEach, describe, test, expect,
} from 'vitest';
import { guestOf, mergeSpecs } from '../src/runtime/wasiRun.mjs';
import { makeRoot, writeFiles } from './libraryTree.js';

// Shaped like the gdal recipe: the data and the bulk of the environment are declared once for
// every platform, and each platform adds its own knob on top.
const TARGET_SPECS = [
    {
        specs: {
            data: { 'share/gdal': 'gdal' },
            env: { GDAL_DATA: '_CROSSBIND_DATA_PATH_/gdal', CPL_LOG_ERRORS: 'ON' },
        },
    },
    { platform: 'wasm', specs: { env: { GDAL_NUM_THREADS: 'ALL_CPUS' } } },
    { platform: 'wasi', specs: { data: { 'share/extra': 'extra' }, env: { GDAL_CACHEMAX: '64' } } },
];

const WASI = {
    platform: 'wasi', arch: 'wasm32', runtime: 'st', buildType: 'release',
};
const WASM = {
    platform: 'wasm', arch: 'wasm32', runtime: 'st', buildType: 'release', runtimeEnv: 'node',
};

describe('mergeSpecs', () => {
    test('a platform block adds to the shared environment instead of replacing it', () => {
        expect(mergeSpecs(TARGET_SPECS, WASI).env).toEqual({
            GDAL_DATA: '_CROSSBIND_DATA_PATH_/gdal',
            CPL_LOG_ERRORS: 'ON',
            GDAL_CACHEMAX: '64',
        });
    });

    test('another platform gets its own knob and none of the wasi one', () => {
        expect(mergeSpecs(TARGET_SPECS, WASM).env).toEqual({
            GDAL_DATA: '_CROSSBIND_DATA_PATH_/gdal',
            CPL_LOG_ERRORS: 'ON',
            GDAL_NUM_THREADS: 'ALL_CPUS',
        });
    });

    test('data mounts merge the same way', () => {
        expect(mergeSpecs(TARGET_SPECS, WASI).data).toEqual({ 'share/gdal': 'gdal', 'share/extra': 'extra' });
        expect(mergeSpecs(TARGET_SPECS, WASM).data).toEqual({ 'share/gdal': 'gdal' });
    });

    test('a later block still wins on a key it redefines', () => {
        const specs = [
            { specs: { env: { GDAL_CACHEMAX: '64' } } },
            { platform: 'wasi', specs: { env: { GDAL_CACHEMAX: '128' } } },
        ];
        expect(mergeSpecs(specs, WASI).env.GDAL_CACHEMAX).toBe('128');
    });

    test('scalar fields keep last-wins, which is what the build relies on', () => {
        const specs = [
            { specs: { libType: 'static' } },
            { platform: 'android', specs: { libType: 'shared' } },
        ];
        const android = {
            platform: 'android', arch: 'arm64-v8a', runtime: 'mt', buildType: 'release',
        };
        expect(mergeSpecs(specs, android).libType).toBe('shared');
    });

    test('no declarations yields empty maps rather than undefined', () => {
        expect(mergeSpecs(undefined, WASI)).toMatchObject({ data: {}, env: {} });
        expect(mergeSpecs([], WASI)).toMatchObject({ data: {}, env: {} });
    });
});

describe('guestOf', () => {
    const PREBUILT = 'dist/prebuilt/wasi-wasm32-st-release';
    const GDAL = { data: { 'share/gdal': 'gdal' }, env: { GDAL_DATA: '_CROSSBIND_DATA_PATH_/gdal' } };
    const PROJ = { data: { 'share/proj': 'proj' }, env: { PROJ_DATA: '_CROSSBIND_DATA_PATH_/proj' } };

    let root;
    beforeEach(() => {
        root = makeRoot();
    });
    afterEach(() => {
        fs.rmSync(root, { recursive: true, force: true });
    });

    const installed = (packageName) => upath.join(root, 'node_modules', packageName);

    // A package with the config a library's mergeConfig gives it and, when it is built for wasi, a wasi prebuilt holding
    // the data its specs declare.
    function writePackage(dir, packageName, {
        name, specs = {}, dependencies = {}, isWasi = true,
    }) {
        const folders = isWasi ? [PREBUILT, ...Object.keys(specs.data ?? {}).map((source) => `${PREBUILT}/${source}`)] : [];
        writeFiles(dir, {
            'package.json': { name: packageName, version: '1.0.0', dependencies },
            'crossbind.config.js': `export default { general: { name: '${name}' }, paths: { config: import.meta.url }, targetSpecs: [{ specs: ${JSON.stringify(specs)} }] };\n`,
            ...Object.fromEntries(folders.map((folder) => [`${folder}/.keep`, ''])),
        });
        return dir;
    }

    // gdal's tools as their package ships them, linking proj's wasi package as their package.json names it.
    function writeTools() {
        writePackage(installed('@t/proj-wasi'), '@t/proj-wasi', { name: 'proj', specs: PROJ });
        return writePackage(installed('@t/gdal-standalone-wasi'), '@t/gdal-standalone-wasi', {
            name: 'gdal', specs: GDAL, dependencies: { '@t/proj-wasi': '1.0.0' },
        });
    }

    const configOf = async (dir) => (await import(pathToFileURL(upath.join(dir, 'crossbind.config.js')).href)).default;

    // Each mount as the folder it takes, from the scratch root, and where the guest finds it. Both sides are real paths,
    // as Windows spells a short name such as RUNNER~1 in full in one of them only.
    const mountsOf = (mounts) => mounts.map((mount) => {
        const [, host, guest] = mount.match(/^--dir=(.+)::(.+)$/);
        return [upath.relative(fs.realpathSync.native(root), fs.realpathSync.native(host)), guest];
    });

    const TOOLS_MOUNTS = [
        [`node_modules/@t/gdal-standalone-wasi/${PREBUILT}/share/gdal`, '/data/gdal'],
        [`node_modules/@t/proj-wasi/${PREBUILT}/share/proj`, '/data/proj'],
    ];

    test('a command mounts the data, and sets the environment, of the libraries its package links', async () => {
        const tools = writeTools();
        const { mounts, env } = await guestOf(tools, await configOf(tools), WASI, {});
        expect(mountsOf(mounts)).toEqual(TOOLS_MOUNTS);
        expect(env).toEqual({ GDAL_DATA: '/data/gdal', PROJ_DATA: '/data/proj' });
    });

    test("a library's data path stays when the host sets the variable, as the guest sees no host path", async () => {
        const tools = writeTools();
        const openssl = writePackage(installed('@t/openssl-standalone-wasi'), '@t/openssl-standalone-wasi', {
            name: 'openssl', specs: { data: { ssl: 'ssl' }, env: { OPENSSL_CONF: '_CROSSBIND_DATA_PATH_/ssl/openssl.cnf' } },
        });

        const gdal = await guestOf(tools, await configOf(tools), WASI, { GDAL_DATA: '/usr/share/gdal', PROJ_DATA: '/opt/homebrew/share/proj' });
        const ssl = await guestOf(openssl, await configOf(openssl), WASI, { OPENSSL_CONF: '/etc/ssl/openssl.cnf' });

        expect(gdal.env).toEqual({ GDAL_DATA: '/data/gdal', PROJ_DATA: '/data/proj' });
        expect(ssl.env).toEqual({ OPENSSL_CONF: '/data/ssl/openssl.cnf' });
    });

    test('the host passes the settings FORWARDED_ENV names, over a declared one, and no other variable', async () => {
        const gdal = writePackage(installed('@t/gdal-standalone-wasi'), '@t/gdal-standalone-wasi', {
            name: 'gdal', specs: { env: { GDAL_CACHEMAX: '64', DXF_FEATURE_LIMIT_PER_BLOCK: '-1' } },
        });
        const host = { GDAL_CACHEMAX: '512', CPL_DEBUG: 'ON', DXF_FEATURE_LIMIT_PER_BLOCK: '10', HOME: '/home/dev' };

        const { env } = await guestOf(gdal, await configOf(gdal), WASI, host);

        expect(env).toEqual({ GDAL_CACHEMAX: '512', CPL_DEBUG: 'ON', DXF_FEATURE_LIMIT_PER_BLOCK: '-1' });
    });

    test('finds what the package links from its folder as Windows spells it', async () => {
        const tools = writeTools();
        const { mounts } = await guestOf(tools.replaceAll('/', '\\'), await configOf(tools), WASI);
        expect(mountsOf(mounts)).toEqual(TOOLS_MOUNTS);
    });

    test("a project's command takes each library from its package built for wasi, and what that one links", async () => {
        const app = writePackage(upath.join(root, 'app'), 'app', {
            name: 'wordfreq',
            dependencies: { '@t/gdal-android': '1.0.0', '@t/gdal-wasi': '1.0.0', '@t/gdal-wasm': '1.0.0' },
        });
        writePackage(installed('@t/gdal-android'), '@t/gdal-android', { name: 'gdal', specs: GDAL, isWasi: false });
        writePackage(installed('@t/gdal-wasi'), '@t/gdal-wasi', { name: 'gdal', specs: GDAL, dependencies: { '@t/proj-wasi': '1.0.0' } });
        writePackage(installed('@t/gdal-wasm'), '@t/gdal-wasm', { name: 'gdal', specs: GDAL, isWasi: false });
        writePackage(installed('@t/proj-wasi'), '@t/proj-wasi', { name: 'proj', specs: PROJ });
        const { mounts, env } = await guestOf(app, await configOf(app), WASI, {});
        expect(mountsOf(mounts)).toEqual([
            [`node_modules/@t/gdal-wasi/${PREBUILT}/share/gdal`, '/data/gdal'],
            [`node_modules/@t/proj-wasi/${PREBUILT}/share/proj`, '/data/proj'],
        ]);
        expect(env).toEqual({ GDAL_DATA: '/data/gdal', PROJ_DATA: '/data/proj' });
    });
});
