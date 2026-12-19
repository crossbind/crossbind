import path from 'node:path';
import {
    STORE_ENV, deleteSubmission, partnerCenterCaller, releaseSubmission, storeApp, submitPackages,
} from './src/partnerCenter.js';
import {
    STORE_LISTING, readStoreListing, readStoreSettings, storeListingProblems,
} from './src/msStoreListing.js';
import { makePackage, storeIdentity } from '@crossbind/extension-msix/package';
import { firstSubmissionFinish, msStoreGuide } from './src/msStoreGuide.js';

const PARTNER_CENTER = 'https://partner.microsoft.com/dashboard/apps-and-games/overview';
const NO_IDENTITY = "crossbind: the Microsoft Store takes the package of the app Partner Center reserved, whose identity microsoftStore({ name, publisher, publisherDisplayName }) gives: copy them from the app's Product identity page in Partner Center into crossbind.config.js.";
const NO_CREDENTIALS = `crossbind: Partner Center's submission API takes an Entra ID application its account has with the Manager role: set ${STORE_ENV.tenant}, ${STORE_ENV.client} and ${STORE_ENV.secret} to its tenant id, client id and key, or upload once on a terminal, which asks for them.`;
const VERSION = /^\d+\.\d+\.\d+$/;
const firstWaits = (app, pending) => `crossbind: Partner Center has ${app.primaryName}'s first submission, ${pending.id}, in progress: one that waits for its age ratings is finished and submitted there, as crossbind store microsoft-store lists, and later versions go with an upload and a release once it is out.`;
const noFirst = (app) => `crossbind: Partner Center has no submission of ${app.primaryName} yet: crossbind upload microsoft-store makes its first, with the build's packages and the page.`;

// How Partner Center's statuses of a submission read, as crossbind store says what the Microsoft Store has.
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
const ID = 'MICROSOFT_STORE_';
const KEY = [`${ID}TENANT_ID`, `${ID}CLIENT_ID`, `${ID}CLIENT_SECRET`];

// The application's credentials, or null without them all.
function credentialsOf(settings) {
    const [tenant, client, secret] = KEY.map((name) => settings[name]);
    return tenant && client && secret ? { tenant, client, secret } : null;
}
// Asked for on a terminal where this machine lacks them.
async function askCredentials({ settings, terminal, log }) {
    log("crossbind: Partner Center's submission API takes an Entra ID application its account has with the Manager role. In Partner Center, the account's owner associates the application's tenant under Account settings › Tenants; then Account settings › User management › Microsoft Entra applications adds the application, shows its tenant and client ids, and makes a key.");
    if (!await terminal.askYesNo('Enter its ids and key now? [Y/n] ')) return null;
    const given = {};
    for (const [name, ask, question] of [[KEY[0], terminal.ask, 'Tenant id: '], [KEY[1], terminal.ask, 'Client id: '], [KEY[2], terminal.askHidden, 'Key: ']]) {
        if (!settings[name]) given[name] = (await ask(question)).trim();
    }
    return Object.values(given).every(Boolean) ? given : null;
}

