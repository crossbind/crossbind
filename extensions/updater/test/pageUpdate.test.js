import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { after, before, beforeEach, describe, test } from 'node:test';
import updater from '../index.js';
import { newUpdaterKey } from '../src/update.js';
import { writePageUpdate } from '../src/pageUpdate.js';
import { compile, hasCompiler, run } from './compile.js';

const ID = 'com.example.notes';
const NATIVE = '3fa9c2e1b07d4412';
const TARGET = `ios-${NATIVE}`;
const LIST = `notes-${TARGET}.page-update`;
const PAGE = { 'index.html': '<p>one</p>', 'assets/index-B2kq.js': 'render();', 'assets/a name.svg': '<svg/>', 'assets/güneş.txt': 'x', 'empty.txt': '' };
const { publicKey, privateKey: seed } = newUpdaterKey();
const privateKey = crypto.createPrivateKey({ key: Buffer.concat([Buffer.from('302e020100300506032b657004220420', 'hex'), Buffer.from(seed, 'base64')]), format: 'der', type: 'pkcs8' });

let work;
let page;
let to;
before(() => { work = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-page-update-')); });
after(() => fs.rmSync(work, { recursive: true, force: true }));
beforeEach(() => {
    [page, to] = ['page', 'release/updates'].map((name) => path.join(work, name));
    for (const dir of [page, path.join(work, 'release')]) fs.rmSync(dir, { recursive: true, force: true });
    put(PAGE);
});

function put(files) {
    for (const [name, text] of Object.entries(files)) {
        fs.mkdirSync(path.dirname(path.join(page, name)), { recursive: true });
        fs.writeFileSync(path.join(page, name), text);
    }
}
const write = (changes = {}) => writePageUpdate({ page, to, name: LIST, id: ID, target: TARGET, version: '1.2.1', privateKey, ...changes });

// A list of any lines, signed.
function forge(lines) {
    const text = `${lines.join('\n')}\n`;
    fs.mkdirSync(to, { recursive: true });
    fs.writeFileSync(path.join(to, LIST), `${text}signature ${crypto.sign(null, Buffer.from(text), privateKey).toString('base64')}\n`);
}

describe('an update of the page, as the build writes it and the app reads it', { skip: hasCompiler() ? false : 'requires a C++20 compiler' }, () => {
    let reader;
    before(async () => { reader = await compile('page-list', ['page_list', 'signature', 'version', 'monocypher', 'monocypher-ed25519'], work); });
    const read = async ({ key = publicKey, id = ID, target = TARGET } = {}) => (await run(reader, [to, LIST, key, id, target])).stdout.trim().split(/\r?\n/);
    const text = () => fs.readFileSync(path.join(to, LIST), 'utf8');

    test('names every file of the page, which lies beside the list under its hash', async () => {
        write();

        assert.deepEqual((await read()).sort(), ['1.2.1', ...Object.keys(PAGE).map((name) => `has ${name}`)].sort());
        assert.equal(fs.readdirSync(to).length, Object.keys(PAGE).length + 1);
        assert.ok(text().startsWith(`crossbind page update\n${ID}\n${TARGET}\n1.2.1\n`));
    });

    test('is the same for the same page', () => {
        write();
        const first = text();
        fs.rmSync(page, { recursive: true });
        put(Object.fromEntries(Object.entries(PAGE).reverse()));
        write();

        assert.equal(text(), first);
    });

    test('is refused with another key, for another app and for another native part', async () => {
        write();

        assert.match((await read({ key: newUpdaterKey().publicKey }))[0], /did not sign it/);
        assert.match((await read({ id: 'com.example.other' }))[0], /another app's/);
        assert.match((await read({ target: `android-${NATIVE}` }))[0], /another native part/);
    });

    test('is refused with any byte of the list changed, cut short or added', async () => {
        write();
        const whole = fs.readFileSync(path.join(to, LIST));
        const step = 7;
        for (let at = 0; at < whole.length; at += step) {
            const changed = Buffer.from(whole);
            changed[at] ^= 1;
            fs.writeFileSync(path.join(to, LIST), changed);
            assert.match((await read())[0], /^crossbind: the app does not take/, `byte ${at}`);
        }
        for (const other of [whole.subarray(0, -1), whole.subarray(0, 40), Buffer.alloc(0), Buffer.concat([whole, Buffer.from('x\n')])]) {
            fs.writeFileSync(path.join(to, LIST), other);
            assert.match((await read())[0], /^crossbind: the app does not take/);
        }
    });

    test('never leads out of the page, even signed', async () => {
        const [hash, start] = ['a'.repeat(64), ['crossbind page update', ID, TARGET, '1.2.1']];
        const index = `${hash} 1 index.html`;
        fs.mkdirSync(to, { recursive: true });
        fs.writeFileSync(path.join(to, hash), 'x');
        forge([...start, index]);
        assert.equal((await read())[0], '1.2.1');
        const paths = ['/etc/a', '../a', 'a/../../b', 'a/..', '.', './a', 'a//b', 'a/', '', 'a\\b', 'C:a', 'a\tb', 'a\x7fb'];
        for (const bad of paths) {
            forge([...start, index, `${hash} 1 ${bad}`]);
            assert.match((await read())[0], /names no file/, JSON.stringify(bad));
        }
        for (const [lines, why] of [
            [[...start, index, `${hash} 1 INDEX.html`], /twice/],
            [[...start, `${hash} 1 other.html`], /no index\.html/],
            [[...start, `${hash} 268435457 index.html`], /is over/],
            [[...start, index, `${hash} 268435456 big.bin`], /is over/],
            [[...start, `${hash} -1 index.html`], /names no file/],
            [[...start, `${hash} 99999999999999999999999 index.html`], /names no file/],
            [[...start, `${hash.slice(1)} 1 index.html`], /names no file/],
            [[...start.slice(0, 3), '1.2', index], /no version/],
            [start.slice(0, 2), /cut short/],
        ]) {
            forge(lines);
            assert.match((await read())[0], why);
        }
    });

    test('names a page the app would refuse as it is written', () => {
        put({ 'assets/A Name.svg': 'y' });
        if (fs.readdirSync(path.join(page, 'assets')).length > 3) assert.throws(() => write(), /one file on some systems/);
        fs.rmSync(path.join(page, 'index.html'));
        assert.throws(() => write(), /no index\.html/);
    });
});

describe('crossbind updater build', () => {
    let server;
    let answer;
    let address;
    const lines = [];
    before(async () => {
        server = http.createServer((request, response) => {
            response.statusCode = answer(request.url) === null ? 404 : 200;
            response.end(answer(request.url) ?? '');
        });
        await new Promise((resolve) => { server.listen(0, '127.0.0.1', resolve); });
        address = `http://127.0.0.1:${server.address().port}/updates/notes-{platform}-{native}.page-update`;
    });
    after(() => server.close());
    beforeEach(() => {
        lines.length = 0;
        answer = () => null;
    });

    const build = ({ platform = 'ios', parameters = {}, settings = { UPDATER_PRIVATE_KEY: seed }, product = {}, others = {}, onPage = () => {} } = {}) => updater({ pageUrl: address, publicKey, ...parameters }).commands.build.run({
        platform, settings, project: { name: 'notes', root: work }, outDir: path.join(work, 'release'),
        log: (line) => lines.push(line), warn: (line) => lines.push(`warn ${line}`),
        output: async (name) => {
            assert.ok(name === 'app' || Object.hasOwn(others, name), name);
            return { product: { id: ID, name: 'Notes', version: '1.2.1', nativePart: NATIVE, outputs: ['app', ...Object.keys(others)], ...product, ...others[name] }, page: async () => { onPage(); return page; } };
        },
    });

    test('writes the update where pageUrl says, and says that no such app is out where the address has none', async () => {
        await build();

        assert.ok(fs.existsSync(path.join(to, LIST)));
        assert.equal(lines.length, 2);
        assert.match(lines[0], /^crossbind: Notes 1\.2\.1's page for ios is in release.updates\. .*notes-ios-3fa9c2e1b07d4412\.page-update last/);
        assert.match(lines[1], /^warn crossbind: no app with this native part is out, .* answered 404/);
    });

    test('says that the version is out already, and nothing where an older one is', async () => {
        await build();
        const list = fs.readFileSync(path.join(to, LIST), 'utf8');
        answer = (url) => (url === `/updates/${LIST}` ? list : null);
        lines.length = 0;
        await build();
        assert.match(lines[1], /^warn crossbind: 1\.2\.1 is at .* already/);
        lines.length = 0;
        await build({ product: { version: '1.2.2' } });
        assert.equal(lines.length, 1);
    });

    test("takes the place of the platform's earlier update, and leaves the other platforms' theirs", async () => {
        await build({ product: { nativePart: '0123456789abcdef' } });
        await build({ platform: 'android' });
        await build();
        assert.deepEqual(fs.readdirSync(to).filter((name) => name.endsWith('.page-update')), [`notes-android-${NATIVE}.page-update`, LIST]);
    });

    test("writes one for each package of the app, as an Android TV's has a native part of its own", async () => {
        const updates = () => fs.readdirSync(to).filter((name) => name.endsWith('.page-update'));
        const others = { 'android-tv': { nativePart: '0123456789abcdef' } };
        await build({ platform: 'android', others });
        assert.deepEqual(updates(), ['notes-android-0123456789abcdef.page-update', `notes-android-${NATIVE}.page-update`]);
        await build({ platform: 'android' });
        assert.deepEqual(updates(), [`notes-android-${NATIVE}.page-update`]);
    });

    test('names a desktop platform as the address of whole updates does', async () => {
        await build({ platform: 'macos' });
        assert.ok(fs.existsSync(path.join(to, `notes-darwin-${NATIVE}.page-update`)));
    });

    test('stops before the page is built without the key, with another key, without pageUrl and without an id', async () => {
        const onPage = () => assert.fail('the page was built');
        await assert.rejects(build({ settings: {}, onPage }), /CROSSBIND_UPDATER_PRIVATE_KEY signs an update of the page: set it/);
        await assert.rejects(build({ settings: { UPDATER_PRIVATE_KEY: newUpdaterKey().privateKey }, onPage }), /is not the private key of updater's publicKey/);
        await assert.rejects(build({ parameters: { pageUrl: undefined, url: 'https://example.com/a.json' }, onPage }), /has no pageUrl/);
        await assert.rejects(build({ product: { id: undefined }, onPage }), /set app\(\{ id \}\)/);
        assert.equal(fs.existsSync(to), false);
    });
});

describe('updater({ pageUrl })', () => {
    const pageUrl = 'https://example.com/updates/notes-{platform}-{native}.page-update';
    const url = 'https://example.com/updates/notes-{platform}-{arch}.update.json';
    const app = { id: ID, version: '1.2.0' };
    const project = { name: 'notes' };
    const partOf = (parameters) => updater(parameters).gives['app:part'];
    const hasPages = ({ sources }) => sources.includes('native/pages.cpp') && !sources.includes('native/updater.cpp');

    test('gives phones the updates of the page, and a desktop app those where it has no url', () => {
        const part = partOf({ pageUrl, publicKey });
        for (const platform of ['ios', 'android', 'macos', 'linux', 'windows']) assert.ok(hasPages(part[platform]), platform);
        assert.deepEqual(part.options({ app, project }), { pageUrl, publicKey, version: '1.2.0', id: ID });
        assert.equal(updater({ pageUrl, publicKey }).packager, undefined);
    });

    test('leaves a desktop app its whole updates, and has the one from a store take those of the page alone', () => {
        const part = partOf({ url, pageUrl, publicKey });
        assert.ok(hasPages(part.ios));
        for (const platform of ['macos', 'linux', 'windows']) {
            assert.ok(part[platform].sources.includes('native/updater.cpp') && !hasPages(part[platform]));
            assert.ok(hasPages(part.inStore[platform]));
        }
        assert.deepEqual(part.inStore.options({ app, project }), { pageUrl, publicKey, version: '1.2.0', id: ID });
        assert.equal(updater({ url, pageUrl, publicKey }).packager.makes, 'update');
    });

    test('changes nothing where it is left out', () => {
        const part = partOf({ url, publicKey });
        assert.equal(part.inStore, undefined);
        assert.equal(part.ios, undefined);
        assert.deepEqual(part.options({ app, project }), { url, publicKey, version: '1.2.0', id: ID });
    });

    test('takes an address of a file each native part has its own of', () => {
        const optionsOf = (bad) => partOf({ pageUrl: bad, publicKey }).options({ app, project });
        for (const bad of ['http://example.com/{native}', 'example.com/{native}', 'https://example.com/{native}/', 42, '']) {
            assert.throws(() => optionsOf(bad), /updater's pageUrl .* is no https address of a list/, String(bad));
        }
        for (const bad of ['https://example.com/notes.page-update', 'https://example.com/{native}/notes', 'https://example.com/notes?part={native}']) {
            assert.throws(() => optionsOf(bad), /has no \{native\} in its file name/, bad);
        }
        for (const bad of ['https://example.com/.{native}', 'https://example.com/a+{native}', 'https://example.com/{arch}-{native}']) {
            assert.throws(() => optionsOf(bad), /names a file an app cannot fetch by name/, bad);
        }
        assert.equal(optionsOf('https://example.com/{native}').pageUrl, 'https://example.com/{native}');
    });
});
