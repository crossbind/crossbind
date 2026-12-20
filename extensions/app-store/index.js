import fs from 'node:fs';
import {
    APP_STORE_LISTING, appStoreApp, appStoreCaller, appStoreListingProblems, appStoreState, listingOf,
    readAppStoreListing, readAppStoreSettings, releaseVersion, sendListing, untilDone,
} from '@crossbind/core-store-kit';
import { APPLE_KEY } from '@crossbind/extension-macos/settings';
import { inside } from './src/inside.js';
import { appStoreGuide } from './src/appStoreGuide.js';
import { writeArchive } from './src/macArchive.js';

// Apple takes a version's numbers alone.
const appleVersion = ({ product }) => product.version.replace(/[-+].*$/, '');

// The platforms App Store Connect takes of crossbind's apps, as its API names them.
const PLATFORMS = {
    ios: { api: 'IOS', name: 'iOS' },
    macos: { api: 'MAC_OS', name: 'macOS' },
};
// The Mac App Store takes an Apple silicon app of macOS 13 or later.
const MINIMUM_MACOS = '13.0';

const NEEDS = {
    id: { why: 'App Store Connect knows an app by its bundle id, and keeps it for good' },
    team: { why: 'App Store Connect takes uploads from an Apple Developer Program team' },
    icon: { why: 'App Store Connect takes no app without an icon' },
    encryption: { isOptional: true, why: 'App Store Connect asks of every build whether it uses encryption before TestFlight hands it out, until the app answers it' },
};
// Where an App Store Connect API key comes from: this machine's ~/.crossbind/config.json, or the environment, as in CI.
const KEY_SETTINGS = 'crossbind config set APPLE_API_KEY <its .p8 file> and APPLE_API_ISSUER <its issuer ID>, or CROSSBIND_APPLE_API_KEY, CROSSBIND_APPLE_API_KEY_ID and CROSSBIND_APPLE_API_ISSUER, as in CI';
const NO_KEY = {
    release: `crossbind: crossbind release hands the version to App Review through App Store Connect's API, which takes an API key: set one with ${KEY_SETTINGS}.`,
    send: `crossbind: crossbind store --send sends the page through App Store Connect's API, which takes an API key: set one with ${KEY_SETTINGS}.`,
    state: `crossbind: App Store Connect tells what it has to an API key: set one with ${KEY_SETTINGS}.`,
};
const notOnMac = (id, then = 'upload again, or upload the iOS app alone with -p ios') => `crossbind: App Store Connect's app ${id} is not on macOS yet: add the platform there, with the + beside its platform in the sidebar, which makes it a universal purchase, then ${then}.`;
const SEND_AGAIN = "send again, or send the iOS app's page alone with -p ios";
const RELEASE_AGAIN = 'release again, or release the iOS app alone with -p ios';

// Whether the app's record is on macOS too: once its user adds the platform, App Store Connect prepares a macOS version.
async function isOnMac(call, appId) {
    const { data } = await call('GET', `/apps/${appId}/appStoreVersions?${new URLSearchParams({ 'filter[platform]': PLATFORMS.macos.api, limit: '1' })}`);
    return data.length > 0;
}

// Says what of the page changed on App Store Connect, as the project has it.
function saySent({ log }, platform, listings, { listed, settled }) {
    if (listings.length > 0) {
        log(listed.length > 0
            ? `crossbind: App Store Connect's ${platform.name} listing changed in ${listed.join(', ')}, as ${APP_STORE_LISTING} has it.`
            : `crossbind: App Store Connect's ${platform.name} listing is the one ${APP_STORE_LISTING} has already.`);
    }
    if (settled.length > 0) log(`crossbind: App Store Connect's ${settled.join(', ')} changed, as ${APP_STORE_LISTING} has them.`);
}

// Hands App Review the version of package.json's number on the platform, with the newest build of it App Store Connect
// has processed, which TestFlight's testers have, and the page store/app-store holds, with no build, to go out in phases
// over 7 days once approved where --rollout says so; says how it went.
async function release(context) {
    const { platform: { api, name }, call, appStoreId, listings, settings } = context.session;
    const { product: { id, encryption }, log } = context;
    const isPhased = context.rollout !== null;
    log(`crossbind: handing ${id} ${appleVersion(context)} for ${name} to App Review, with the newest build of it App Store Connect has processed.`);
    const { build, listed, settled } = await releaseVersion(call, { appId: appStoreId, versionString: appleVersion(context), listings, settings, isPhased, usesEncryption: encryption, platform: api, expectedBuild: context.expectedBuild });
    saySent(context, context.session.platform, listings, { listed, settled });
    const phases = isPhased ? ', to go out in phases over 7 days once approved' : '';
    log(`crossbind: ${id} ${appleVersion(context)} (build ${build}) for ${name} went to App Review${phases}; Apple mails as the review goes.`);
}

