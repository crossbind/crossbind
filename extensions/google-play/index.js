import {
    PLAY, highestVersionCode, keptSignIn as kept, playCredentials as credentialsOf, playTracks, promoteRelease, sendListing, uploadBundle,
} from './src/googlePlay.js';
import {
    PLAY_LISTING, isListed, playListingProblems, readPlayListing, readPlayNotes, readPlaySettings,
} from './src/playListing.js';
import { askForSignIn as signInToPlay } from './src/playSetup.js';
import { playGuide } from './src/playGuide.js';

const playCredentials = (settings) => credentialsOf({
    [PLAY.key]: settings.GOOGLE_PLAY_KEY, [PLAY.serviceAccount]: settings.GOOGLE_PLAY_SERVICE_ACCOUNT, [PLAY.token]: settings.GOOGLE_PLAY_TOKEN,
});
const keptSignIn = (settings) => kept({ get: () => settings.GOOGLE_PLAY_SIGN_IN });
const PLAY_CONSOLE = 'https://play.google.com/console';
const NO_CREDENTIALS = `crossbind: Google Play takes uploads from your Google account, which an upload on a terminal signs in to, or from a service account: set ${PLAY.serviceAccount} to its e-mail, with gcloud signed in, ${PLAY.key} to its JSON key, or ${PLAY.token} to an access token of it; app.md's Publishing says how to make one.`;
const SIGN_IN = 'Google Play takes uploads from your Google account once crossbind is signed in to it. Sign in now, in your browser? [Y/n] ';
const ANOTHER_ACCOUNT = 'Sign in with another Google account? [Y/n] ';
// A production track, as a form factor's is too, wear:production, which crossbind release alone puts out on.
const PRODUCTION = /(^|:)production$/;
// A release's status as crossbind store says Google Play has it.
const STATUSES = {
    draft: 'a draft', inProgress: 'rolling out', halted: 'halted', completed: 'out',
};

// What a call to Play gives, once its user has done what Play asks for, which only they can: in Play Console, which crossbind
// opens before it waits for Enter and calls again. An account without the rights is for whoever calls to change.
const isOtherAccounts = (error, credentials) => error.status === 403 && Boolean(credentials.refreshToken);
async function withPlayConsole({ terminal, log }, credentials, call) {
    for (;;) {
        try {
            return await call(credentials);
        } catch (error) {
            if (!terminal || isOtherAccounts(error, credentials)) throw error;
            log(error.message);
            if ([403, 404].includes(error.status)) {
                log(`crossbind: opening ${PLAY_CONSOLE}.`);
                terminal.open(PLAY_CONSOLE);
            }
            await terminal.ask('Press Enter once that is done to check again, or Ctrl-C to stop. ');
        }
    }
}

// The page store/google-play holds, with what Play would refuse of it; null without one.
function pageOf(root) {
    const listings = readPlayListing(root);
    const { details, dataSafety = null } = readPlaySettings(root);
    if (!listings.some(isListed) && Object.keys(details).length === 0 && dataSafety === null) return null;
    return {
        listings, details, dataSafety, problems: playListingProblems(root, listings),
    };
}

// Sends the page to Google Play and says what changed.
async function sendPage(context) {
    const { product: { id }, session: { credentials, page }, log } = context;
    if (!page) {
        log(`crossbind: ${PLAY_LISTING} holds no page of the app, so nothing went to Google Play.`);
        return;
    }
    const { listings, details, dataSafety } = page;
    log(`crossbind: sending the page ${PLAY_LISTING} holds of ${id} to Google Play.`);
    const sent = await withPlayConsole(context, credentials, (current) => sendListing(id, current, { listings, details, dataSafety }));
    if (sent.isDeclared) log(`crossbind: Google Play has the Data safety declaration ${PLAY_LISTING}/data_safety.csv holds.`);
    if (listings.some(isListed)) {
        log(sent.listed.length > 0
            ? `crossbind: Google Play's listing changed in ${sent.listed.join(', ')}, as ${PLAY_LISTING} has it.`
            : `crossbind: Google Play's listing is the one ${PLAY_LISTING} has already.`);
    }
    if (sent.isDetailed) log(`crossbind: Google Play's contact details changed, as ${PLAY_LISTING} has them.`);
}

// A release on a track, as crossbind store says Google Play has it.
function releaseLine(track, {
    versionCodes = [], name, status, userFraction,
}) {
    const share = status === 'inProgress' && userFraction ? ` to ${Number((userFraction * 100).toFixed(2))}% of its users` : '';
    return `${track}: versionCode ${versionCodes.join(', ')}${name ? ` (${name})` : ''}, ${STATUSES[status] ?? status}${share}`;
}

// Who signs in to Play here: the account the machine's settings name, else the Google account an upload on a terminal signed in with.
async function check(context) {
    const { command, options: { track }, product: { id, number }, project, settings, terminal, log } = context;
    const isUpload = command === 'upload';
    if (isUpload && PRODUCTION.test(track)) {
        throw new Error(`crossbind: --track ${track} puts the bundle out to everyone, which crossbind release does once testers have had it: upload to a testing track, internal, alpha, beta or one of your own.`);
    }
    const page = !context.expectedBuild && ['release', 'send'].includes(command) ? pageOf(project.root) : null;
    if (command === 'send' && !page) return { session: { page } };
    const missing = page?.problems ?? [];
    const credentials = playCredentials(settings) ?? await keptSignIn(settings);
    if (!credentials) {
        const signIn = terminal && await signInToPlay(terminal, SIGN_IN);
        return signIn ? { settings: { GOOGLE_PLAY_SIGN_IN: signIn } } : { missing: [...missing, NO_CREDENTIALS] };
    }
    if (missing.length || !id) return { missing };
    if (!isUpload) return { session: { credentials, page } };
    const notes = readPlayNotes(project.root);
    try {
        const highest = await withPlayConsole(context, credentials, (current) => highestVersionCode(id, current));
        if (context.packageNumber !== undefined && context.packageNumber <= highest) {
            throw new Error('crossbind: the staged versionCode must be higher than ' + highest + '. Stage a new build.');
        }
        return { session: { credentials, notes }, number: Math.max(number ?? 1, highest + 1) };
    } catch (error) {
        if (!terminal || !isOtherAccounts(error, credentials)) throw error;
        log(error.message);
        const signIn = await signInToPlay(terminal, ANOTHER_ACCOUNT);
        if (!signIn) throw error;
        return { settings: { GOOGLE_PLAY_SIGN_IN: signIn } };
    }
}

