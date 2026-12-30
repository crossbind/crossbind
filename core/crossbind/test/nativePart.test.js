import fs from 'node:fs';
import { afterEach, describe, expect, test, vi } from 'vitest';
import upath from 'upath';
import { linkApp } from './appHostPackage.js';
import { makeRoot, writeFiles } from './libraryTree.js';
import loadConfig from '../src/config/loadConfig.js';
import { useConfig } from '../src/config/project.js';
import { nativeHost } from '../src/build/host.js';
import { hostProject } from '../src/utils/appProject.js';
import { during } from '../../../extensions/app/src/utils/session.js';
import { nativePartId } from '../../../extensions/app/src/product/nativePart.js';
import { facts } from '../../../extensions/app/src/product/index.js';

const CPP = upath.join(import.meta.dirname, '..', '..', '..', 'extensions', 'cpp');
const roots = [];
afterEach(() => {
    vi.unstubAllEnvs();
    roots.splice(0).forEach((dir) => fs.rmSync(dir, { recursive: true, force: true }));
});

const configOf = ({ app = "id: 'org.example.notes', name: 'Notes', icon: 'icon.png'", more = '', settings = '' } = {}) => `
import app from '@crossbind/extension-app';
import cpp from '@crossbind/extension-cpp';
const acme = (options) => ({
    name: 'acme', contract: 13, root: import.meta.dirname + '/acme',
    gives: { 'app:part': { options, ios: { sources: ['acme.cpp'], files: ['acme.txt'] }, android: { sources: ['acme.cpp'], permissions: ['android.permission.CAMERA'] } } },
});
const updates = (url) => ({
    name: 'updates', contract: 13, root: import.meta.dirname + '/updates',
    gives: { 'app:part': { options: { url }, update: true, sources: ['updates.cpp'] } },
});
export default {
    output: 'app', platforms: ['ios', 'android'], outDir: 'release', ${settings}
    extensions: [app({ ${app} }), cpp(), ${more || "acme({ quality: 1 }), updates('https://example.com/a')"}],
};`;

const FILES = {
    'package.json': { name: 'notes', version: '1.2.0', type: 'module', dependencies: { 'page-library': '1.0.0' } },
    'crossbind.config.mjs': configOf(),
    'index.html': '<script type="module" src="/src/main.js"></script>',
    'icon.png': 'one',
    'src/main.js': "import { locate } from './native/locate.h';\nlocate();",
    'src/native/locate.h': 'int locate();\n',
    'src/native/locate.cpp': '#include "locate.h"\nint locate() { return 1; }\n',
    'acme/acme.cpp': 'void acme() {}\n',
    'acme/acme.txt': 'text',
    'updates/updates.cpp': 'void updates() {}\n',
    'node_modules/page-library/package.json': { name: 'page-library', version: '1.0.0', main: 'index.js' },
    'node_modules/page-library/index.js': 'export const one = 1;',
};

// The id of a project of these files, in a folder of its own.
async function idOf(changes = {}, { platform = 'ios', change = () => {}, idIn = nativePartId } = {}) {
    const root = makeRoot();
    roots.push(root);
    writeFiles(root, { ...FILES, ...changes });
    linkApp(root);
    fs.symlinkSync(CPP, upath.join(root, 'node_modules', '@crossbind', 'extension-cpp'), 'junction');
    const config = await loadConfig(root, undefined, { platform, isFresh: true });
    useConfig(config);
    change(config);
    return during({ host: { ...hostProject(config), ...nativeHost(config) } }, config.app, () => idIn(platform));
}