// The app Partner Center reserved, once the user has done what only Partner Center does: reserving the app, which
// crossbind opens Partner Center for before it waits for Enter and looks again on a terminal.
async function reservedApp({ terminal, log }, call, identity) {
    for (;;) {
        const app = await storeApp(call, identity.name);
        if (app) return app;
        const missing = `crossbind: Partner Center has no app whose package identity is ${identity.name}, as microsoftStore() names it: reserve the app's name there as an MSIX or PWA app, and copy its Product identity into microsoftStore({ name, publisher, publisherDisplayName }).`;
        if (!terminal) throw new Error(missing);
        log(missing);
        log(`crossbind: opening ${PARTNER_CENTER}.`);
        terminal.open(PARTNER_CENTER);
        await terminal.ask('Press Enter once that is done to check again, or Ctrl-C to stop. ');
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

// Stops an upload, before its build, that Partner Center's API would take no submission of: one of another publisher's
// app, or of an app another submission is in progress of, which a terminal may delete unless it is the app's first.
async function assertSubmittable({ terminal }, call, app, identity) {
    if (app.publisherName && app.publisherName !== identity.publisher) {
        throw new Error(`crossbind: microsoftStore() names the publisher ${identity.publisher}, and Partner Center's app ${app.primaryName} has ${app.publisherName}: copy its Product identity into microsoftStore() again.`);
    }
    const pending = app.pendingApplicationSubmission;
    if (!pending) return;
    if (!app.lastPublishedApplicationSubmission) throw new Error(firstWaits(app, pending));
    const question = `Partner Center has submission ${pending.id} of ${app.primaryName} in progress, and takes one at a time. Delete it, for this upload to make its own? [y/N] `;
    if (terminal && /^\s*y/i.test(await terminal.ask(question))) {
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
        throw new Error(`crossbind: Partner Center has submission ${pending.id} of ${app.primaryName} not submitted yet, as an upload leaves the build's packages, and takes one submission at a time: crossbind release microsoft-store sends the page with them, or deleting the submission in Partner Center lets the page go alone.`);
    }
}

// What any command lacks before it starts: the app's identity, the credentials, which a terminal asks for, and what Partner Center
// would refuse of the page and of another submission.
async function checked(context, identity) {
    const { command, product, project, settings, terminal } = context;
    const page = command === 'state' ? null : pageOf(project.root);
    if (command === 'send' && !page.isPaged) return { session: { page } };
    const missing = [...page?.problems ?? [], ...(isIdentity(identity) ? [] : [NO_IDENTITY])];
    if (command === 'upload' && !VERSION.test(product.version)) {
        missing.push(`crossbind: the Microsoft Store takes ${product.version} as no version of a package, which is three numbers, as 1.2.3, with no prerelease, which it cannot tell from its release.`);
    }
    const credentials = credentialsOf(settings);
    const given = credentials || !terminal ? null : await askCredentials(context);
    if (given) return { settings: given };
    if (!credentials) missing.push(NO_CREDENTIALS);
    if (missing.length > 0) return { missing };
    const call = partnerCenterCaller(credentials);
    if (command === 'state') return { session: { call, page } };
    const app = await reservedApp(context, call, identity);
    const session = { call, app, page };
    if (command === 'release') return { session };
    if (command === 'send') {
        if (!app.lastPublishedApplicationSubmission && !app.pendingApplicationSubmission) throw new Error(noFirst(app));
        await assertNoUploadLeft(call, app);
    }
    await assertSubmittable(context, call, app, identity);
    if (command === 'send') return { session };
    const lacks = app.lastPublishedApplicationSubmission ? [] : firstPageLacks(page);
    if (lacks.length > 0) throw new Error(`crossbind: an app's first submission takes a page, of which Partner Center makes its listing: ${lacks.join('; ')}.`);
    return { session };
}

// The Microsoft Store takes a Windows app's MSIX packages, x64 and arm64, through Partner Center's submission API: an upload leaves
// them, with the app's page in store/microsoft-store, in a submission the release submits for certification, and the page also goes
// alone. The app's first submission goes up the same way, committed for Partner Center to take its files, and is finished in Partner
// Center, which alone takes its age ratings.
export default function microsoftStore(identity) {
    return {
        name: 'microsoft-store',
        contract: 13,
        root: import.meta.dirname,
        options: identity,
        settings: {
            [KEY[0]]: { help: 'the tenant of the Entra ID application Partner Center knows' },
            [KEY[1]]: { help: 'its client id' },
            [KEY[2]]: { help: 'its key', isSecret: true },
        },
        publisher: {
            store: 'Microsoft Store',
            // The Store takes MSIX packages alone, under the identity it gave the app, which this makes of the app itself.
            takes: {
                windows: {
                    form: 'app',
                    needs: {
                        update: { is: false, why: 'the Microsoft Store updates the apps it installs' },
                        icon: { why: 'the Microsoft Store shows the app by logos made from its icon' },
                    },
                },
            },
            canStage: true,
            check: (context) => checked(context, identity),

            async upload({ files, product, session: { call, app, page }, work, log }) {
                const packages = files.map(({ file, name, arch }) => makePackage({ file, arch, product }, `${work}/${name}.msix`, storeIdentity(identity)));
                const isFirst = !app.lastPublishedApplicationSubmission;
                log(`crossbind: uploading ${packages.map((file) => path.basename(file)).join(' and ')}${page.isPaged ? `, with the page ${STORE_LISTING} holds,` : ''} to Partner Center.`);
                const { id, status } = await submitPackages(call, {
                    appId: app.id, packages, listings: page.listings, settings: page.settings, isDraft: !isFirst, isFirst, zip: `${work}/submission.zip`,
                });
                const name = `${app.primaryName} ${product.version}`;
                if (!isFirst) {
                    log(`crossbind: Partner Center has ${name} as submission ${id}, not submitted yet: crossbind release microsoft-store submits it for certification, with the page in ${STORE_LISTING}.`);
                } else if (status === 'CommitFailed') {
                    log(`crossbind: Partner Center took ${name}'s first submission, ${id}, with the build's packages and the page, and stopped it at its age ratings, which its API takes none of. In Partner Center, finish it and submit it:`);
                    firstSubmissionFinish({ product }, page.settings).forEach((step) => log(`crossbind: - ${step}`));
                } else {
                    log(`crossbind: Partner Center took ${name}'s first submission, ${id}, ${status}: once certified, it waits for Publish now in Partner Center.`);
                }
            },

            // Submits for certification the submission an upload left in Partner Center, with no build: the build's
            // packages, with the page store/microsoft-store holds and the share of users --rollout gives at first.
            async release({ rollout, session: { call, app, page }, work, log }) {
                const pending = app.pendingApplicationSubmission;
                if (!app.lastPublishedApplicationSubmission) throw new Error(pending ? firstWaits(app, pending) : noFirst(app));
                if (!pending) {
                    throw new Error(`crossbind: Partner Center has no submission of ${app.primaryName} in progress to release: crossbind upload microsoft-store leaves one, with the build's packages.`);
                }
                log(`crossbind: submitting ${app.primaryName}'s submission ${pending.id}${page.isPaged ? `, with the page ${STORE_LISTING} holds,` : ''} for certification.`);
                const status = await releaseSubmission(call, {
                    appId: app.id, submissionId: pending.id, listings: page.listings, settings: page.settings, rollout, zip: `${work}/submission.zip`,
                });
                const share = rollout === null ? '' : `, to reach ${rollout}% of the app's users at first, which Partner Center raises`;
                log(`crossbind: ${app.primaryName}'s submission ${pending.id} went to the Microsoft Store, ${status}${share}. Certification takes up to three business days, and Partner Center mails as it goes.`);
            },

            // Sends the page store/microsoft-store holds, with no build, in a submission of the packages Partner Center
            // has, committed for certification.
            async send({ session: { call, app, page }, work, log }) {
                if (!page.isPaged) {
                    log(`crossbind: ${STORE_LISTING} holds no page of the app, so nothing went to the Microsoft Store.`);
                    return;
                }
                log(`crossbind: sending the page ${STORE_LISTING} holds of ${app.primaryName} to the Microsoft Store, with the packages Partner Center has.`);
                const { id, status } = await submitPackages(call, { appId: app.id, listings: page.listings, settings: page.settings, zip: `${work}/submission.zip` });
                log(`crossbind: the page in ${STORE_LISTING} went to the Microsoft Store as submission ${id}, ${status}. Certification takes up to three business days, and Partner Center mails as it goes.`);
            },

            // What Partner Center has of the app: the submission in progress, as its status reads, and the last one out.
            async state({ session: { call } }) {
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

            guide: (context) => msStoreGuide(context, identity),
        },
    };
}
