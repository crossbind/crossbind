import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import { text } from 'node:stream/consumers';
import { PNG } from 'pngjs';
import upath from 'upath';
import {
    afterEach, beforeEach, describe, expect, test, vi,
} from 'vitest';
import snapStore from '../../../extensions/snap-store/index.js';
import { authorizationOf } from '../../../extensions/snap-store/src/signIn.js';
import { pngOf, writeUnder } from './listingImages.js';

const packet = (key, value) => {
    const body = Buffer.concat([Buffer.from(`${key} `), Buffer.from(value), Buffer.from('\n')]);
    return Buffer.concat([Buffer.from((body.length + 4).toString(16).padStart(4, '0')), body]);
};
const macaroon = (packets, signature) => Buffer.concat([...packets.map(([key, value]) => packet(key, value)), packet('signature', Buffer.from(signature, 'hex'))]).toString('base64url');
const SIGNATURE = 'ab'.repeat(32);
const ROOT = macaroon([
    ['location', 'myapps.developer.ubuntu.com'], ['identifier', 'MyApps'], ['cid', 'first'], ['cid', 'CAVEAT'], ['vid', 'x'], ['cl', 'login.ubuntu.com'], ['cid', 'last'],
], SIGNATURE);
const dischargeOf = (name) => macaroon([['location', 'login.ubuntu.com'], ['identifier', name]], SIGNATURE);
const exported = (value) => Buffer.from(JSON.stringify(value)).toString('base64');
const CREDENTIALS = exported({ t: 'u1-macaroon', v: { r: ROOT, d: dischargeOf('one') } });
// A browser going to a page of this machine; fetch needs the setTimeout the tests replace.
const browse = (url, { method = 'GET', body = '', ...options } = {}) => new Promise((resolve, reject) => {
    http.request(url, { ...options, method, headers: { 'content-type': 'application/x-www-form-urlencoded' } }, async (response) => {
        resolve({ status: response.statusCode, page: await text(response) });
    }).on('error', reject).end(body);
});
const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
const STATUS = '/dev/api/snaps/ID/builds/B/status';
const digest = (text, type = 'sha3-384') => crypto.createHash(type).update(text).digest('hex');

let project;
let requests;
let answers;
let settings;

const entry = (channel, architecture, revision, percentage = null) => ({ channel: `latest/${channel}`, architecture, revision, progressive: { paused: null, percentage, 'current-percentage': null } });
const mapOf = (entries = [], revisions = []) => () => json(200, {
    snap: { id: 'ID', name: 'demo' }, 'channel-map': entries, revisions: revisions.map(([revision, version, extra]) => ({ revision, version, grade: 'stable', 'sha3-384': 'none', ...extra })),
});

// The Store and Ubuntu One, by method and path; a list answers in turn.
async function store(url, init = {}) {
    const { origin, pathname } = new URL(url);
    const route = `${init.method ?? 'GET'} ${origin === 'https://dashboard.snapcraft.io' ? '' : new URL(url).host}${pathname}`;
    const { body } = init;
    requests.push({ route, authorization: init.headers?.authorization, body: typeof body === 'string' ? JSON.parse(body) : body });
    const answer = answers[route];
    if (requests.length > 500) throw new Error('asked without end');
    if (!answer) return json(500, { error_list: [{ code: 'none', message: `unanswered ${route}` }] });
    return (Array.isArray(answer) ? answer.shift() : answer)();
}
const routes = () => requests.map(({ route }) => route);
const sentTo = (route) => requests.filter((one) => one.route === route).map(({ body }) => body);

