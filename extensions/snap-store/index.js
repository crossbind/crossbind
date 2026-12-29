import path from 'node:path';
import { snapName } from '@crossbind/extension-snap';
import { CREDENTIALS, CREDENTIALS_VARIABLE, credentialsOf, signIn } from './src/signIn.js';
import {
    digestOf, releaseRevision, sendPage, snapOf, storeCaller, uploadSnap,
} from './src/snapStoreApi.js';
import { SNAP_PAGE, ownIcon, readSnapPage } from './src/snapStorePage.js';
import { REGISTER, snapStoreGuide } from './src/snapStoreGuide.js';

const NO_CREDENTIALS = `crossbind: the Snap Store takes uploads from the Ubuntu One account the snap's name is registered with: upload once on a terminal, which signs in to it, or set ${CREDENTIALS_VARIABLE} to what snapcraft export-login gives.`;
const STABLE = 'stable';
// The channels testers follow, and those of them that take a prerelease version.
const TESTING = ['candidate', 'beta', 'edge'];
const PRERELEASE = ['beta', 'edge'];
const isPrerelease = (version) => version.split('+')[0].includes('-');
const archOf = (architecture) => (architecture === 'amd64' ? 'x64' : architecture);
const inWords = (all, word = 'and') => (all.length > 1 ? `${all.slice(0, -1).join(', ')} ${word} ${all.at(-1)}` : all[0]);

function assertChannel(channel, version) {
    if (channel === STABLE) throw new Error('crossbind: --channel stable puts the snap out to everyone, which crossbind release snap-store does once testers have had it: upload to edge, beta or candidate.');
    if (!TESTING.includes(channel)) throw new Error(`crossbind: --channel takes edge, beta or candidate, and ${channel} is none of them.`);
    if (isPrerelease(version) && !PRERELEASE.includes(channel)) throw new Error(`crossbind: the Snap Store keeps a prerelease version, as ${version}, to edge and beta: upload it there.`);
}

// The snap under its registered name, which only its user registers: a terminal opens the page and looks again.
async function registered({ terminal, log }, call, name) {
    for (;;) {
        const snap = await snapOf(call, name);
        if (snap) return snap;
        const missing = `crossbind: the Snap Store has no snap named ${name} of this account: register the name at ${REGISTER}, or change name in crossbind.config.js.`;
        if (!terminal) throw new Error(missing);
        log(missing);
        terminal.open(REGISTER);
        await terminal.ask('Press Enter once that is done to check again, or Ctrl-C to stop. ');
    }
}

// The page the project's files hold; one of the app's icon alone without them.
const pageOf = ({ project, product }) => readSnapPage(project.root) ?? (product.icon ? { texts: {}, images: {}, problems: [] } : null);

async function check(context) {
    const { command, options, product, project, settings, terminal, log } = context;
    if (command === 'upload') assertChannel(options.channel, product.version);
    const name = snapName(project.name);
    const page = ['release', 'send'].includes(command) ? pageOf(context) : null;
    if (command === 'send' && !page) return { session: { page } };
    const missing = page?.problems ?? [];
    const credentials = credentialsOf(settings[CREDENTIALS]);
    if (!credentials) {
        const given = terminal && missing.length === 0 ? await signIn(terminal, log) : null;
        return given ? { settings: { [CREDENTIALS]: given } } : { missing: [...missing, NO_CREDENTIALS] };
    }
    if (missing.length > 0) return { missing };
    const call = storeCaller(credentials);
    return { session: { call, page, snap: await registered(context, call, name) } };
}

async function upload({ files, options: { channel }, product: { version }, session: { call, snap }, log }) {
    const { name } = snap;
    log(`crossbind: uploading ${inWords(files.map(({ file }) => path.basename(file)))} to the Snap Store.`);
    let isOut = false;
    for (const { file, arch } of files) {
        const what = `${name} ${version} for ${arch}`;
        const had = snap.revisions.find((one) => one['sha3-384'] === digestOf(file));
        if (had) {
            const isThere = snap.out.some((one) => one.channel === channel && one.revision === had.revision);
            if (!isThere) await releaseRevision(call, { name, revision: had.revision, channel });
            log(`crossbind: the Snap Store has this very snap of ${what} already, as revision ${had.revision}, ${isThere ? 'out' : 'now out'} to its ${channel} channel.`);
            isOut = true;
            continue;
        }
        const { revision, code } = await uploadSnap(call, { name, file, channel });
        const as = revision ? `, revision ${revision},` : '';
        if (code === 'ready_to_release') {
            log(`crossbind: ${what}${as} is out to the Snap Store's ${channel} channel.`);
            isOut = true;
        } else if (code === 'need_manual_review') {
            log(`crossbind: ${what}${as} waits for the Snap Store's reviewers, and goes out to its ${channel} channel once they let it through.`);
        } else {
            log(`crossbind: the Snap Store still checks ${what}${as} and puts it out to its ${channel} channel after that; crossbind store snap-store tells.`);
        }
    }
    if (isOut) log(`crossbind: testers get it with sudo snap install ${name} --${channel}; crossbind release snap-store puts it out to everyone.`);
}