// An app extension's reasons are its target's, which its extension gives, so the upload names them and asks for none.
const unreasonedTargetError = ({ name, unreasoned }) => new Error(`crossbind: App Store Connect refuses an iOS app that calls required reason API without Apple's reasons for it (ITMS-91053), and the app's target ${name} calls ${unreasoned.map(({ category, symbols }) => `${category} (${symbols.join(', ')})`).join(' and ')} with no reason in its privacy manifest. Its extension gives the target Apple's reasons in its privacy, as { fileTimestamp: ['C617.1'] }. Nothing went to App Store Connect.`);
const UNREASONED = "App Store Connect refuses an iOS app that calls required reason API without Apple's reasons for it (ITMS-91053), and this app calls some";

// Uploads the archive of an iOS app, once it shows what required reason API the app calls.
async function uploadIos(context) {
    const { archivedBinary, archivedPrivacy, archivedTargets, assertArchiveIdentity } = await import('./src/archive.js');
    const { unreasonedApis } = await import('./src/kit.js');
    const { files: [{ file: archive }], work } = context;
    if (context.packageNumber) assertArchiveIdentity(archive, context.product.id, appleVersion(context), context.packageNumber);
    const target = archivedTargets(archive).map(({ name, binary, privacy }) => ({ name, unreasoned: unreasonedApis(binary, privacy) }))
        .find(({ unreasoned }) => unreasoned.length > 0);
    if (target) throw unreasonedTargetError(target);
    const found = unreasonedApis(archivedBinary(archive), archivedPrivacy(archive));
    if (found.length > 0) return { needs: { privacy: { why: `${UNREASONED}: ${found.map(({ category, symbols }) => `${category} (${symbols.join(', ')})`).join(' and ')}`, found } } };
    fs.mkdirSync(work, { recursive: true });
    return send(context, archive, 'iOS');
}

// Puts the macOS app in an archive, with its dSYM and its own debug symbols, which Xcode exports to App Store Connect.
async function uploadMac(context) {
    const { addDsyms } = await import('./src/archive.js');
    const { files, product, number, work } = context;
    const [{ file, arch }, ...others] = files.filter(({ form }) => form === 'app');
    if (others.length) throw new Error(`crossbind: App Store Connect takes one app for macOS, and this build made ${others.length + 1}, one for each kind of Mac: -a ${arch} sends one.`);
    const archive = writeArchive({ work, product, number }, { app: file, arch });
    addDsyms(archive, files.filter(({ form }) => form === 'symbols').map((one) => one.file));
    return send(context, archive, 'macOS');
}

// Xcode exports an archive to App Store Connect and signs it in the cloud.
async function send(context, archive, platform) {
    const { uploadArchive } = await import('./src/archive.js');
    const { product: { id, team }, number, session: { key }, log } = context;
    const isMac = platform === 'macOS';
    const facts = { id, team };
    log(`crossbind: uploading the app to App Store Connect for team ${team} with ${key ? `the API key ${key.keyId}` : "Xcode's account"}, which signs it${isMac ? ' and its installer package' : ''}.`);
    await untilDone(inside(context), () => uploadArchive(inside(context), archive, { team, key, isBuildManaged: number === null, facts, platform }));
    const app = `${id} ${appleVersion(context)}${number === null ? '' : ` (build ${number})`}${isMac ? ' for macOS' : ''}${number === null ? ', numbered by Xcode after the builds App Store Connect has of it,' : ''}`;
    log(`crossbind: ${app} is on App Store Connect. TestFlight hands it ${isMac ? 'to Mac testers' : 'out'} once Apple has processed it, usually within 5 to 30 minutes, and Apple mails when it has; crossbind release app-store then hands it to App Review.`);
    return { published: { appId: id, version: appleVersion(context), build: number } };
}

// Whether the project's settings give App Store Connect anything.
const hasSettings = ({
    copyright, categories, ageRating, review,
}) => copyright !== undefined || Object.keys(categories).length > 0 || Boolean(ageRating) || Object.keys(review).length > 0;
const hasPage = (listings, settings) => listings.length > 0 || hasSettings(settings);

