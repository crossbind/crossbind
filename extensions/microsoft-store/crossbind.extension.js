import fs from 'node:fs';
import path from 'node:path';
import {
    SECRET, STORE_ENV, STORE_SETTINGS, deleteSubmission, partnerCenterCaller, releaseSubmission, storeApp, storeCredentials, submitPackages,
} from './src/partnerCenter.js';
import {
    STORE_LISTING, readStoreListing, readStoreSettings, storeListingProblems,
} from './src/msStoreListing.js';
import { firstSubmissionFinish, msStoreGuide } from './src/msStoreGuide.js';

const PARTNER_CENTER = 'https://partner.microsoft.com/dashboard/apps-and-games/overview';
const NO_IDENTITY = "crossbind: the Microsoft Store takes the package of the app Partner Center reserved, whose identity msix({ name, publisher, publisherDisplayName }) gives: copy them from the app's Product identity page in Partner Center into crossbind.config.js, listing msix as crossbind add @crossbind/extension-msix does.";
const NO_CREDENTIALS = `crossbind: Partner Center's submission API takes an Entra ID application its account has with the Manager role: set ${STORE_ENV.tenant}, ${STORE_ENV.client} and ${STORE_ENV.secret} to its tenant id, client id and key, or upload once on a terminal, which asks for them; app.md's Microsoft Store says how to make one.`;
const VERSION = /^\d+\.\d+\.\d+$/;
const firstWaits = (app, pending) => `crossbind: Partner Center has ${app.primaryName}'s first submission, ${pending.id}, in progress: one that waits for its age ratings is finished and submitted there, as crossbind app store microsoft-store lists, and later versions go with an upload and a release once it is out.`;
const noFirst = (app) => `crossbind: Partner Center has no submission of ${app.primaryName} yet: crossbind app upload microsoft-store makes its first, with the build's packages and the page.`;

// How Partner Center's statuses of a submission read, as crossbind app store says what the Microsoft Store has.
const STATUSES = {
    PendingCommit: 'not submitted yet',
    CommitStarted: 'being taken',
    CommitFailed: 'refused',
    PreProcessing: 'in pre-processing',
    Certification: 'in certification',
    CertificationFailed: 'failed certification',
    PendingPublication: 'certified, waiting for its publication',
    Release: 'being released',
    ReleaseFailed: 'failed its release',
    Publishing: 'being published',
    Published: 'out',
    Canceled: 'canceled',
};

const isIdentity = (identity) => Boolean(identity?.name && identity.publisher && identity.publisherDisplayName);
const lacks = (credentials) => Object.values(credentials).some((value) => !value);

// The application's credentials, asked for on a terminal where this machine lacks them: its tenant and client ids,
// which this machine's settings keep, and its key, which its keychain keeps.
async function askCredentials(api, credentials) {
    api.log("crossbind: Partner Center's submission API takes an Entra ID application its account has with the Manager role. In Partner Center, the account's owner associates the application's tenant under Account settings › Tenants; then Account settings › User management › Microsoft Entra applications adds the application, shows its tenant and client ids, and makes a key.");
    if (!await api.askYesNo('Enter its ids and key now? [Y/n] ')) return credentials;
    const tenant = credentials.tenant ?? (await api.ask('Tenant id: ')).trim();
    const client = credentials.client ?? (await api.ask('Client id: ')).trim();
    const secret = credentials.secret ?? (await api.askHidden('Key: ')).trim();
    api.settings.set({ [STORE_SETTINGS.tenant]: tenant, [STORE_SETTINGS.client]: client });
    if (!api.secrets.set(SECRET, secret)) api.warn('crossbind: this machine has no keychain to keep the key in, so the next upload asks for it again.');
    return { tenant, client, secret };
}

// The application's credentials, which a terminal asks for where this machine lacks them; null without them all.
async function credentialsOf(api) {
    const credentials = storeCredentials(process.env, api.settings, api.secrets);
    if (!lacks(credentials)) return credentials;
    const asked = api.isGuided ? await askCredentials(api, credentials) : credentials;
    return lacks(asked) ? null : asked;
}

