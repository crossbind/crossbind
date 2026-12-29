import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import upath from 'upath';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { linkApp } from './appHostPackage.js';
import { makeRoot, writeFiles } from './libraryTree.js';
import { newUpdaterKey } from '../../../extensions/updater/src/update.js';

const EXTENSIONS = upath.resolve(import.meta.dirname, '../../../extensions');
const cli = upath.resolve(import.meta.dirname, '../src/cli.js');
const plugin = pathToFileURL(upath.resolve(import.meta.dirname, '../src/integration/page.js')).href;
const { publicKey, privateKey } = newUpdaterKey();
// Nothing listens there, so the command says that the address did not answer.
const pageUrl = 'http://127.0.0.1:9/updates/notes-{platform}-{native}.page-update';
let root;

const configOf = ({ settings = `pageUrl: '${pageUrl}'`, app = "id: 'com.example.notes', name: 'Notes'" } = {}) => `
import app from '@crossbind/extension-app';
import cpp from '@crossbind/extension-cpp';
import updater from '@crossbind/extension-updater';
export default {
    output: 'app', platforms: ['ios'], outDir: 'release', page: [process.execPath, 'make.js'],
    extensions: [app({ ${app} }), cpp(), updater({ ${settings}, publicKey: '${publicKey}' })],
};`;
const build = (platform, env = { CROSSBIND_UPDATER_PRIVATE_KEY: privateKey }) => spawnSync(process.execPath, [cli, 'updater', 'build', '-p', platform], {
    cwd: root, encoding: 'utf8', timeout: 60000, env: { ...process.env, CROSSBIND_UPDATER_PRIVATE_KEY: '', ...env },
});
const lists = () => fs.readdirSync(upath.join(root, 'release/updates')).filter((name) => name.endsWith('.page-update')).sort();

beforeEach(() => {
    root = makeRoot();
    writeFiles(root, {
        'package.json': { name: 'notes', version: '1.2.1', type: 'module' },
        'crossbind.config.mjs': configOf(),
        'src/native/locate.h': 'int locate();\n',
        'make.js': `import fs from 'node:fs';
import page from '${plugin}';
const dir = page.into('dist');
fs.writeFileSync(dir + '/index.html', process.env.CROSSBIND_PLATFORM);
page.written(dir);
`,
    });
    linkApp(root);
    for (const name of ['cpp', 'updater']) fs.symlinkSync(upath.join(EXTENSIONS, name), upath.join(root, `node_modules/@crossbind/extension-${name}`), 'junction');
});
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

describe('crossbind updater build in a project', () => {
    test('makes the page alone into an update named after the native part, which the C++ changes and the page does not', () => {
        const first = build('ios');
        expect(first.status, first.stderr).toBe(0);
        expect(first.stderr).toContain('did not answer');
        const [name, ...others] = lists();
        expect(others).toEqual([]);
        expect(name).toMatch(/^notes-ios-[0-9a-f]{16}\.page-update$/);
        const text = fs.readFileSync(upath.join(root, 'release/updates', name), 'utf8');
        expect(text.split('\n').slice(0, 4)).toEqual(['crossbind page update', 'com.example.notes', name.slice('notes-'.length, -'.page-update'.length), '1.2.1']);
        const [, hash, size] = text.match(/^([0-9a-f]{64}) (\d+) index\.html$/m);
        const page = fs.readFileSync(upath.join(root, 'release/updates', hash), 'utf8');
        expect([page, Number(size)]).toEqual(['ios', 3]);

        writeFiles(root, { 'package.json': { name: 'notes', version: '1.2.2', type: 'module' } });
        expect(build('ios').status).toBe(0);
        expect(lists()).toEqual([name]);

        writeFiles(root, { 'src/native/locate.h': 'int locate(int from);\n' });
        expect(build('ios').status).toBe(0);
        expect(lists()).toHaveLength(2);
    }, 60000);

    test.each(['android', 'macos', 'linux', 'windows'])('makes one for %s on any machine', (platform) => {
        const made = build(platform);
        expect(made.status, made.stderr).toBe(0);
        expect(lists()[0]).toMatch(new RegExp(`^notes-${{ macos: 'darwin', windows: 'win32' }[platform] ?? platform}-`));
    }, 60000);

    test('stops without the key and names it, before the page is built', () => {
        const made = build('ios', {});
        expect(made.status).toBe(1);
        expect(made.stderr).toContain('CROSSBIND_UPDATER_PRIVATE_KEY signs an update of the page');
        expect(fs.existsSync(upath.join(root, 'dist'))).toBe(false);
        expect(fs.existsSync(upath.join(root, 'release'))).toBe(false);
    }, 60000);

    test('stops for an address every native part would share', () => {
        writeFiles(root, { 'crossbind.config.mjs': configOf({ settings: "pageUrl: 'https://example.com/notes.page-update'" }) });
        const made = build('ios');
        expect(made.status).toBe(1);
        expect(made.stderr).toContain('has no {native} in its file name');
    }, 60000);
});
