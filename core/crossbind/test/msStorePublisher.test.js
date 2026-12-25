import { PNG } from 'pngjs';
import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import {
    afterEach, beforeEach, describe, expect, test, vi,
} from 'vitest';
import microsoftStore from '../../../extensions/microsoft-store/index.js';
import { pngOf, writeUnder } from './listingImages.js';

const IDENTITY = { name: '12345Example.Demo', publisher: 'CN=1A2B3C4D', publisherDisplayName: 'Example' };
const SAS = 'https://storage.example.test/ingestion/abc?sv=2014-02-14&sig=x';
const PUBLISHED = { id: '1', resourceLocation: 'applications/9N1/submissions/1' };
const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

let project;
let made;
let put;
// Partner Center as an upload sees one app: the app given, or none, the statuses of a committed submission in turn, and
// the status of the one an upload left.
function partnerCenter(app, statuses = ['PreProcessing'], pendingStatus = 'PendingCommit') {
    vi.stubGlobal('fetch', async (url, init = {}) => {
        const address = String(url);
        made.push(`${init.method ?? 'GET'} ${address.replace('https://manage.devcenter.microsoft.com/v1.0/my/', '')}`);
        if (init.method === 'PUT' && address.includes('/submissions/')) put = JSON.parse(init.body);
        if ((init.method ?? 'GET') === 'GET' && address.endsWith('/submissions/S2')) {
            return json(200, {
                id: 'S2', status: pendingStatus, fileUploadUrl: SAS, applicationPackages: [{ fileName: 'demo-win32-x64.msix', fileStatus: 'Uploaded' }], listings: {}, packageDeliveryOptions: {},
            });
        }
        if (address.startsWith('https://login.microsoftonline.com/')) return json(200, { access_token: 'store-token', expires_in: 3600 });
        if (address.includes('applications?$top=')) return json(200, { value: app ? [app] : [], totalCount: app ? 1 : 0 });
        if (init.method === 'POST' && address.endsWith('/submissions')) {
            return json(200, {
                id: 'S2', fileUploadUrl: SAS, applicationPackages: [], listings: {}, packageDeliveryOptions: {},
            });
        }
        if (address.endsWith('/status')) {
            const next = statuses.shift();
            return json(200, typeof next === 'string' ? { status: next } : next);
        }
        if (address.startsWith('https://storage.example.test/')) return new Response(null, { status: 201 });
        return json(200, {});
    });
}
const appOf = (fields = {}) => ({
    id: '9N1', primaryName: 'Demo', packageIdentityName: IDENTITY.name, publisherName: IDENTITY.publisher, lastPublishedApplicationSubmission: PUBLISHED, ...fields,
});

// The api an upload gives the publisher: its options, the project, the app's config and the terminal's answers.
const { publisher } = microsoftStore(IDENTITY);
let settings;
const credentials = () => {
    settings = { MICROSOFT_STORE_TENANT_ID: 'T1', MICROSOFT_STORE_CLIENT_ID: 'C1', MICROSOFT_STORE_CLIENT_SECRET: 'S3cret' };
};

function apiOf({ options = {}, version = '1.2.3', isGuided = false, answers = [] } = {}) {
    const logs = [];
    return {
        logs,
        api: {
            command: 'upload', platform: 'windows', rollout: options.rollout ?? null,
            project: { root: project, name: 'demo' },
            work: upath.join(project, 'work'),
            product: { name: 'Demo', version, executable: 'demo.exe', icon: upath.join(project, 'icon.png') },
            settings,
            log: line => logs.push(line),
            warn: line => logs.push(line),
            terminal: isGuided ? {
                ask: async () => answers.shift() ?? '', askYesNo: async () => true,
                askHidden: async () => answers.shift() ?? '', open: () => {},
            } : null,
        },
    };
}

async function run(command, api, ...arches) {
    const { session, missing } = await publisher.check({ ...api, command });
    if (missing) throw new Error(missing.join('\n'));
    const files = arches.map(arch => {
        const file = upath.join(project, 'dist', arch);
        writeUnder(file, 'demo.exe', arch);
        return { file, arch, name: 'demo-win32-' + arch };
    });
    return publisher[command]({ ...api, files, session });
}