// The app Partner Center reserved, once the user has done what only Partner Center does: reserving the app, which
// crossbind opens Partner Center for before it waits for Enter and looks again on a terminal.
async function reservedApp(api, call, identity) {
    for (;;) {
        const app = await storeApp(call, identity.name);
        if (app) return app;
        const missing = `crossbind: Partner Center has no app whose package identity is ${identity.name}, as msix() names it: reserve the app's name there as an MSIX or PWA app, and copy its Product identity into msix({ name, publisher, publisherDisplayName }).`;
        if (!api.isGuided) throw new Error(missing);
        api.log(missing);
        api.log(`crossbind: opening ${PARTNER_CENTER}.`);
        api.openUrl(PARTNER_CENTER);
        await api.ask('Press Enter once that is done to check again, or Ctrl-C to stop. ');
    }
}

// The page store/microsoft-store holds, whether it holds any, and what Partner Center would refuse of it.
function pageOf(root) {
    const listings = readStoreListing(root);
    const settings = readStoreSettings(root);
    const isPaged = listings.length > 0 || settings.category !== undefined || settings.notesForCertification !== undefined;
    return {
        listings, settings, isPaged, problems: storeListingProblems(root, listings),
    };
}

// The app Partner Center reserved and a caller of its API, once the identity and the credentials it takes are there,
// which a terminal asks for; else what is missing of them, after what Partner Center would refuse of the page.
async function accessOf(api, problems) {
    const missing = [...problems];
    const identity = api.parametersOf('msix');
    if (!isIdentity(identity)) missing.push(NO_IDENTITY);
    const credentials = await credentialsOf(api);
    if (!credentials) missing.push(NO_CREDENTIALS);
    if (missing.length > 0) return { missing };
    const call = partnerCenterCaller(credentials);
    return { call, identity, app: await reservedApp(api, call, identity) };
}

// Stops an upload, before its build, that Partner Center's API would take no submission of: one of another publisher's
// app, or of an app another submission is in progress of, which a terminal may delete unless it is the app's first.
async function assertSubmittable(api, call, app, identity) {
    if (app.publisherName && app.publisherName !== identity.publisher) {
        throw new Error(`crossbind: msix() names the publisher ${identity.publisher}, and Partner Center's app ${app.primaryName} has ${app.publisherName}: copy its Product identity into msix() again.`);
    }
    const pending = app.pendingApplicationSubmission;
    if (!pending) return;
    if (!app.lastPublishedApplicationSubmission) throw new Error(firstWaits(app, pending));
    const question = `Partner Center has submission ${pending.id} of ${app.primaryName} in progress, and takes one at a time. Delete it, for this upload to make its own? [y/N] `;
    if (api.isGuided && /^\s*y/i.test(await api.ask(question))) {
        await deleteSubmission(call, app.id, pending.id);
        return;
    }
    throw new Error(`crossbind: Partner Center has submission ${pending.id} of ${app.primaryName} in progress, and takes one at a time: submit or delete it there, then upload again.`);
}

// What an app's first submission lacks of its page, a language of which Partner Center makes no listing of without a
// description and desktop screenshots.
function firstPageLacks({ listings }) {
    if (listings.length === 0) return [`${STORE_LISTING} holds none, as en-US/description.txt and en-US/images/screenshots would`];
    return listings.flatMap(({ language, texts, images }) => {
        const lacks = [...(texts.description === undefined ? ['description.txt'] : []), ...(images.Screenshot === undefined ? ['images/screenshots'] : [])];
        return lacks.length > 0 ? [`${path.join(STORE_LISTING, language)} lacks ${lacks.join(' and ')}`] : [];
    });
}

// Stops a page sent alone where a submission not submitted yet holds an upload's packages, which the release sends the
// page with, rather than offering to delete it.
async function assertNoUploadLeft(call, app) {
    const pending = app.pendingApplicationSubmission;
    if (!pending || !app.lastPublishedApplicationSubmission) return;
    const { status } = await call('GET', `applications/${app.id}/submissions/${pending.id}/status`);
    if (status === 'PendingCommit') {
        throw new Error(`crossbind: Partner Center has submission ${pending.id} of ${app.primaryName} not submitted yet, as an upload leaves the build's packages, and takes one submission at a time: crossbind app release microsoft-store sends the page with them, or deleting the submission in Partner Center lets the page go alone.`);
    }
}

