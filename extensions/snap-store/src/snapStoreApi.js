import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DASHBOARD, authorizationOf, refreshed } from './signIn.js';
import { codesIn, errorsIn, saidIn } from './storeErrors.js';

const STORAGE = 'https://storage.snapcraftcontent.com/unscanned-upload/';
const SERIES = '16';
// How often a call the Store was too busy for goes again, and how long it waits where the answer names no time.
const RETRIES = 3;
const RETRY_SECONDS = 10;
// How often an upload asks how far the Store's checks of a snap are, and for how long.
const POLL_SECONDS = 5;
const POLL_MINUTES = 15;

const sleep = (seconds) => new Promise((resolve) => { setTimeout(resolve, seconds * 1000); });
const isTransient = (status) => status === 429 || status >= 500;

// One that does the same when made twice goes again where the Store is down, and any other only where it was too busy to take it.
async function answerTo(url, init, isRepeatable, what) {
    for (let attempt = 0; ; attempt += 1) {
        let response;
        try {
            response = await fetch(url, init());
        } catch (error) {
            if (!isRepeatable || attempt >= RETRIES) throw new Error(`crossbind: the Snap Store was out of reach for ${what}: ${error.cause?.message ?? error.message}`, { cause: error });
            await sleep(RETRY_SECONDS);
            continue;
        }
        const isRetried = isRepeatable ? isTransient(response.status) : response.status === 429;
        if (attempt >= RETRIES || !isRetried) return response;
        await sleep(Number(response.headers.get('retry-after')) || RETRY_SECONDS);
    }
}

function apiError(status, what, body) {
    const said = typeof body === 'string' ? body.slice(0, 200) : saidIn(errorsIn(body)) || body?.detail || '';
    return Object.assign(new Error(`crossbind: the Snap Store answered ${what} with ${status}${said ? `: ${said}` : '.'}`), { status, codes: codesIn(body) });
}

// A caller of the Store's API with the account's sign-in, whose Ubuntu One half it takes anew as that runs out.
export function storeCaller(credentials) {
    let current = credentials;
    return async function call(method, route, { json, form } = {}, isFresh = false) {
        const what = `${method} ${route.split('?')[0]}`;
        const response = await answerTo(`${DASHBOARD}/${route}`, () => ({
            method,
            headers: { accept: 'application/json', authorization: authorizationOf(current), ...(json && { 'content-type': 'application/json' }) },
            body: json ? JSON.stringify(json) : form,
        }), method !== 'POST', what);
        const text = await response.text();
        let body = text;
        try {
            body = text ? JSON.parse(text) : {};
        } catch {
            // Some of the Store's errors are plain text.
        }
        if (response.ok) return body;
        const error = apiError(response.status, what, body);
        if (isFresh || !error.codes.includes('macaroon-needs-refresh')) throw error;
        current = await refreshed(current);
        return call(method, route, { json, form }, true);
    };
}