const FIRST_WAITS = "crossbind: Partner Center has Demo's first submission, S1, in progress: one that waits for its age ratings is finished and submitted there, as crossbind store microsoft-store lists, and later versions go with an upload and a release once it is out.";
const NO_FIRST = "crossbind: Partner Center has no submission of Demo yet: crossbind upload microsoft-store makes its first, with the build's packages and the page.";
const AGE_RATINGS = { code: 'InvalidParameterValue', details: 'Validation error: InvalidMicrosoftAgeRating - ' };
// What crossbind store and a first upload say to finish in Partner Center, of a project with no store.json.
const FINISH = [
    'Age ratings: answer the IARC questionnaire.',
    "Properties, which Partner Center's API takes no more: Privacy policy URL (store/microsoft-store/store.json.privacyUrl would name it), Website (store/microsoft-store/store.json.websiteUrl would name it), Support contact info (store/microsoft-store/store.json.supportContact would name it).",
    'Pricing and availability: the markets, the visibility and the price, as Free.',
    'Submission options › runFullTrust, which Partner Center asks the app to explain, in 500 characters at most: Demo is a Win32 desktop app (demo.exe, entry point Windows.FullTrustApplication) packaged as MSIX, not a UWP app, so it needs runFullTrust to run. It shows its user interface in WebView2 and runs its native code in its own process. The Microsoft Store updates it; it does not update itself.',
    'Submission options › Publishing: once certified, the submission waits for Publish now, as crossbind leaves the first; publishing it as soon as it passes is chosen there.',
];
beforeEach(() => {
    project = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-ms-publisher-')));
    made = [];
    put = null;
    settings = {};
    writeUnder(project, 'icon.png', PNG.sync.write(new PNG({ width: 256, height: 256 })));
});

afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    fs.rmSync(project, { recursive: true, force: true });
});

describe('the Microsoft Store publisher', () => {
    test('checks the identity, version and credentials before a build', async () => {
        const { missing } = await microsoftStore().publisher.check(apiOf({ version: '1.2.3-beta.1' }).api);
        expect(missing).toHaveLength(3);
        expect(missing[0]).toContain('microsoftStore(');
    });

    test('a terminal returns the credentials to the core to save', async () => {
        const { api } = apiOf({ isGuided: true, answers: ['T1', 'C1', 'S3cret'] });
        const result = await publisher.check(api);
        credentials();
        expect(result.settings).toEqual(settings);
    });

    test("finds the app Partner Center reserved by its package's identity, which takes a submission", async () => {
        credentials();
        partnerCenter(appOf());
        const { api } = apiOf();
        const { session } = await publisher.check(api);
        expect(Object.keys(session)).toEqual(['call', 'app', 'page']);
        expect(session.app.id).toBe('9N1');
    });

    test('stops before the build at an app Partner Center lacks, one whose first submission waits there, another publisher, or a submission in progress', async () => {
        credentials();
        partnerCenter(null);
        await expect(publisher.check(apiOf().api)).rejects.toThrow('crossbind: Partner Center has no app whose package identity is 12345Example.Demo, as microsoftStore() names it');
        partnerCenter(appOf({ lastPublishedApplicationSubmission: null, pendingApplicationSubmission: { id: 'S1' } }));
        await expect(publisher.check(apiOf().api)).rejects.toThrow(FIRST_WAITS);
        partnerCenter(appOf({ publisherName: 'CN=OTHER' }));
        await expect(publisher.check(apiOf().api)).rejects.toThrow("crossbind: microsoftStore() names the publisher CN=1A2B3C4D, and Partner Center's app Demo has CN=OTHER");
        partnerCenter(appOf({ pendingApplicationSubmission: { id: 'S1' } }));
        await expect(publisher.check(apiOf().api)).rejects.toThrow('crossbind: Partner Center has submission S1 of Demo in progress, and takes one at a time: submit or delete it there, then upload again.');
    });

    test("stops before the build of an app's first submission where its page lacks what Partner Center makes a listing of", async () => {
        credentials();
        partnerCenter(appOf({ lastPublishedApplicationSubmission: null }));
        writeUnder(project, 'store/microsoft-store/en-US/listing.json', JSON.stringify({ title: 'Demo' }));
        expect(await publisher.check(apiOf().api).catch((error) => upath.toUnix(error.message)))
            .toBe("crossbind: an app's first submission takes a page, of which Partner Center makes its listing: store/microsoft-store/en-US lacks description.txt and images/screenshots.");
        fs.rmSync(upath.join(project, 'store'), { recursive: true, force: true });
        expect(await publisher.check(apiOf().api).catch((error) => upath.toUnix(error.message)))
            .toBe("crossbind: an app's first submission takes a page, of which Partner Center makes its listing: store/microsoft-store holds none, as en-US/description.txt and en-US/images/screenshots would.");
    });

    test('deletes a submission in progress where the terminal says so', async () => {
        credentials();
        partnerCenter(appOf({ pendingApplicationSubmission: { id: 'S1' } }));
        await publisher.check(apiOf({ isGuided: true, answers: ['y'] }).api);
        expect(made).toContain('DELETE applications/9N1/submissions/S1');
    });

    test("uploads the build's packages with the page in a submission it leaves for the release", async () => {
        credentials();
        partnerCenter(appOf());
        writeUnder(project, 'store/microsoft-store/en-US/description.txt', 'The demo app.');
        const { api, logs } = apiOf();
        await run('upload', api, 'x64', 'arm64');
        // Partner Center's calls, which the record keeps without its address, beside the sign-in's and the blob's.
        expect(made.filter((request) => !/^\w+ https:\/\//.test(request))).toEqual([
            'GET applications?$top=100&$skip=0',
            'POST applications/9N1/submissions',
            'PUT applications/9N1/submissions/S2',
        ]);
        expect(put.listings['en-us'].baseListing.description).toBe('The demo app.');
        expect(put.targetPublishMode).toBeUndefined();
        expect(logs.map(upath.toUnix)).toEqual(expect.arrayContaining([
            'crossbind: uploading demo-win32-x64.msix and demo-win32-arm64.msix, with the page store/microsoft-store holds, to Partner Center.',
            'crossbind: Partner Center has Demo 1.2.3 as submission S2, not submitted yet: crossbind release microsoft-store submits it for certification, with the page in store/microsoft-store.',
        ]));
    });

    test("makes the app's first submission of the packages and the page, committed for Partner Center to take them, and names what to finish there", async () => {
        credentials();
        partnerCenter(appOf({ lastPublishedApplicationSubmission: null }), [{ status: 'CommitFailed', statusDetails: { errors: [AGE_RATINGS] } }]);
        writeUnder(project, 'store/microsoft-store/en-US/description.txt', 'The demo app.');
        writeUnder(project, 'store/microsoft-store/en-US/images/screenshots/01.png', pngOf(1920, 1080));
        const { api, logs } = apiOf();
        await run('upload', api, 'x64');
        expect(made.filter((request) => !/^\w+ https:\/\//.test(request))).toEqual([
            'GET applications?$top=100&$skip=0',
            'POST applications/9N1/submissions',
            'PUT applications/9N1/submissions/S2',
            'POST applications/9N1/submissions/S2/commit',
            'GET applications/9N1/submissions/S2/status',
            'GET applications/9N1/submissions/S2',
        ]);
        expect(put).toMatchObject({
            targetPublishMode: 'Manual',
            allowTargetFutureDeviceFamilies: {
                Desktop: true, Mobile: false, Xbox: false, Holographic: false,
            },
        });
        expect(put.listings['en-us'].baseListing.description).toBe('The demo app.');
        expect(logs.slice(-6).map(upath.toUnix)).toEqual([
            "crossbind: Partner Center took Demo 1.2.3's first submission, S2, with the build's packages and the page, and stopped it at its age ratings, which its API takes none of. In Partner Center, finish it and submit it:",
            ...FINISH.map((line) => `crossbind: - ${line}`),
        ]);
    });

});