const { publisher } = snapStore();
function contextOf(command, { version = '1.2.3', options = {}, rollout = null, answersGiven = null, browser = null, icon } = {}) {
    const logs = [];
    const asked = [];
    const ask = async (question) => {
        asked.push(question);
        if (!answersGiven.length) throw new Error(`unanswered ${question}`);
        return answersGiven.shift();
    };
    return {
        logs, asked, command, rollout, settings, options: { channel: 'edge', ...options },
        project: { root: project, name: 'demo' }, product: { name: 'Demo', version, icon }, work: upath.join(project, 'work'),
        log: (line) => logs.push(line), warn: (line) => logs.push(`warning: ${line}`),
        terminal: answersGiven && { ask, askYesNo: async (question) => await ask(question) !== 'n', open: (url) => { asked.push(url); browser?.(new URL(url)); } },
    };
}
async function run(command, given = {}, arches = ['x64', 'arm64']) {
    const context = contextOf(command, given);
    const { session, missing } = await publisher.check(context);
    if (missing) throw new Error(missing.join('\n'));
    const files = arches.map((arch) => {
        const file = upath.join(project, 'work', `demo-linux-${arch}.snap`);
        writeUnder(upath.join(project, 'work'), `demo-linux-${arch}.snap`, `snap of ${arch}`);
        return { file, arch, name: `demo-linux-${arch}`, form: 'snap' };
    });
    const result = await publisher[command]({ ...context, session, files });
    return { ...context, result };
}
const uploadAnswers = (...states) => ({
    'POST storage.snapcraftcontent.com/unscanned-upload/': () => json(200, { successful: true, upload_id: 'U1' }),
    'POST /dev/api/snap-push/': () => json(202, { success: true, status_details_url: `https://dashboard.snapcraft.io${STATUS}` }),
    [`GET ${STATUS}`]: states.map((state) => () => json(200, state)),
});
const ready = (revision) => ({ processed: true, code: 'ready_to_release', revision });

beforeEach(() => {
    project = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-snap-store-')));
    requests = [];
    settings = { SNAP_STORE_CREDENTIALS: CREDENTIALS };
    answers = { 'GET /api/v2/snaps/demo/channel-map': mapOf(), 'POST /dev/api/snap-release/': () => json(200, { success: true }) };
    vi.stubGlobal('fetch', vi.fn(store));
    vi.stubGlobal('setTimeout', (call) => { queueMicrotask(call); });
});

afterEach(() => {
    vi.unstubAllGlobals();
    fs.rmSync(project, { recursive: true, force: true });
});