// The publisher of a Windows app's MSIX packages, x64 and arm64, to the Microsoft Store through Partner Center's
// submission API: an upload leaves them, with the app's page in store/microsoft-store, in a submission the release
// submits for certification, and the page also goes alone. The app's first submission goes up the same way, committed
// for Partner Center to take its files, and is finished in Partner Center, which alone takes its age ratings.
export default function microsoftStore() {
    return {
        name: 'microsoft-store',
        contract: 11,
        root: import.meta.dirname,
        publisher: {
            platform: 'windows',
            store: 'Microsoft Store',
            canStage: true,

            // The Store updates the apps it installs, and takes their MSIX packages alone.
            build: () => ({ without: ['updater'], app: { installers: ['msix'] } }),

            async check(api) {
                const page = pageOf(api.project.root);
                const missing = [...page.problems];
                const identity = api.parametersOf('msix');
                if (!isIdentity(identity)) missing.push(NO_IDENTITY);
                if (!VERSION.test(api.app.version)) {
                    missing.push(`crossbind: the Microsoft Store takes ${api.app.version} as no version of a package, which is three numbers, as 1.2.3, with no prerelease, which it cannot tell from its release.`);
                }
                const credentials = await credentialsOf(api);
                if (!credentials) missing.push(NO_CREDENTIALS);
                if (missing.length > 0) return { missing };
                const call = partnerCenterCaller(credentials);
                const app = await reservedApp(api, call, identity);
                await assertSubmittable(api, call, app, identity);
                const lacks = app.lastPublishedApplicationSubmission ? [] : firstPageLacks(page);
                if (lacks.length > 0) throw new Error(`crossbind: an app's first submission takes a page, of which Partner Center makes its listing: ${lacks.join('; ')}.`);
                api.log(`crossbind: publishing ${app.primaryName} ${api.app.version} to the Microsoft Store; building the app first.`);
                return { session: { call, app, page } };
            },

            async upload(api, { call, app, page }, { apps }) {
                const packages = apps.flatMap(({ installers }) => installers.filter(({ name }) => name === 'msix').flatMap(({ files }) => files));
                if (packages.length === 0) throw new Error('crossbind: the build made no MSIX package, so nothing went to the Microsoft Store.');
                fs.mkdirSync(api.workDir, { recursive: true });
                const isFirst = !app.lastPublishedApplicationSubmission;
                api.log(`crossbind: uploading ${packages.map((file) => path.basename(file)).join(' and ')}${page.isPaged ? `, with the page ${STORE_LISTING} holds,` : ''} to Partner Center.`);
                const { id, status } = await submitPackages(call, {
                    appId: app.id, packages, listings: page.listings, settings: page.settings, isDraft: !isFirst, isFirst, zip: path.join(api.workDir, 'submission.zip'),
                });
                const name = `${app.primaryName} ${api.app.version}`;
                if (!isFirst) {
                    api.log(`crossbind: Partner Center has ${name} as submission ${id}, not submitted yet: crossbind app release microsoft-store submits it for certification, with the page in ${STORE_LISTING}.`);
                } else if (status === 'CommitFailed') {
                    api.log(`crossbind: Partner Center took ${name}'s first submission, ${id}, with the build's packages and the page, and stopped it at its age ratings, which its API takes none of. In Partner Center, finish it and submit it:`);
                    firstSubmissionFinish(api, page.settings).forEach((step) => api.log(`crossbind: - ${step}`));
                } else {
                    api.log(`crossbind: Partner Center took ${name}'s first submission, ${id}, ${status}: once certified, it waits for Publish now in Partner Center.`);
                }
                return {
                    published: {
                        appId: app.id, version: api.app.version, submission: id, status,
                    },
                };
            },

            // Submits for certification the submission an upload left in Partner Center, with no build: the build's
            // packages, with the page store/microsoft-store holds and the share of users --rollout gives at first.
            async release(api) {
                const page = pageOf(api.project.root);
                const access = await accessOf(api, page.problems);
                if (access.missing) return access;
                const { call, app } = access;
                const pending = app.pendingApplicationSubmission;
                if (!app.lastPublishedApplicationSubmission) throw new Error(pending ? firstWaits(app, pending) : noFirst(app));
                if (!pending) {
                    throw new Error(`crossbind: Partner Center has no submission of ${app.primaryName} in progress to release: crossbind app upload microsoft-store leaves one, with the build's packages.`);
                }
                fs.mkdirSync(api.workDir, { recursive: true });
                const { rollout } = api.options;
                api.log(`crossbind: submitting ${app.primaryName}'s submission ${pending.id}${page.isPaged ? `, with the page ${STORE_LISTING} holds,` : ''} for certification.`);
                const status = await releaseSubmission(call, {
                    appId: app.id, submissionId: pending.id, listings: page.listings, settings: page.settings, rollout, zip: path.join(api.workDir, 'submission.zip'),
                });
                const share = rollout === null ? '' : `, to reach ${rollout}% of the app's users at first, which Partner Center raises`;
                api.log(`crossbind: ${app.primaryName}'s submission ${pending.id} went to the Microsoft Store, ${status}${share}. Certification takes up to three business days, and Partner Center mails as it goes.`);
                return {};
            },

            // Sends the page store/microsoft-store holds, with no build, in a submission of the packages Partner Center
            // has, committed for certification, after what Partner Center would refuse of it and what is missing.
            async send(api) {
                const page = pageOf(api.project.root);
                if (!page.isPaged) {
                    api.log(`crossbind: ${STORE_LISTING} holds no page of the app, so nothing went to the Microsoft Store.`);
                    return {};
                }
                const access = await accessOf(api, page.problems);
                if (access.missing) return access;
                const { call, app, identity } = access;
                if (!app.lastPublishedApplicationSubmission && !app.pendingApplicationSubmission) throw new Error(noFirst(app));
                await assertNoUploadLeft(call, app);
                await assertSubmittable(api, call, app, identity);
                fs.mkdirSync(api.workDir, { recursive: true });
                api.log(`crossbind: sending the page ${STORE_LISTING} holds of ${app.primaryName} to the Microsoft Store, with the packages Partner Center has.`);
                const { id, status } = await submitPackages(call, {
                    appId: app.id, listings: page.listings, settings: page.settings, zip: path.join(api.workDir, 'submission.zip'),
                });
                api.log(`crossbind: the page in ${STORE_LISTING} went to the Microsoft Store as submission ${id}, ${status}. Certification takes up to three business days, and Partner Center mails as it goes.`);
                return {};
            },

            // What Partner Center has of the app, asking for nothing: the submission in progress, as its status reads,
            // and the last one out.
            async state(api) {
                const identity = api.parametersOf('msix');
                if (!isIdentity(identity)) return ["Copy the app's Product identity into msix({ name, publisher, publisherDisplayName }), and the Microsoft Store tells what it has of the app."];
                const credentials = storeCredentials(process.env, api.settings, api.secrets);
                if (lacks(credentials)) return [`Set ${STORE_ENV.tenant}, ${STORE_ENV.client} and ${STORE_ENV.secret}, or upload once on a terminal, to see what the Microsoft Store has.`];
                const call = partnerCenterCaller(credentials);
                const app = await storeApp(call, identity.name);
                if (!app) return [`no app whose package identity is ${identity.name} yet`];
                const lines = [];
                const pending = app.pendingApplicationSubmission;
                if (pending) {
                    const { status } = await call('GET', `applications/${app.id}/submissions/${pending.id}/status`);
                    const isFirstLeft = !app.lastPublishedApplicationSubmission && status === 'CommitFailed';
                    lines.push(`submission ${pending.id}: ${isFirstLeft ? 'the first, to finish in Partner Center' : STATUSES[status] ?? status}`);
                }
                if (app.lastPublishedApplicationSubmission) lines.push(`submission ${app.lastPublishedApplicationSubmission.id}: out`);
                return lines.length > 0 ? lines : ['no submission yet'];
            },

            guide: (api) => msStoreGuide(api),
        },
    };
}