async function send({ session: { call, page, snap }, product, work, log }) {
    if (!page) {
        log(`crossbind: ${SNAP_PAGE} holds no page of the app, so nothing went to the Snap Store.`);
        return;
    }
    const changed = await sendPage(call, snap.id, page, product.icon && (() => ownIcon(product.icon, work)));
    log(changed.length > 0
        ? `crossbind: ${snap.name}'s page in the Snap Store changed its ${inWords(changed)}, as the project has ${changed.length > 1 ? 'them' : 'it'}.`
        : `crossbind: ${snap.name}'s page in the Snap Store is the one the project has already.`);
}

// The newest revision the testing channels have for each architecture.
const newestTested = ({ out }) => Object.values(Object.groupBy(out.filter(({ channel }) => TESTING.includes(channel)), ({ architecture }) => architecture))
    .map((all) => all.reduce((one, next) => (next.revision > one.revision ? next : one)));

// Puts out on stable what the testing channels have, with no build, after the page.
async function release(context) {
    const { rollout, session: { call, page, snap }, log, warn } = context;
    const { name, out } = snap;
    const tested = newestTested(snap);
    if (tested.length === 0) throw new Error(`crossbind: the Snap Store has no snap of ${name} on ${inWords(TESTING, 'or')}: crossbind upload snap-store sends one, which its reviewers may still hold.`);
    const early = tested.find((one) => one.isPrerelease);
    if (early) throw new Error(`crossbind: the Snap Store keeps a prerelease version, as ${name} ${early.version}, to edge and beta: upload the version to release first.`);
    if (new Set(tested.map(({ version }) => version)).size > 1) {
        warn(`crossbind: testers have ${inWords(tested.map(({ version, architecture }) => `${name} ${version} for ${archOf(architecture)}`))}, and each goes out as it is.`);
    }
    if (page) await send(context);
    for (const { architecture, revision, version } of tested) {
        const stable = out.filter((one) => one.channel === STABLE && one.architecture === architecture);
        const what = `${name} ${version} for ${archOf(architecture)}, revision ${revision},`;
        if (stable.some((one) => one.revision > revision || (one.revision === revision && one.percentage === rollout))) {
            log(`crossbind: stable has ${what} or a newer one already.`);
            continue;
        }
        await releaseRevision(call, { name, revision, channel: STABLE, percentage: rollout });
        log(rollout === null
            ? `crossbind: ${what} is out on the Snap Store's stable channel.`
            : `crossbind: ${what} is out to ${rollout}% of the devices on the Snap Store's stable channel: crossbind release snap-store raises the share, with a higher --rollout or none.`);
    }
}

function state({ session: { snap: { name, out } } }) {
    const channels = [STABLE, ...TESTING].filter((channel) => out.some((one) => one.channel === channel));
    if (channels.length === 0) return [`no snap of ${name} out yet`];
    return channels.map((channel) => `${channel}: ${inWords(out.filter((one) => one.channel === channel)
        .map(({ version, architecture, revision, percentage }) => `${version} for ${archOf(architecture)} (revision ${revision}${percentage === null ? '' : `, to ${percentage}% of its devices`})`))}`);
}

// The Snap Store takes a Linux app's snaps, x64 and arm64, to a testing channel; what testers have goes to stable, out to
// everyone; and the page in store/snap-store goes with it, or alone.
export default function snapStore() {
    return {
        name: 'snap-store',
        contract: 13,
        root: import.meta.dirname,
        options: {},
        settings: {
            [CREDENTIALS]: { help: 'the sign-in to the Ubuntu One account the snap is registered with, which an upload on a terminal makes, or snapcraft export-login', isSecret: true, env: ['SNAPCRAFT_STORE_CREDENTIALS'] },
        },
        publisher: {
            store: 'Snap Store',
            takes: { linux: { form: 'snap', needs: { update: { is: false, why: 'the Snap Store updates the apps it installs' } } } },
            canStage: true,
            options: { channel: { help: 'the testing channel the snap goes on: edge, beta or candidate', default: 'edge' } },
            check,
            upload,
            release,
            send,
            state,
            guide: snapStoreGuide,
        },
    };
}