describe("the Snap Store's sign-in", () => {
    test("binds Ubuntu One's token to the Store's, as libmacaroons' own example does", () => {
        const root = macaroon([['identifier', 'root']], 'd27db2fd1f22760e4c3dae8137e2d8fc1df6c0741c18aed4b97256bf78d1f55c');
        const discharge = macaroon([['identifier', 'discharge']], '2ed1049876e9d5840950274b579b0770317df54d338d9d3039c7c67d0d91d63c');
        const [, sentRoot, bound] = /^Macaroon root=(.+), discharge=(.+)$/.exec(authorizationOf({ root, discharge }));
        expect(sentRoot).toBe(root);
        expect(bound).toBe(macaroon([['identifier', 'discharge']], 'd115ef1c133b1126978d5ab27f69d99ba9d0468cd6c1b7e47b8c1c59019cb019'));
    });

    // What Ubuntu One's page hands back once its user answers, in the address or in a form.
    const answered = (page, fields, method = 'GET') => {
        const back = new URL(page.searchParams.get('openid.return_to'));
        const given = new URLSearchParams(Object.entries(fields).map(([key, value]) => [`openid.${key}`, value]));
        if (method === 'POST') return browse(back, { method, body: String(given) });
        return browse(`${back}&${given}`);
    };
    const signedIn = { mode: 'id_res', 'macaroon.discharge': dischargeOf('one') };

    test.each(['GET', 'POST'])("is made on Ubuntu One's own page, which answers by %s, and kept as snapcraft exports it", async (method) => {
        settings = {};
        answers['POST /dev/api/acl/'] = () => json(200, { macaroon: ROOT });
        const told = [];
        const context = contextOf('upload', {
            answersGiven: ['y'],
            browser: async (page) => { told.push(await answered(page, signedIn, method)); },
        });
        expect(await publisher.check(context)).toEqual({ settings: { SNAP_STORE_CREDENTIALS: CREDENTIALS } });
        await vi.waitFor(() => expect(told).toHaveLength(1));
        expect(told[0].page).toContain('Close this tab');

        const [question, opened] = context.asked;
        expect(question).toBe('Sign in now? [Y/n] ');
        const page = new URL(opened);
        const asks = Object.fromEntries(page.searchParams);
        expect(page.origin + page.pathname).toBe('https://login.ubuntu.com/+openid');
        expect(asks).toMatchObject({ 'openid.mode': 'checkid_setup', 'openid.macaroon.caveat_id': 'CAVEAT' });
        expect(asks['openid.realm']).toMatch(/^http:\/\/localhost:\d+\/$/);
        expect(asks['openid.return_to'].startsWith(asks['openid.realm'])).toBe(true);
        expect(routes()).toEqual(['POST /dev/api/acl/']);
        expect(context.logs.join('\n')).not.toContain(dischargeOf('one'));
    });

    test('turns away an answer that is not its own', async () => {
        settings = {};
        answers['POST /dev/api/acl/'] = () => json(200, { macaroon: ROOT });
        const turned = [];
        const browser = async (page) => {
            const { origin } = new URL(page.searchParams.get('openid.return_to'));
            const forged = `openid.mode=id_res&openid.macaroon.discharge=${dischargeOf('two')}`;
            for (const path of [`/?${forged}`, `/?state=guessed&${forged}`, '//']) turned.push((await browse(origin, { path })).status);
            await answered(page, signedIn);
        };
        expect(await publisher.check(contextOf('upload', { answersGiven: ['y'], browser }))).toEqual({ settings: { SNAP_STORE_CREDENTIALS: CREDENTIALS } });
        expect(turned).toEqual([400, 400, 400]);
    });

    test.each([
        ['cancelled', { mode: 'cancel' }, 'it was cancelled.'],
        ['without access to the Store', { mode: 'id_res' }, 'it gave no access to the Snap Store: leave "Service authorization" ticked on its page.'],
        ['ended with an error', { mode: 'error', error: 'Bad request' }, 'Bad request'],
    ])('is asked for again once %s, and named as missing once the user says no', async (_, fields, why) => {
        settings = {};
        answers['POST /dev/api/acl/'] = () => json(200, { macaroon: ROOT });
        const context = contextOf('upload', { answersGiven: ['y', 'n'], browser: (page) => answered(page, fields) });
        const { missing } = await publisher.check(context);
        expect(context.logs.at(-1)).toBe(`crossbind: Ubuntu One made no sign-in: ${why}`);
        expect(context.asked.at(-1)).toBe('Try again? [Y/n] ');
        expect(missing[0]).toContain('CROSSBIND_SNAP_STORE_CREDENTIALS');
        expect((await publisher.check(contextOf('upload'))).missing).toEqual(missing);
    });

    test('names the host that is out of reach', async () => {
        settings = {};
        answers['POST /dev/api/acl/'] = () => { throw new TypeError('fetch failed', { cause: new Error('getaddrinfo ENOTFOUND dashboard.snapcraft.io') }); };
        await expect(publisher.check(contextOf('upload', { answersGiven: ['y'] }))).rejects.toThrow('crossbind: dashboard.snapcraft.io was out of reach: getaddrinfo ENOTFOUND dashboard.snapcraft.io');
    });

    test('is refused, without being shown, where the setting holds another kind', async () => {
        for (const value of ['not base64 at all', exported({ t: 'macaroon', v: 'TOKEN' }), exported({ r: 'TOKEN' })]) {
            settings = { SNAP_STORE_CREDENTIALS: value };
            const error = await publisher.check(contextOf('upload')).catch((one) => one);
            expect(error.message).toContain('holds no Ubuntu One sign-in');
            expect(error.message).not.toContain(value);
        }
    });

    test("is taken anew once where Ubuntu One's half ran out", async () => {
        const stale = () => json(401, { error_list: [{ code: 'macaroon-needs-refresh', message: 'Refresh' }] });
        answers['GET /api/v2/snaps/demo/channel-map'] = [stale, mapOf()];
        answers['POST login.ubuntu.com/api/v2/tokens/refresh'] = () => json(200, { discharge_macaroon: dischargeOf('two') });
        const { session } = await publisher.check(contextOf('state'));
        expect(session.snap.id).toBe('ID');
        expect(requests.at(-1).authorization).toBe(authorizationOf({ root: ROOT, discharge: dischargeOf('two') }));

        answers['GET /api/v2/snaps/demo/channel-map'] = stale;
        await expect(publisher.check(contextOf('state'))).rejects.toThrow('answered GET api/v2/snaps/demo/channel-map with 401: Refresh');
        answers['POST login.ubuntu.com/api/v2/tokens/refresh'] = () => json(401, { error_list: [{ code: 'x', message: 'Expired' }] });
        await expect(publisher.check(contextOf('state'))).rejects.toThrow('takes this sign-in no more (Expired): run crossbind config delete SNAP_STORE_CREDENTIALS');
    });
});

