import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, test } from 'node:test';
import updater from '../index.js';
import { newUpdaterKey } from '../src/update.js';
import { writePageUpdate } from '../src/pageUpdate.js';
import { ACCESS_KEY, storage } from './storage.js';

const NATIVE = '3fa9c2e1b07d4412';
const { publicKey, privateKey: seed } = newUpdaterKey();
const privateKey = crypto.createPrivateKey({ key: Buffer.concat([Buffer.from('302e020100300506032b657004220420', 'hex'), Buffer.from(seed, 'base64')]), format: 'der', type: 'pkcs8' });
const addressOf = (platform) => `/updates/notes-${platform}-${NATIVE}.page-update`;
const IOS = addressOf('ios');
const ANDROID = addressOf('android');

let work;
let bucket;
let lines;
beforeEach(async () => {
    work = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-page-upload-'));
    bucket = await storage();
    lines = [];
});
afterEach(() => {
    bucket.close();
    fs.rmSync(work, { recursive: true, force: true });
});

const updates = () => path.join(work, 'release/updates');
function build(files, { platform = 'ios', version = '1.2.1', name = `notes-${platform}-${NATIVE}.page-update` } = {}) {
    const page = fs.mkdtempSync(path.join(work, 'page-'));
    for (const [file, text] of Object.entries({ 'index.html': 'one', ...files })) fs.writeFileSync(path.join(page, file), text);
    writePageUpdate({ page, to: updates(), name, id: 'com.example.notes', target: `${platform}-${NATIVE}`, version, privateKey });
}
const upload = ({ version = '1.2.1', settings = ACCESS_KEY, ...parameters } = {}) => updater({
    pageUrl: `${bucket.origin}/updates/notes-{platform}-{native}.page-update`, publicKey, uploadTo: bucket.uploadTo, ...parameters,
}).commands.upload.run({ settings, project: { name: 'notes', root: work, version }, outDir: path.join(work, 'release'), log: (line) => lines.push(line) });
const put = () => bucket.asked.filter((line) => line.startsWith('PUT ')).map((line) => line.slice(4));
const written = (address) => fs.readFileSync(path.join(updates(), path.basename(address)), 'utf8');