describe("the id of an app's native part", () => {
    test("is the same in a store's app, which updates another way, as in the update made for it", async () => {
        const idFor = (needs, buildType = 'release') => idOf({ 'crossbind.config.mjs': configOf({ app: "id: 'org.example.notes'" }) }, { idIn: (platform) => facts({ platform, needs, settings: {}, buildType }, { id: 'org.example.notes' }).nativePart });

        expect(await idFor({})).toBe(await idOf());
        expect(await idFor({ update: false })).toBe(await idFor({}));
        expect(await idFor({}, 'debug')).toBeUndefined();
    });

    test('comes with the Android level a store asks for, among what the app says of itself', async () => {
        const levelFor = (needs) => idOf({ 'crossbind.config.mjs': configOf({ app: "id: 'org.example.notes'" }) }, { platform: 'android', idIn: (platform) => facts({ platform, needs, settings: {}, buildType: 'release' }, { id: 'org.example.notes' }).targetSystem });

        expect(await levelFor({ targetSystem: '34' })).toBe('34');
        expect(await levelFor({})).toBeUndefined();
    });

    test('is one for two checkouts of one commit, with either line end and with what a system leaves behind', async () => {
        const id = await idOf();

        expect(id).toMatch(/^[0-9a-f]{16}$/);
        expect(await idOf()).toBe(id);
        expect(await idOf({
            'src/native/locate.h': 'int locate();\r\n', 'acme/acme.cpp': 'void acme() {}\r\n',
            'src/native/.DS_Store': 'x', 'src/native/target/CACHEDIR.TAG': 'x', 'src/native/target/made.h': 'x',
        })).toBe(id);
    });

    test.each([
        ["the page's code", { 'src/main.js': "import { locate } from './native/locate.h';\nlocate(2);" }],
        ['a page source beside the native ones', { 'src/native/view.ts': 'export const a = 1;' }],
        ["the app's version", { 'package.json': { ...FILES['package.json'], version: '1.2.1' } }],
        ['the icon and the name', { 'icon.png': 'two', 'crossbind.config.mjs': configOf({ app: "id: 'org.example.notes', name: 'Memos', icon: 'icon.png'" }) }],
        ["a library of the page's alone", { 'node_modules/page-library/package.json': { name: 'page-library', version: '2.0.0', main: 'index.js' } }],
        ['the address of the updates', { 'crossbind.config.mjs': configOf({ more: "acme({ quality: 1 }), updates('https://example.com/b')" }) }],
        ['a permission of another platform', { 'crossbind.config.mjs': configOf().replace('CAMERA', 'RECORD_AUDIO') }],
        ['what a build wrote', { 'release/page.h': 'x', '.crossbind/build/x.h': 'x' }],
    ])('stays with a change of %s', async (what, changes) => {
        expect(await idOf(changes)).toBe(await idOf());
    });

    test.each([
        ['the inside of a function', { 'src/native/locate.cpp': '#include "locate.h"\nint locate() { return 2; }\n' }],
        ['a header', { 'src/native/locate.h': 'int locate(int from = 0);\n' }],
        ['a new native file', { 'src/native/more.cpp': 'int more() { return 1; }\n' }],
        ['a file of any other kind among the sources', { 'src/native/table.bin': 'x' }],
        ["an extension's native code", { 'acme/acme.cpp': 'void acme() { }\n' }],
        ['a file an extension carries', { 'acme/acme.txt': 'other' }],
        ["an extension's options", { 'crossbind.config.mjs': configOf({ more: "acme({ quality: 2 }), updates('https://example.com/a')" }) }],
        ['an extension more', { 'crossbind.config.mjs': configOf({ more: "acme({ quality: 1 }), updates('https://example.com/a'), { ...acme(), name: 'other' }" }) }],
        ['a permission', { 'crossbind.config.mjs': configOf({ app: "id: 'org.example.notes', name: 'Notes', icon: 'icon.png', permissions: { camera: 'To scan' }" }) }],
        ['a compile flag', { 'crossbind.config.mjs': configOf({ settings: "compileFlags: ['-DMORE']," }) }],
        ['the environment', { 'crossbind.config.mjs': configOf({ settings: "env: { MODE: 'b' }," }) }],
        ['the data', { 'data/a.txt': 'x', 'crossbind.config.mjs': configOf({ settings: "data: { 'data/a.txt': 'a.txt' }," }) }],
    ])('is another after a change of %s', async (what, changes) => {
        expect(await idOf(changes)).not.toBe(await idOf());
    });

    test("is another with the content of the app's data and files", async () => {
        const config = { 'crossbind.config.mjs': configOf({ app: "id: 'org.example.notes', files: ['seed']", settings: "data: { data: 'data' }," }) };
        const id = await idOf({ ...config, 'seed/a.txt': '1', 'data/a.txt': '1' });

        expect(await idOf({ ...config, 'seed/a.txt': '1', 'data/a.txt': '1' })).toBe(id);
        expect(await idOf({ ...config, 'seed/a.txt': '2', 'data/a.txt': '1' })).not.toBe(id);
        expect(await idOf({ ...config, 'seed/a.txt': '1', 'data/a.txt': '2' })).not.toBe(id);
    });

    test('is another for a permission on the platform that asks for it, and for another platform', async () => {
        const android = await idOf({}, { platform: 'android' });

        expect(android).not.toBe(await idOf());
        expect(await idOf({ 'crossbind.config.mjs': configOf().replace('CAMERA', 'RECORD_AUDIO') }, { platform: 'android' })).not.toBe(android);
    });

    test("is another with the content of an extension's hybrid manifest", async () => {
        const manifest = (label) => ({
            'acme/hybrid.xml': `<manifest>${label}</manifest>`,
            'crossbind.config.mjs': configOf().replace('android: {', "android: { hybridManifests: ['hybrid.xml'],"),
        });
        const id = await idOf(manifest('one'), { platform: 'android' });

        expect(await idOf(manifest('one'), { platform: 'android' })).toBe(id);
        expect(await idOf(manifest('two'), { platform: 'android' })).not.toBe(id);
    });

    test('is one with an id an extension draws anew for each build, as Crashlytics does', async () => {
        const config = { 'crossbind.config.mjs': configOf().replace("permissions: ['android.permission.CAMERA']", "strings: { build_id: 'b' + Math.random().toString(36).slice(2) }") };

        expect(await idOf(config, { platform: 'android' })).toBe(await idOf(config, { platform: 'android' }));
    });

    test("is one with another version and name of the app, which an extension's options may hold", async () => {
        const told = `acme(({ app, project }) => ({
            id: app.id, name: app.name, version: app.version, apple: app.appleVersion, code: app.versionCode, build: app.buildNumber, package: project.package.version,
        }))`;
        const config = (more, name = 'Notes') => ({ 'crossbind.config.mjs': configOf({ more, app: `id: 'org.example.notes', name: '${name}', icon: 'icon.png'` }) });
        const next = { ...config(told, 'Memos'), 'package.json': { ...FILES['package.json'], version: '1.3.0' } };

        for (const platform of ['ios', 'android']) expect(await idOf(next, { platform })).toBe(await idOf(config(told), { platform }));
        expect(await idOf(config("acme(({ app }) => ({ id: app.id, more: true }))"))).not.toBe(await idOf(config("acme(({ app }) => ({ id: app.id }))")));
    });

    test("is one with a change of the page where an extension's folder is the project's own", async () => {
        const config = { 'crossbind.config.mjs': configOf().replace("import.meta.dirname + '/acme'", 'import.meta.dirname').replace(/'acme\.(cpp|txt)'/g, "'acme/acme.$1'") };
        const id = await idOf(config);

        expect(await idOf({ ...config, 'src/main.js': 'export const other = 1;', 'package.json': { ...FILES['package.json'], version: '1.2.1' } })).toBe(id);
        expect(await idOf({ ...config, 'acme/acme.cpp': 'void acme() { }' })).not.toBe(id);
    });

    test("is another once the page imports a package's native file, which the installed app has no binding for", async () => {
        const id = await idOf({ 'src/main.js': "import { a } from 'page-library/a.h';\nimport { locate } from './native/locate.h';" });

        expect(id).not.toBe(await idOf());
        expect(await idOf({ 'src/main.js': "import { b } from 'page-library/b.h';\nimport { locate } from './native/locate.h';" })).not.toBe(id);
    });

    test('is one whatever machine and build the command line asks for', async () => {
        const id = await idOf();
        vi.stubEnv('CROSSBIND_APP_BUILD_NUMBER', '7');

        expect(await idOf()).toBe(id);
    });
});