describe('an upload to the Snap Store', () => {
    test('stops before the build at stable, at no channel, and at a prerelease beside edge and beta', async () => {
        await expect(publisher.check(contextOf('upload', { options: { channel: 'stable' } }))).rejects.toThrow('crossbind release snap-store');
        await expect(publisher.check(contextOf('upload', { options: { channel: 'nightly' } }))).rejects.toThrow('nightly is none of them');
        await expect(publisher.check(contextOf('upload', { version: '1.2.3-beta.1', options: { channel: 'candidate' } }))).rejects.toThrow('keeps a prerelease version');
        expect((await publisher.check(contextOf('upload', { version: '1.2.3-beta.1' }))).session.snap.name).toBe('demo');
        expect((await publisher.check(contextOf('upload', { version: '1.2.3+a-b', options: { channel: 'candidate' } }))).session.snap.name).toBe('demo');
    });

    test('asks for a name the account has not, which a terminal waits for', async () => {
        const missing = () => json(404, { 'error-list': [{ code: 'resource-not-found', message: 'none' }] });
        answers['GET /api/v2/snaps/demo/channel-map'] = missing;
        await expect(publisher.check(contextOf('upload'))).rejects.toThrow('has no snap named demo of this account');
        answers['GET /api/v2/snaps/demo/channel-map'] = [missing, mapOf()];
        const context = contextOf('upload', { answersGiven: [''] });
        expect((await publisher.check(context)).session.snap.id).toBe('ID');
        expect(context.asked).toContain('https://dashboard.snapcraft.io/register-snap/');
    });

    test("sends each architecture's snap to the channel and waits for the Store's checks", async () => {
        Object.assign(answers, uploadAnswers({ processed: false, code: 'being_processed' }, ready(3), ready(4)));
        const { logs } = await run('upload', { options: { channel: 'beta' } });
        expect(sentTo('POST /dev/api/snap-push/')).toEqual([11, 13].map((size) => ({
            name: 'demo', series: '16', updown_id: 'U1', binary_filesize: size, source_uploaded: false, channels: ['beta'],
        })));
        const [first] = sentTo('POST storage.snapcraftcontent.com/unscanned-upload/');
        expect(first.get('binary').name).toBe('demo-linux-x64.snap');
        expect(await first.get('binary').text()).toBe('snap of x64');
        expect(requests.find(({ route }) => route.includes('storage')).authorization).toBeUndefined();
        expect(logs).toEqual([
            'crossbind: uploading demo-linux-x64.snap and demo-linux-arm64.snap to the Snap Store.',
            "crossbind: demo 1.2.3 for x64, revision 3, is out to the Snap Store's beta channel.",
            "crossbind: demo 1.2.3 for arm64, revision 4, is out to the Snap Store's beta channel.",
            'crossbind: testers get it with sudo snap install demo --beta; crossbind release snap-store puts it out to everyone.',
        ]);
    });

    test("tells of a snap the Store's reviewers hold, and one its checks take long over", async () => {
        Object.assign(answers, uploadAnswers({ processed: true, code: 'need_manual_review', revision: 1 }), { [`GET ${STATUS}`]: [
            () => json(200, { processed: true, code: 'need_manual_review', revision: 1 }), ...Array.from({ length: 181 }, () => () => json(200, { processed: false, code: 'being_processed' })),
        ] });
        const { logs } = await run('upload');
        expect(logs).toHaveLength(3);
        expect(logs[1]).toContain("demo 1.2.3 for x64, revision 1, waits for the Snap Store's reviewers");
        expect(logs[2]).toContain('still checks demo 1.2.3 for arm64');
    });

    test("stops at the Store's refusals, with its words", async () => {
        Object.assign(answers, uploadAnswers({ processed: true, code: 'processing_error', errors: [{ code: null, message: 'bad plug' }, { message: 'bad icon' }] }));
        await expect(run('upload')).rejects.toThrow('refused demo-linux-x64.snap: bad plug; bad icon');
        answers['POST /dev/api/snap-push/'] = () => new Response('Developer has not signed agreement.', { status: 403 });
        await expect(run('upload')).rejects.toThrow('with 403: Developer has not signed agreement.');
        answers['POST /dev/api/snap-push/'] = () => json(400, { success: false, errors: [{ name: ['This field is required.'] }] });
        await expect(run('upload')).rejects.toThrow('with 400: name: This field is required.');
        answers['POST storage.snapcraftcontent.com/unscanned-upload/'] = () => json(200, { successful: false });
        await expect(run('upload')).rejects.toThrow('answered the upload of demo-linux-x64.snap');
    });

    test("sends the sign-in to the Store's own address alone", async () => {
        Object.assign(answers, uploadAnswers(ready(3)), { 'POST /dev/api/snap-push/': () => json(202, { status_details_url: 'https://elsewhere.example.test/status' }) });
        await expect(run('upload')).rejects.toThrow('named https://elsewhere.example.test');
        expect(routes().some((route) => route.includes('elsewhere'))).toBe(false);
    });

    test('puts a snap the Store has already on the channel, and sends the other', async () => {
        Object.assign(answers, uploadAnswers(ready(4)));
        answers['GET /api/v2/snaps/demo/channel-map'] = mapOf([entry('beta', 'amd64', 3)], [[3, '1.2.3', { 'sha3-384': digest('snap of x64') }]]);
        const { logs } = await run('upload');
        expect(sentTo('POST /dev/api/snap-release/')).toEqual([{ name: 'demo', revision: '3', channels: ['edge'] }]);
        expect(sentTo('POST /dev/api/snap-push/')).toHaveLength(1);
        expect(logs[1]).toContain('as revision 3, now out to its edge channel');
    });
});