// What the Store has of a snap: its id, what each channel has out for each architecture, and those revisions; null for a
// name this account has not.
export async function snapOf(call, name) {
    try {
        const { snap, revisions, 'channel-map': map } = await call('GET', `api/v2/snaps/${name}/channel-map`);
        const out = map.map(({ channel, architecture, revision, progressive }) => ({
            channel: channel.replace(/^latest\//, ''), architecture, revision, percentage: progressive?.percentage ?? null,
            version: revisions.find((one) => one.revision === revision)?.version, isPrerelease: revisions.find((one) => one.revision === revision)?.grade === 'devel',
        }));
        return { id: snap.id, name, out, revisions };
    } catch (error) {
        if (error.status === 404) return null;
        throw error;
    }
}

export const digestOf = (file) => crypto.createHash('sha3-384').update(fs.readFileSync(file)).digest('hex');

// Sends a snap, which goes out to the channel by itself once the Store's checks, and its reviewers where they want to
// look, let it through; gives its revision and where it stands.
export async function uploadSnap(call, { name, file, channel }) {
    const form = new FormData();
    form.set('binary', await fs.openAsBlob(file), path.basename(file));
    const what = `the upload of ${path.basename(file)}`;
    const response = await answerTo(STORAGE, () => ({ method: 'POST', headers: { accept: 'application/json' }, body: form }), true, what);
    const stored = await response.json().catch(() => ({}));
    if (!response.ok || !stored.successful) throw apiError(response.status, what, stored);
    const pushed = await call('POST', 'dev/api/snap-push/', {
        json: {
            name, series: SERIES, updown_id: stored.upload_id, binary_filesize: fs.statSync(file).size, source_uploaded: false, channels: [channel],
        },
    });
    const { origin, pathname } = new URL(pushed.status_details_url);
    if (origin !== DASHBOARD) throw new Error(`crossbind: the Snap Store named ${origin} for the state of ${path.basename(file)}, which is none of its own.`);
    for (let waited = 0; ; waited += POLL_SECONDS) {
        const { processed, code, revision, errors = [] } = await call('GET', pathname.slice(1));
        if (errors.length > 0 || code === 'processing_error') throw new Error(`crossbind: the Snap Store refused ${path.basename(file)}: ${saidIn(errors) || code}`);
        if (processed || waited >= POLL_MINUTES * 60) return { revision, code: processed ? code : 'being_processed' };
        await sleep(POLL_SECONDS);
    }
}

export const releaseRevision = (call, { name, revision, channel, percentage = null }) => call('POST', 'dev/api/snap-release/', {
    json: { name, revision: String(revision), channels: [channel], ...(percentage !== null && { progressive: { percentage, paused: false } }) },
});

const lines = (text) => (text ?? '').replace(/\r\n/g, '\n').trim();
const sha256 = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const TYPES = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' };

async function sendTexts(call, id, { texts, categories }) {
    const now = await call('GET', `dev/api/snaps/${id}/metadata`);
    const had = (now.categories?.items ?? []).map(({ name }) => name).sort().join();
    const changed = {
        ...Object.fromEntries(Object.entries(texts).filter(([field, text]) => lines(now[field]) !== text)),
        ...(categories && had !== [...categories].sort().join() && { categories }),
    };
    if (Object.keys(changed).length > 0) await call('PUT', `dev/api/snaps/${id}/metadata`, { json: changed });
    return Object.keys(changed);
}

// The Store drops each image a change does not name, so those the project has none of are named as the Store has them.
async function sendImages(call, id, own, iconFile) {
    if (Object.keys(own).length === 0 && !iconFile) return [];
    const now = await call('GET', `dev/api/snaps/${id}/binary-metadata`);
    const isBare = iconFile && !own.icon && !now.some(({ type }) => type === 'icon');
    const images = isBare ? { icon: [iconFile()], ...own } : own;
    const types = Object.keys(images);
    const form = new FormData();
    const given = types.flatMap((type) => images[type].map((file, index) => {
        const hash = sha256(file);
        const same = now.find((one) => one.type === type && one.hash === hash);
        if (same) return same;
        const key = `${type}_${index}`;
        form.set(key, new Blob([fs.readFileSync(file)], { type: TYPES[path.extname(file).toLowerCase()] }), path.basename(file));
        return { key, type, filename: path.basename(file), hash };
    }));
    const hashesOf = (all, type) => all.filter((one) => one.type === type).map(({ hash }) => hash).join();
    const changed = types.filter((type) => hashesOf(now, type) !== hashesOf(given, type));
    if (changed.length === 0) return [];
    form.set('info', JSON.stringify([...given, ...now.filter(({ type }) => !types.includes(type))]));
    await call('PUT', `dev/api/snaps/${id}/binary-metadata`, { form });
    return changed;
}

// Sends the page's texts, categories and images that differ from the Store's, and gives which did. iconFile makes the
// app's own icon, which goes where neither the page nor the Store has one, as the Store takes none from the snap.
export async function sendPage(call, id, page, iconFile) {
    return [...await sendTexts(call, id, page), ...await sendImages(call, id, page.images, iconFile)];
}