describe('crossbind updater upload', () => {
    test('puts up the files of every platform built, and each list after its files', async () => {
        build({ 'a.js': 'a' });
        build({ 'a.js': 'a', 'b.js': 'b' }, { platform: 'android' });
        await upload();

        assert.equal(put().length, 5);
        for (const list of [IOS, ANDROID]) {
            const files = written(list).split('\n').flatMap((line) => line.match(/^[0-9a-f]{64}(?= )/) ?? []);
            assert.ok(files.length > 1 && files.every((file) => put().indexOf(`/updates/${file}`) < put().indexOf(list) && put().includes(`/updates/${file}`)));
            assert.equal(bucket.kept.get(list).body.toString(), written(list));
        }
        for (const [key, { body }] of bucket.kept) {
            if (key !== IOS && key !== ANDROID) assert.equal(path.basename(key), crypto.createHash('sha512').update(body).digest('hex').slice(0, 64));
        }
        assert.equal(lines.length, 2);
        assert.ok(lines.some((line) => line.startsWith(`crossbind: 1.2.1 for ios is out at ${bucket.origin}${IOS}`)), lines.join('\n'));
    });

    test('has a cache keep a file for good and ask for the list each time', async () => {
        build({});
        await upload();
        for (const [key, { headers }] of bucket.kept) assert.equal(headers['cache-control'], key === IOS ? 'no-cache' : 'public, max-age=31536000, immutable');
    });

    test('sends the files the storage has not alone, and leaves those of other versions', async () => {
        build({ 'a.js': 'a' });
        await upload();
        const before = [...bucket.kept.keys()];
        bucket.asked.length = 0;
        build({ 'a.js': 'other' }, { version: '1.2.2' });
        await upload({ version: '1.2.2' });

        assert.equal(put().length, 2);
        assert.equal(put().at(-1), IOS);
        assert.ok(before.every((key) => bucket.kept.has(key)));
    });

    test('goes on where an upload broke off, whose list never came', async () => {
        build({ 'a.js': 'a', 'b.js': 'b' });
        bucket.failing = ({ method }) => (method === 'PUT' && put().length > 1 ? 400 : null);
        await assert.rejects(upload(), /answered 400 AccessDenied/);
        assert.equal(bucket.kept.has(IOS), false);
        bucket.failing = () => null;
        bucket.asked.length = 0;
        await upload();
        assert.ok(put().length < 4);
        assert.ok(bucket.kept.has(IOS));
    });

    test('sends nothing where the same update is out', async () => {
        build({});
        await upload();
        bucket.asked.length = 0;
        await upload();
        assert.deepEqual(put(), []);
    });

    test('stops before a file goes where the address has a newer version, or another page of this one', async () => {
        build({ 'a.js': 'a' }, { version: '1.10.0' });
        await upload({ version: '1.10.0' });
        bucket.asked.length = 0;
        build({ 'a.js': 'other' }, { version: '1.9.0' });
        await assert.rejects(upload({ version: '1.9.0' }), /has 1\.10\.0, and an app takes a higher version alone: raise the version in package\.json/);
        build({ 'a.js': 'other' }, { version: '1.10.0' });
        await assert.rejects(upload({ version: '1.10.0' }), /has 1\.10\.0, and an app takes a higher version alone/);
        assert.deepEqual(put(), []);
    });

    test('takes the updates of the version in package.json alone', async () => {
        build({}, { version: '1.2.0' });
        await assert.rejects(upload(), /no update of 1\.2\.1 for .* crossbind updater build -p <platform>/);
        build({}, { platform: 'android' });
        await upload();
        assert.deepEqual([...bucket.kept.keys()].filter((key) => key.endsWith('.page-update')), [ANDROID]);
    });

    test('sends no list the app would refuse, nor a file that changed since the build', async () => {
        build({});
        await assert.rejects(upload({ publicKey: newUpdaterKey().publicKey }), /was not signed with the private key of updater's publicKey/);
        const [file] = fs.readdirSync(updates()).filter((name) => /^[0-9a-f]{64}$/.test(name));
        fs.writeFileSync(path.join(updates(), file), 'two');
        await assert.rejects(upload(), /is not the file .* names: build the update again/);
        fs.rmSync(path.join(updates(), file));
        await assert.rejects(upload(), /is not the file .* names: build the update again/);
        assert.deepEqual(put(), []);
    });

    test("says so where pageUrl does not show what the storage has", async () => {
        build({});
        bucket.isPublic = false;
        await assert.rejects(upload(), /is in the bucket, but .* answered 404/);
    });

    test('names what is missing: pageUrl, uploadTo, the access key, and the rights of the key', async () => {
        build({});
        await assert.rejects(upload({ uploadTo: undefined }), /names no uploadTo/);
        await assert.rejects(upload({ settings: {} }), /crossbind config set UPDATER_ACCESS_KEY_ID and crossbind config set UPDATER_SECRET_ACCESS_KEY/);
        await assert.rejects(upload({ settings: { ...ACCESS_KEY, UPDATER_SECRET_ACCESS_KEY: 'wrong' } }), /answered 403 SignatureDoesNotMatch: .*read, write and list/);
        await assert.rejects(upload({ pageUrl: undefined, url: 'https://example.com/a.json' }), /uploadTo .* pageUrl/);
        await assert.rejects(upload({ pageUrl: undefined, uploadTo: undefined, url: 'https://example.com/a.json' }), /has no pageUrl/);
        bucket.close();
        await assert.rejects(upload(), /did not answer \(ECONNREFUSED\)/);
    });

    test('takes the address of a Cloudflare R2 bucket alone', async () => {
        build({});
        const r2 = 'account.r2.cloudflarestorage.com';
        for (const uploadTo of [
            's3://bucket', `http://${r2}/bucket`, `https://${r2}`, `https://${r2}/bucket/folder`, `https://${r2}/bucket?x=1`, `https://key:secret@${r2}/bucket`,
            'https://bucket.s3.eu-west-1.amazonaws.com/updates', 'https://example.com/bucket', 'https://r2.cloudflarestorage.com.example.com/bucket',
        ]) {
            await assert.rejects(upload({ uploadTo }), /updater's uploadTo .*https:\/\/<account>\.r2\.cloudflarestorage\.com\/<bucket>/, uploadTo);
        }
        await assert.rejects(upload({ uploadTo: `https://${r2}/bucket`, settings: {} }), /account\.r2\.cloudflarestorage\.com takes an update with its access key alone/);
    });

    test('keeps where updates are uploaded to out of the app', () => {
        const pageUrl = 'https://example.com/notes-{platform}-{native}.page-update';
        const options = (more) => updater({ pageUrl, publicKey, ...more }).gives['app:part'].options({ app: { id: 'com.example.notes', version: '1.0.0' }, project: { name: 'notes' } });
        assert.deepEqual(options({ uploadTo: 'https://account.r2.cloudflarestorage.com/updates' }), options({}));
    });
});