describe('a release on the Snap Store', () => {
    const TESTED = [entry('edge', 'amd64', 5), entry('beta', 'amd64', 3), entry('edge', 'arm64', 6), entry('stable', 'amd64', 1), entry('stable', 'arm64', 2)];
    const REVISIONS = [[1, '1.0.0'], [2, '1.0.0'], [3, '1.1.0'], [5, '1.2.3'], [6, '1.2.3']];

    test('puts the newest snap testers have on stable for each architecture, with no build', async () => {
        answers['GET /api/v2/snaps/demo/channel-map'] = mapOf(TESTED, REVISIONS);
        const { logs } = await run('release');
        expect(sentTo('POST /dev/api/snap-release/')).toEqual(['5', '6'].map((revision) => ({ name: 'demo', revision, channels: ['stable'] })));
        expect(logs).toEqual(['x64, revision 5', 'arm64, revision 6'].map((what) => `crossbind: demo 1.2.3 for ${what}, is out on the Snap Store's stable channel.`));
    });

    test('starts with a share of the devices, raises it, and leaves what is out as it is', async () => {
        answers['GET /api/v2/snaps/demo/channel-map'] = mapOf([...TESTED, entry('stable', 'amd64', 5, 10)], REVISIONS);
        const { logs } = await run('release', { rollout: 10 });
        expect(sentTo('POST /dev/api/snap-release/')).toEqual([{ name: 'demo', revision: '6', channels: ['stable'], progressive: { percentage: 10, paused: false } }]);
        expect(logs[0]).toContain('or a newer one already');
        requests = [];
        await run('release');
        expect(sentTo('POST /dev/api/snap-release/').map(({ revision, progressive }) => [revision, progressive])).toEqual([['5', undefined], ['6', undefined]]);
    });

    test('never goes back from a newer snap on stable', async () => {
        answers['GET /api/v2/snaps/demo/channel-map'] = mapOf([entry('edge', 'amd64', 5), entry('stable', 'amd64', 7)], [[5, '1.2.3'], [7, '1.3.0']]);
        await run('release');
        expect(sentTo('POST /dev/api/snap-release/')).toEqual([]);
    });

    test('stops where testers have none or a prerelease, and warns of two versions', async () => {
        await expect(run('release')).rejects.toThrow('no snap of demo on candidate, beta or edge');
        answers['GET /api/v2/snaps/demo/channel-map'] = mapOf([entry('edge', 'amd64', 5)], [[5, '1.2.3-beta.1', { grade: 'devel' }]]);
        await expect(run('release')).rejects.toThrow('keeps a prerelease version, as demo 1.2.3-beta.1');
        answers['GET /api/v2/snaps/demo/channel-map'] = mapOf([entry('edge', 'amd64', 5), entry('edge', 'arm64', 3)], REVISIONS);
        const { logs } = await run('release');
        expect(logs[0]).toBe('warning: crossbind: testers have demo 1.2.3 for x64 and demo 1.1.0 for arm64, and each goes out as it is.');
    });
});