describe("the Microsoft Store's steps", () => {
    const stepsOf = (store) => store.publisher.guide(apiOf().api).steps.map(({ text }) => text).join('\n');

    test("name where the app's identity goes until the config gives it", () => {
        expect(stepsOf(microsoftStore())).toContain('as microsoftStore({ name, publisher, publisherDisplayName })');
        expect(stepsOf(microsoftStore(IDENTITY))).not.toContain('Product identity');
    });
});

describe('a release on the Microsoft Store', () => {
    test('submits what an upload left for certification, with the page and the share --rollout gives, with no build', async () => {
        credentials();
        partnerCenter(appOf({ pendingApplicationSubmission: { id: 'S2' } }));
        writeUnder(project, 'store/microsoft-store/en-US/description.txt', 'The demo app.');
        const { api, logs } = apiOf({ options: { rollout: 10 } });

        expect(await run('release', api)).toBeUndefined();

        expect(made.filter((request) => !/^\w+ https:\/\//.test(request))).toEqual([
            'GET applications?$top=100&$skip=0',
            'GET applications/9N1/submissions/S2',
            'PUT applications/9N1/submissions/S2',
            'POST applications/9N1/submissions/S2/commit',
            'GET applications/9N1/submissions/S2/status',
        ]);
        expect(put.applicationPackages).toEqual([{ fileName: 'demo-win32-x64.msix', fileStatus: 'Uploaded' }]);
        expect(put.listings['en-us'].baseListing.description).toBe('The demo app.');
        expect(put.packageDeliveryOptions.packageRollout).toEqual({ isPackageRollout: true, packageRolloutPercentage: 10 });
        expect(logs.at(-1)).toBe("crossbind: Demo's submission S2 went to the Microsoft Store, PreProcessing, to reach 10% of the app's users at first, which Partner Center raises. Certification takes up to three business days, and Partner Center mails as it goes.");
    });

    test("names the submission it lacks: none an upload left, one Partner Center took already, the app's first waiting there, or any", async () => {
        credentials();
        partnerCenter(appOf());
        await expect(run('release', apiOf().api)).rejects
            .toThrow("crossbind: Partner Center has no submission of Demo in progress to release: crossbind upload microsoft-store leaves one, with the build's packages.");
        partnerCenter(appOf({ pendingApplicationSubmission: { id: 'S2' } }), [], 'Certification');
        await expect(run('release', apiOf().api)).rejects
            .toThrow('crossbind: Partner Center has submission S2 as Certification already, which goes on as Partner Center mails: crossbind upload microsoft-store leaves the next one to release.');
        partnerCenter(appOf({ lastPublishedApplicationSubmission: null, pendingApplicationSubmission: { id: 'S1' } }));
        await expect(run('release', apiOf().api)).rejects.toThrow(FIRST_WAITS);
        partnerCenter(appOf({ lastPublishedApplicationSubmission: null }));
        await expect(run('release', apiOf().api)).rejects.toThrow(NO_FIRST);
        expect(made.filter((request) => request.endsWith('/commit'))).toEqual([]);
    });

});

