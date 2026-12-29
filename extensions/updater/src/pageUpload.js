import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { AwsClient } from 'aws4fetch';
import semver from 'semver';
import { HOST_PLATFORMS, appUpdater, fileOf, publicKeyFrom } from './update.js';
import { NO_PAGE_URL, addressOf, hashOf, listAt } from './pageUpdate.js';

const AT_ONCE = 8;
const TIMEOUT = 300_000;
const SETTINGS = ['UPDATER_ACCESS_KEY_ID', 'UPDATER_SECRET_ACCESS_KEY'];

const platformOf = (target) => {
    const name = target.slice(0, target.lastIndexOf('-'));
    return Object.keys(HOST_PLATFORMS).find((platform) => HOST_PLATFORMS[platform] === name) ?? name;
};

async function inParallel(items, run) {
    const rest = items.values();
    await Promise.all(Array.from({ length: AT_ONCE }, async () => {
        for (const item of rest) await run(item);
    }));
}

async function ask(host, request) {
    try {
        return await request();
    } catch (error) {
        throw new Error(`crossbind: ${host} did not answer (${error.cause?.code ?? error.name}): run crossbind updater upload again, which sends what is missing alone.`, { cause: error });
    }
}

// The R2 bucket behind pageUrl, by its S3 API: each object goes by the path its public address has.
function storageAt(uploadTo, settings) {
    const [accessKeyId, secretAccessKey] = SETTINGS.map((name) => settings[name]);
    const { host } = new URL(uploadTo);
    if (!accessKeyId || !secretAccessKey) {
        throw new Error(`crossbind: ${host} takes an update with its access key alone: ${SETTINGS.map((name) => `crossbind config set ${name}`).join(' and ')}, or ${SETTINGS.map((name) => `CROSSBIND_${name}`).join(' and ')}, as in CI.`);
    }
    const client = new AwsClient({ accessKeyId, secretAccessKey, service: 's3', region: 'auto' });
    async function request(method, address, { body, headers } = {}) {
        const answer = await ask(host, () => client.fetch(`${uploadTo}${new URL(address).pathname}`, {
            method, body, signal: AbortSignal.timeout(TIMEOUT),
            headers: { ...headers, 'x-amz-content-sha256': crypto.createHash('sha256').update(body ?? '').digest('hex') },
        }));
        if (answer.ok || (answer.status === 404 && !body)) return answer;
        const code = (await answer.text()).match(/<Code>(\w+)<\/Code>/)?.[1];
        throw new Error(`crossbind: ${host} answered ${[answer.status, code].filter(Boolean).join(' ')}: check the access key, and that uploadTo names a bucket whose objects it may read, write and list.`);
    }
    return {
        async size(address) {
            const answer = await request('HEAD', address);
            return answer.ok ? Number(answer.headers.get('content-length')) : null;
        },
        async text(address) {
            const answer = await request('GET', address);
            return answer.ok ? answer.text() : null;
        },
        put: (address, body, caching) => request('PUT', address, { body, headers: { 'content-type': 'application/octet-stream', 'cache-control': caching } }),
    };
}

// The lists crossbind updater build wrote for this version, as each app would read its own.
function listsIn(dir, { pageUrl, publicKey, version }) {
    const names = fs.existsSync(dir) ? fs.readdirSync(dir) : [];
    return names.flatMap((name) => {
        const text = listAt(path.join(dir, name));
        if (!text) return [];
        const signed = text.slice(0, text.lastIndexOf('signature '));
        const [, , target, itsVersion, ...files] = signed.trimEnd().split('\n');
        const address = addressOf(pageUrl, target);
        if (itsVersion !== version || fileOf(address) !== name) return [];
        if (!crypto.verify(null, Buffer.from(signed), publicKeyFrom(publicKey), Buffer.from(text.slice(signed.length + 'signature '.length), 'base64'))) {
            throw new Error(`crossbind: ${name} was not signed with the private key of updater's publicKey, so no app would take it: build the update again.`);
        }
        return [{ name, text, address, platform: platformOf(target), sizes: new Map(files.map((line) => [line.split(' ', 1)[0], Number(line.split(' ', 2)[1])])) }];
    });
}

function bytesOf(dir, hash, name) {
    const file = path.join(dir, hash);
    const bytes = fs.existsSync(file) ? fs.readFileSync(file) : null;
    if (!bytes || hashOf(bytes) !== hash) throw new Error(`crossbind: ${file} is not the file ${name} names: build the update again.`);
    return bytes;
}

// Whether this very list is out already.
async function isOut({ address, text }, version, storage) {
    const out = await storage.text(address);
    if (out === null || out === text) return out === text;
    const itsVersion = out.split('\n')[3];
    if (semver.lt(itsVersion, version)) return false;
    throw new Error(`crossbind: ${address} has ${itsVersion}, and an app takes a higher version alone: raise the version in package.json and build the update again.`);
}

async function checkIsPublic({ name, address, text }) {
    const answer = await ask(new URL(address).host, () => fetch(address, { cache: 'no-store', signal: AbortSignal.timeout(TIMEOUT) }));
    if (answer.ok && await answer.text() === text) return;
    throw new Error(`crossbind: ${name} is in the bucket, but ${address} ${answer.ok ? 'has another list' : `answered ${answer.status}`}: pageUrl has to be an address the content of uploadTo is public at, with no cache that keeps an older list.`);
}

// The files the storage has not, then the list: an app that reads a list finds each file it names.
async function send({ name, address, text, sizes, platform, isSent }, { dir, version, storage, log }) {
    const missing = [];
    await inParallel([...sizes.keys()], async (hash) => {
        const place = new URL(hash, address).href;
        if (await storage.size(place) === sizes.get(hash)) return;
        await storage.put(place, bytesOf(dir, hash, name), 'public, max-age=31536000, immutable');
        missing.push(hash);
    });
    if (!isSent) await storage.put(address, Buffer.from(text), 'no-cache');
    await checkIsPublic({ name, address, text });
    const size = missing.reduce((sum, hash) => sum + sizes.get(hash), 0);
    log(`crossbind: ${version} for ${platform} is out at ${address}. ${missing.length} of its ${sizes.size} files were new there (${Math.ceil(size / 1024)} KB).`);
}

// The command crossbind updater upload.
export async function uploadPageUpdates({ project, settings, outDir, log }, update) {
    const app = appUpdater({ project, product: { version: project.version, update } });
    if (!app?.pageUrl) throw new Error(NO_PAGE_URL);
    if (!update.uploadTo) {
        throw new Error("crossbind: updater() in crossbind.config.js names no uploadTo, the Cloudflare R2 bucket pageUrl shows: add it, as uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>', or upload release/updates your own way.");
    }
    const storage = storageAt(update.uploadTo, settings);
    const dir = path.join(outDir, 'updates');
    const { version } = app;
    const lists = listsIn(dir, app);
    if (lists.length === 0) throw new Error(`crossbind: ${path.relative(project.root, dir) || dir} has no update of ${version} for ${app.pageUrl}: make it with crossbind updater build -p <platform>.`);
    lists.forEach(({ name, sizes }) => [...sizes.keys()].forEach((hash) => bytesOf(dir, hash, name)));
    // Nothing goes up before every list may.
    const checked = await Promise.all(lists.map(async (list) => ({ ...list, isSent: await isOut(list, version, storage) })));
    for (const list of checked) await send(list, { dir, version, storage, log });
}