describe("a snap's page", () => {
    const write = (name, content) => writeUnder(upath.join(project, 'store/snap-store'), name, content);
    const METADATA = '/dev/api/snaps/ID/metadata';
    const IMAGES = '/dev/api/snaps/ID/binary-metadata';
    const KEPT = { type: 'icon', filename: 'icon.png', url: 'https://example.test/icon.png', hash: 'kept' };

    beforeEach(() => {
        write('store.json', JSON.stringify({ title: 'Demo', website: 'https://example.test', categories: ['utilities', 'development'] }));
        write('description.txt', 'A demo.\r\nOf two lines.\n');
        write('screenshots/1.png', pngOf(1280, 800));
        write('screenshots/2.png', pngOf(800, 1280));
        answers[`GET ${METADATA}`] = () => json(200, { title: 'Demo', website: null, description: 'Old', categories: { items: [{ name: 'development' }] } });
        answers[`GET ${IMAGES}`] = () => json(200, [KEPT]);
        answers[`PUT ${METADATA}`] = () => json(200, {});
        answers[`PUT ${IMAGES}`] = () => json(200, []);
    });

    test('sends what differs, and keeps the images the project has none of', async () => {
        const { logs } = await run('send');
        expect(sentTo(`PUT ${METADATA}`)).toEqual([{ description: 'A demo.\nOf two lines.', website: 'https://example.test', categories: ['utilities', 'development'] }]);
        const [form] = sentTo(`PUT ${IMAGES}`);
        const info = JSON.parse(form.get('info'));
        expect(info.map(({ type, filename }) => [type, filename])).toEqual([['screenshot', '1.png'], ['screenshot', '2.png'], ['icon', 'icon.png']]);
        expect(info[2]).toEqual(KEPT);
        expect(info[0].hash).toBe(digest(pngOf(1280, 800), 'sha256'));
        expect(form.get(info[0].key).type).toBe('image/png');
        expect(logs[0]).toContain('changed its description, website, categories and screenshot');
    });

    describe("without an icon of its own, where the app has one", () => {
        const iconOf = (size, byteAt) => {
            const image = new PNG({ width: size, height: size });
            image.data.forEach((_, index) => { image.data[index] = byteAt(index); });
            return PNG.sync.write(image);
        };
        // What no PNG makes smaller.
        const noise = (index) => crypto.createHash('md5').update(String(index)).digest()[0];
        const appIcon = (content = iconOf(1024, () => 200)) => {
            writeUnder(project, 'app-icon.png', content);
            return upath.join(project, 'app-icon.png');
        };
        const sentIcon = () => {
            const [form] = sentTo(`PUT ${IMAGES}`);
            const { key, hash } = JSON.parse(form.get('info')).find(({ type }) => type === 'icon');
            return { file: form.get(key), hash };
        };

        test("gets the app's, at a size the Store takes", async () => {
            const { logs } = await run('send', { icon: appIcon() });
            expect(JSON.parse(sentTo(`PUT ${IMAGES}`)[0].get('info')).at(-1)).toEqual(KEPT);
            expect(logs[0]).not.toContain('icon');

            requests = [];
            answers[`GET ${IMAGES}`] = () => json(200, []);
            const { logs: told } = await run('send', { icon: appIcon() });
            const { file, hash } = sentIcon();
            const bytes = Buffer.from(await file.arrayBuffer());
            expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20), digest(bytes, 'sha256')]).toEqual([512, 512, hash]);
            expect(told[0]).toContain('icon');

            requests = [];
            await run('send', { icon: appIcon(iconOf(512, noise)) });
            const small = Buffer.from(await sentIcon().file.arrayBuffer());
            expect(small.readUInt32BE(16)).toBe(256);
            expect(small.length).toBeLessThanOrEqual(256_000);
        });

        test.each(['send', 'release'])('gets it on a %s of a project with no page too', async (command) => {
            fs.rmSync(upath.join(project, 'store'), { recursive: true });
            answers[`GET ${IMAGES}`] = () => json(200, []);
            answers['GET /api/v2/snaps/demo/channel-map'] = mapOf([entry('edge', 'amd64', 5)], [[5, '1.2.3']]);
            const { logs } = await run(command, { icon: appIcon() });
            expect(sentIcon().file.type).toBe('image/png');
            expect(routes()).not.toContain(`PUT ${METADATA}`);
            expect(logs[0]).toBe("crossbind: demo's page in the Snap Store changed its icon, as the project has it.");
        });
    });

    test('sends nothing where the Store has it all, and a new order alone where only that differs', async () => {
        const shot = (name, width, height) => ({ type: 'screenshot', filename: name, url: `https://example.test/${name}`, hash: digest(pngOf(width, height), 'sha256') });
        const both = [shot('1.png', 1280, 800), shot('2.png', 800, 1280)];
        answers[`GET ${METADATA}`] = () => json(200, { title: 'Demo', website: 'https://example.test', description: 'A demo.\r\nOf two lines.', categories: { items: [{ name: 'utilities' }, { name: 'development' }] } });
        answers[`GET ${IMAGES}`] = () => json(200, both);
        expect((await run('send')).logs[0]).toContain('has already');
        expect(routes().filter((route) => route.startsWith('PUT'))).toEqual([]);

        answers[`GET ${IMAGES}`] = () => json(200, [...both].reverse());
        await run('send');
        const [form] = sentTo(`PUT ${IMAGES}`);
        expect([...form.keys()]).toEqual(['info']);
        expect(JSON.parse(form.get('info'))).toEqual(both);
    });

    test('goes with a release, before the snaps', async () => {
        answers['GET /api/v2/snaps/demo/channel-map'] = mapOf([entry('edge', 'amd64', 5)], [[5, '1.2.3']]);
        await run('release');
        expect(routes().slice(-3)).toEqual([`GET ${IMAGES}`, `PUT ${IMAGES}`, 'POST /dev/api/snap-release/']);
    });

    test('names every image the Store would refuse before anything goes', async () => {
        write('icon.png', pngOf(1024, 1024));
        write('icon.jpg', 'none');
        write('banner.png', pngOf(1000, 500));
        write('screenshots/3.png', pngOf(1500, 480));
        const { missing } = await publisher.check(contextOf('send'));
        expect(missing).toHaveLength(5);
        expect(missing.join('\n')).toMatch(/two files of the icon[^]*icon\.jpg holds no PNG or JPEG[^]*1024 × 1024[^]*banner\.png is 1000 × 500[^]*3\.png is 1500 × 480/);
        expect(requests).toEqual([]);
    });

    test('takes no file or field it does not know, and is none without its folder', async () => {
        write('en-US/title.txt', 'x');
        await expect(publisher.check(contextOf('send'))).rejects.toThrow("is none of the files a snap's page takes");
        fs.rmSync(upath.join(project, 'store/snap-store/en-US'), { recursive: true });
        write('store.json', JSON.stringify({ category: 'x' }));
        await expect(publisher.check(contextOf('send'))).rejects.toThrow('unknown field category');
        write('store.json', JSON.stringify({ summary: 'x'.repeat(129) }));
        await expect(publisher.check(contextOf('send'))).rejects.toThrow('takes 128 at most');
        fs.rmSync(upath.join(project, 'store'), { recursive: true });
        expect((await run('send')).logs[0]).toContain('nothing went to the Snap Store');
        expect(requests).toEqual([]);
    });
});