// Sends the page store/app-store holds of the app on its platform, with no build: its listing, screenshots and settings,
// through App Store Connect's API, into the version of package.json's number, which shows them once out.
async function sendPage(context) {
    const { platform, call, appStoreId, listings, settings } = context.session;
    const { product: { id }, log } = context;
    if (!hasPage(listings, settings)) {
        log(`crossbind: ${APP_STORE_LISTING} holds no page of the app, so nothing went to App Store Connect for ${platform.name}.`);
        return;
    }
    log(`crossbind: sending the ${platform.name} page ${APP_STORE_LISTING} holds of ${id} ${appleVersion(context)} to App Store Connect.`);
    const sent = await sendListing(call, { appId: appStoreId, versionString: appleVersion(context), listings, settings, platform: platform.api });
    saySent(context, platform, listings, sent);
}

// What a command lacks before it starts: the key App Store Connect's API takes, where it takes one, the app's record on macOS,
// and what it would refuse of the page.
async function check(context) {
    const { command, product: { id }, project, settings: set } = context;
    const platform = PLATFORMS[context.platform];
    const key = (await import('./src/kit.js')).appStoreKey(set);
    if (command === 'upload') {
        if (process.platform !== 'darwin') throw new Error(`crossbind: ${platform.name} apps build and go to App Store Connect on macOS, with Xcode.`);
        if (key && context.platform === 'macos' && id) {
            const call = appStoreCaller(key);
            if (!await isOnMac(call, await appStoreApp(call, id))) return { missing: [notOnMac(id)] };
        }
        return { session: { key } };
    }
    const isPaged = command !== 'state';
    const listings = isPaged ? listingOf(readAppStoreListing(project.root), platform.api) : [];
    const settings = isPaged ? readAppStoreSettings(project.root, context.platform) : null;
    const session = { platform, listings, settings };
    if (command === 'send' && !hasPage(listings, settings)) return { session };
    const missing = [...appStoreListingProblems(project.root, listings), ...(key ? [] : [NO_KEY[command]])];
    if (missing.length > 0 || !id) return { missing };
    const call = appStoreCaller(key);
    const appStoreId = await appStoreApp(call, id);
    if (isPaged && context.platform === 'macos' && !await isOnMac(call, appStoreId)) return { missing: [notOnMac(id, command === 'release' ? RELEASE_AGAIN : SEND_AGAIN)] };
    return { session: { ...session, call, appStoreId } };
}

// What App Store Connect has of the app on the platform.
async function state(context) {
    const { statusBuild, session: { call, appStoreId, platform }, product: { id } } = context;
    if (statusBuild) return appStoreState(call, appStoreId, { version: appleVersion(context), number: statusBuild });
    const lines = (await appStoreState(call, appStoreId)).filter((line) => line.startsWith(platform.name));
    return lines.length > 0 ? lines : [`no version or build of ${id} for ${platform.name} yet`];
}

// The App Store takes an iOS app as the archive Xcode makes of it and a macOS one as the app itself, sandboxed, and Xcode exports
// either to App Store Connect, which signs it in the cloud, and whose TestFlight hands it out. The release hands the build
// TestFlight's testers have to App Review with the app's page in store/app-store, which also goes alone.
export default function appStore() {
    return {
        name: 'app-store',
        contract: 13,
        root: import.meta.dirname,
        options: {},
        settings: APPLE_KEY,
        publisher: {
            store: 'App Store Connect',
            takes: {
                ios: { form: 'xcarchive', numbered: { xcarchive: { name: 'app.xcarchive', directory: true } }, needs: NEEDS },
                macos: {
                    form: 'app',
                    beside: ['symbols'],
                    needs: {
                        ...NEEDS,
                        category: { why: 'the Mac App Store takes no app without its category' },
                        update: { is: false, why: 'the Mac App Store updates the apps it installs' },
                        isSandboxed: { is: true, why: 'the Mac App Store takes sandboxed apps alone' },
                        isSigned: { is: false, why: 'the upload signs the app for the store' },
                        minimumSystem: { atLeast: MINIMUM_MACOS, why: `App Store Connect takes a macOS app for Apple silicon alone from macOS ${MINIMUM_MACOS} on` },
                    },
                },
            },
            canStage: true,
            check,
            upload: (context) => (context.platform === 'macos' ? uploadMac(context) : uploadIos(context)),
            release,
            send: sendPage,
            state,
            guide: (api) => appStoreGuide({
                ...api, config: { app: api.product },
                app: { category: { macos: api.platform !== 'macos' || api.product.category }, encryption: api.product.encryption ?? null },
            }),
        },
    };
}