describe("the Microsoft Store's page, sent alone", () => {
    test('goes in a submission of the packages Partner Center has, committed for certification, with no build', async () => {
        credentials();
        partnerCenter(appOf());
        writeUnder(project, 'store/microsoft-store/en-US/description.txt', 'The demo app.');
        const { api, logs } = apiOf();

        expect(await run('send', api)).toBeUndefined();

        expect(made).toEqual(expect.arrayContaining(['POST applications/9N1/submissions', 'PUT applications/9N1/submissions/S2', 'POST applications/9N1/submissions/S2/commit']));
        expect(made.some((request) => request.includes('storage.example.test'))).toBe(false);
        expect(upath.toUnix(logs.at(-1))).toBe('crossbind: the page in store/microsoft-store went to the Microsoft Store as submission S2, PreProcessing. Certification takes up to three business days, and Partner Center mails as it goes.');
    });

    test('stops where an upload left a submission not submitted yet, naming the release, and deletes nothing', async () => {
        credentials();
        partnerCenter(appOf({ pendingApplicationSubmission: { id: 'S2' } }), ['PendingCommit']);
        writeUnder(project, 'store/microsoft-store/en-US/description.txt', 'The demo app.');
        await expect(run('send', apiOf({ isGuided: true, answers: ['y'] }).api)).rejects
            .toThrow("crossbind: Partner Center has submission S2 of Demo not submitted yet, as an upload leaves the build's packages, and takes one submission at a time: crossbind release microsoft-store sends the page with them, or deleting the submission in Partner Center lets the page go alone.");
        expect(made.filter((request) => /^(DELETE|POST|PUT) applications/.test(request))).toEqual([]);

        partnerCenter(appOf({ pendingApplicationSubmission: { id: 'S1' } }), ['Certification']);
        await expect(run('send', apiOf().api)).rejects.toThrow('crossbind: Partner Center has submission S1 of Demo in progress, and takes one at a time');
    });

    test('sends nothing of an app with no submission, naming the upload that makes its first, nor of one whose first waits in Partner Center', async () => {
        credentials();
        writeUnder(project, 'store/microsoft-store/en-US/description.txt', 'The demo app.');
        partnerCenter(appOf({ lastPublishedApplicationSubmission: null }));
        await expect(run('send', apiOf().api)).rejects.toThrow(NO_FIRST);
        partnerCenter(appOf({ lastPublishedApplicationSubmission: null, pendingApplicationSubmission: { id: 'S1' } }));
        await expect(run('send', apiOf().api)).rejects.toThrow(FIRST_WAITS);
        expect(made.filter((request) => /^(DELETE|POST|PUT) applications/.test(request))).toEqual([]);
    });

    test('tells the submissions Partner Center has, and how to see them without credentials', async () => {
        credentials();
        partnerCenter(appOf({ pendingApplicationSubmission: { id: 'S2' } }), ['Certification']);
        expect(await run('state', apiOf().api)).toEqual(['submission S2: in certification', 'submission 1: out']);
        partnerCenter(appOf({ lastPublishedApplicationSubmission: null, pendingApplicationSubmission: { id: 'S2' } }), ['CommitFailed']);
        expect(await run('state', apiOf().api)).toEqual(['submission S2: the first, to finish in Partner Center']);
    });
});