describe('crossbind store on the Snap Store', () => {
    test('tells what each channel has', async () => {
        expect((await run('state')).result).toEqual(['no snap of demo out yet']);
        answers['GET /api/v2/snaps/demo/channel-map'] = mapOf([entry('edge', 'amd64', 5), entry('edge', 'arm64', 6), entry('stable', 'amd64', 1), entry('stable', 'amd64', 5, 10)], [[1, '1.0.0'], [5, '1.2.3'], [6, '1.2.3']]);
        expect((await run('state')).result).toEqual([
            'stable: 1.0.0 for x64 (revision 1) and 1.2.3 for x64 (revision 5, to 10% of its devices)',
            'edge: 1.2.3 for x64 (revision 5) and 1.2.3 for arm64 (revision 6)',
        ]);
    });

    test('tells what goes, what to fix and the steps by hand, and asks the Store nothing', () => {
        writeUnder(upath.join(project, 'store/snap-store'), 'store.json', JSON.stringify({ summary: 'A demo' }));
        writeUnder(upath.join(project, 'store/snap-store'), 'icon.png', pngOf(20, 20));
        const told = publisher.guide({ project: { root: project, name: 'My_App' }, product: { icon: 'app-icon.png' } });
        expect(told.sends).toEqual([expect.stringMatching(/summary, icon$/)]);
        expect(told.problems[0]).toContain('icon.png is 20 × 20');
        expect(told.steps[0].text).toContain('Register the name my-app,');
        expect(told.steps.at(-1).text).toContain('CROSSBIND_SNAP_STORE_CREDENTIALS');
        expect(publisher.guide({ project: { root: project, name: '...' }, product: {} }).problems[0]).toContain('makes no snap name');
        fs.rmSync(upath.join(project, 'store'), { recursive: true });
        expect(publisher.guide({ project: { root: project, name: 'demo' }, product: { icon: 'app-icon.png' } }).sends).toEqual(["the app's own icon, where the page has none"]);
        expect(publisher.guide({ project: { root: project, name: 'demo' }, product: {} }).sends).toEqual([]);
        expect(requests).toEqual([]);
    });
});