// Google Play takes an app's bundle, signed with the upload key, to a testing track, with the next versionCode it has; what the
// testing tracks have goes to production, out to everyone; and the app's page in store/google-play goes alone.
export default function googlePlay() {
    return {
        name: 'google-play',
        contract: 13,
        root: import.meta.dirname,
        options: {},
        settings: {
            GOOGLE_PLAY_SERVICE_ACCOUNT: { help: 'the service account that uploads, by its e-mail, whose token your own gcloud sign-in gets' },
            GOOGLE_PLAY_KEY: { help: 'its JSON key, where no gcloud is signed in', isFile: true },
            GOOGLE_PLAY_TOKEN: { help: 'an access token of it, as a CI makes one', isSecret: true },
            GOOGLE_PLAY_SIGN_IN: { help: "your Google account's sign-in, which an upload on a terminal makes", isSecret: true },
        },
        publisher: {
            store: 'Google Play',
            takes: {
                android: {
                    form: 'aab',
                    numbered: { aab: { name: 'app.aab' }, symbols: { name: 'symbols.zip' } },
                    beside: ['symbols'],
                    needs: {
                        id: { why: 'Google Play knows an app by its package name, and keeps it for good' },
                        isSigned: { is: true, why: 'Google Play takes bundles signed with an upload key alone' },
                    },
                },
            },
            canStage: true,
            options: { track: { help: 'the testing track the bundle goes on: internal, alpha, beta or one of your own', default: 'internal' } },
            check,

            async upload({ packageNumber, options: { track }, product: { id, version }, session: { credentials, notes }, files, log }) {
                const { aab, symbols } = Object.fromEntries(files.map(({ form, file }) => [form, file]));
                log(`crossbind: uploading the bundle${symbols ? ' and its native debug symbols' : ''} to Google Play.`);
                const released = await uploadBundle(id, credentials, { aab, symbols, track, status: 'completed', notes, expectedBuild: packageNumber });
                const app = `${id} ${version} (versionCode ${released.versionCode})`;
                const result = { published: { appId: id, track, versionCode: released.versionCode, status: released.status } };
                if (released.status !== 'draft') {
                    log(`crossbind: ${app} is out to the testers of Google Play's ${track} track; crossbind release google-play puts it out to everyone.`);
                    return result;
                }
                log(`crossbind: ${app} is a draft on Google Play's ${track} track.`);
                log("crossbind: Play takes drafts alone until an app's first release is out: roll it out once in Play Console, under Test and release, and later uploads go out to testers by themselves.");
                return result;
            },

            // Puts out on production the newest release the testing tracks have out to testers, with no build, after
            // the page store/google-play holds, to the share of users --rollout gives at first.
            async release(context) {
                const { rollout: share, product: { id }, session: { credentials, page }, log } = context;
                if (context.expectedBuild) log('crossbind: releasing only the approved build. Use crossbind store google-play --send separately for listing changes.');
                else if (page) await sendPage(context);
                const status = share === null ? 'completed' : 'inProgress';
                const userFraction = share === null ? null : Number((share / 100).toFixed(4));
                const promoted = await withPlayConsole(context, credentials, (current) => promoteRelease(id, current, { status, userFraction, expectedBuild: context.expectedBuild }));
                const app = `${id} versionCode ${promoted.versionCode}${promoted.name ? ` (${promoted.name})` : ''}, from the ${promoted.from} track,`;
                if (promoted.status === 'inProgress') {
                    log(`crossbind: ${app} is out to ${share}% of the users of Google Play's ${promoted.to} track: Play Console raises the share, under Test and release.`);
                } else if (promoted.status === 'draft') {
                    log(`crossbind: ${app} is a draft on Google Play's ${promoted.to} track: Play takes drafts alone until an app's first release is out, so roll it out once in Play Console, under Test and release.`);
                } else {
                    log(`crossbind: ${app} is out on Google Play's ${promoted.to} track.`);
                }
            },

            send: sendPage,

            // What each track of Google Play has of the app.
            async state({ statusBuild, product: { id }, session: { credentials } }) {
                const released = (await playTracks(id, credentials)).filter(({ releases = [] }) => releases.length > 0);
                if (statusBuild) {
                    return released.filter(({ track }) => PRODUCTION.test(track))
                        .flatMap(({ releases }) => releases.filter(one => one.versionCodes?.some(code => String(code) === String(statusBuild)))
                            .map(one => one.status));
                }
                if (released.length === 0) return [`no release of ${id} yet`];
                return released.flatMap(({ track, releases }) => releases.map((one) => releaseLine(track, one)));
            },

            guide: (api) => playGuide({ ...api, config: { app: api.product } }),
        },
    };
}
