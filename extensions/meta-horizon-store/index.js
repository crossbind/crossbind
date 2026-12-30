import fs from 'node:fs';
import path from 'node:path';
import { UTILITY_PAGE, platformUtil } from './src/platformUtil.js';

const DASHBOARD = 'https://developers.meta.com/vr/manage/';
const NOTES = path.join('store', 'meta-horizon-store', 'release_notes.txt');
const AGE_GROUPS = ['TEENS_AND_ADULTS', 'MIXED_AGES', 'CHILDREN'];
const TAKES = 'crossbind: metaHorizonStore() takes { appId, ageGroup }';
const NO_APP_ID = "crossbind: the Meta Horizon Store knows an app by its App ID: set appId in metaHorizonStore({ … }) to the one Meta's dashboard shows under Development › API.";
const NO_AGE_GROUP = `crossbind: Meta takes a build for the ages the app is for: set ageGroup in metaHorizonStore({ … }) to ${AGE_GROUPS.slice(0, -1).join(', ')} or ${AGE_GROUPS.at(-1)}.`;
const TOKEN_FROM = "Meta's dashboard, under Account › Account settings › Get Oculus platform utility token";
const NO_TOKEN = `crossbind: the Meta Horizon Store takes builds with your account's token. Make one in ${TOKEN_FROM}, then upload once on a terminal, which asks for it, or set CROSSBIND_META_HORIZON_STORE_TOKEN to it.`;
const INVITE = 'Meta lists a testing channel to its members alone: invite your own account to it in the dashboard, under Release Channels.';
// The channel everyone gets, which Meta's program takes as store and lists as live.
const isEveryones = (channel) => /^(store|live|production)\b/i.test(channel);
const titleOf = ({ name, version, code }) => `${name}: ${version} (versionCode ${code})`;
const highestOf = (builds) => builds.reduce((one, next) => (next.code > (one?.code ?? 0) ? next : one), null);

function checkedOptions(options) {
    if (options === null || typeof options !== 'object') throw new Error(`${TAKES}.`);
    const unknown = Object.keys(options).find((key) => !['appId', 'ageGroup'].includes(key));
    if (unknown) throw new Error(`${TAKES}; ${unknown} is none of them.`);
    const { appId, ageGroup } = options;
    if (appId !== undefined && !(typeof appId === 'string' && /^\d+$/.test(appId))) throw new Error('crossbind: metaHorizonStore({ appId }) takes the App ID as text, as \'1234567890123456\'.');
    if (ageGroup !== undefined && !AGE_GROUPS.includes(ageGroup)) throw new Error(NO_AGE_GROUP);
    return { appId, ageGroup };
}

async function askToken({ terminal, log }) {
    log(`crossbind: the Meta Horizon Store takes builds with your account's token. Make one in ${TOKEN_FROM}: ${DASHBOARD}`);
    return (await terminal.askHidden('Token: ')).trim();
}

// The Meta Horizon Store takes an Android app's APK, signed with the release key, to a testing channel; the newest build
// there goes to the store, out to everyone. Meta's own program does both.
export default function metaHorizonStore(options = {}) {
    const { appId, ageGroup } = checkedOptions(options);
    const unset = [...(appId ? [] : [NO_APP_ID]), ...(ageGroup ? [] : [NO_AGE_GROUP])];

    async function check(context) {
        const { command, options: { channel }, packageNumber, product, settings, terminal } = context;
        if (command === 'upload' && isEveryones(channel)) throw new Error(`crossbind: --channel ${channel} puts the build out to everyone, which crossbind release meta-horizon-store does once testers have had it: upload to alpha, beta, rc or a channel of your own.`);
        if (unset.length > 0) return { missing: unset };
        const util = platformUtil({ ...context, appId, ageGroup });
        util.assertRuns();
        if (!settings.META_HORIZON_STORE_TOKEN) {
            const token = terminal && await askToken(context);
            return token ? { settings: { META_HORIZON_STORE_TOKEN: token } } : { missing: [NO_TOKEN] };
        }
        const channels = util.channels();
        if (command !== 'upload') return { session: { util, channels } };
        const highest = highestOf(channels)?.code ?? 0;
        if (packageNumber !== undefined && packageNumber <= highest) throw new Error(`crossbind: the staged versionCode must be higher than ${highest}, which Meta has. Stage a new build.`);
        return { session: { util, channels }, number: Math.max(product.number ?? 1, highest + 1) };
    }

    return {
        name: 'meta-horizon-store',
        contract: 14,
        root: import.meta.dirname,
        options: {},
        settings: {
            META_HORIZON_STORE_TOKEN: { help: "your Meta account's token, which its dashboard makes and an upload on a terminal asks for", isSecret: true },
            OVR_PLATFORM_UTIL: { help: "Meta's ovr-platform-util program, by its path or its name on the PATH", default: 'ovr-platform-util' },
        },
        publisher: {
            store: 'Meta Horizon Store',
            takes: {
                android: {
                    form: 'apk',
                    arch: ['arm64'],
                    needs: {
                        id: { why: 'the Meta Horizon Store keeps the package name of the first build for good' },
                        isSigned: { is: true, why: 'the Meta Horizon Store takes APKs signed with a release key alone, and each update with the same one' },
                        targetSystem: { is: '34', isOptional: true, why: 'the Meta Horizon Store takes a VR app that targets Android SDK 34 at most' },
                    },
                },
            },
            options: { channel: { help: 'the testing channel the build goes on: alpha, beta, rc or one of your own', default: 'alpha' } },
            check,

            upload({ files: [{ file }], options: { channel }, product: { name, version }, project, session: { util, channels }, log }) {
                const notes = path.join(project.root, NOTES);
                if (!channels.some((one) => one.name.toLowerCase() === channel.toLowerCase())) log(`crossbind: your account sees no build on the ${channel} channel. ${INVITE} A release and the next versionCode need to see its builds.`);
                log(`crossbind: uploading ${path.basename(file)} to the Meta Horizon Store.`);
                util.upload({ apk: file, channel, notes: fs.existsSync(notes) ? fs.readFileSync(notes, 'utf8').trim() : '' });
                log(`crossbind: ${name} ${version} is on Meta's ${channel} channel. Its testers get it once Meta has checked it, and crossbind release meta-horizon-store puts it out to everyone.`);
            },

            release({ product: { name }, session: { util, channels }, log }) {
                const newest = highestOf(channels.filter((one) => !isEveryones(one.name)));
                const out = channels.find((one) => isEveryones(one.name));
                if (!newest) throw new Error(`crossbind: your account sees no build on a testing channel of the Meta Horizon Store: crossbind upload meta-horizon-store sends one. ${INVITE}`);
                if (out && out.code >= newest.code) {
                    log(`crossbind: the store has ${name} ${out.version} (versionCode ${out.code}) or a newer build already.`);
                    return;
                }
                util.copy({ from: newest.name, to: 'store' });
                log(`crossbind: ${name} ${newest.version} (versionCode ${newest.code}), from the ${newest.name} channel, is on the store's. An app Meta has approved goes out to everyone as an update. For a new one, press Submit for Review in the dashboard: ${DASHBOARD}`);
            },

            state: ({ session: { channels } }) => (channels.length > 0 ? channels.map(titleOf) : [`no build of ${appId} that your account sees. ${INVITE}`]),

            guide: ({ project }) => ({
                uploads: ['the APK, on a testing channel: alpha, or the one --channel names', ...(fs.existsSync(path.join(project.root, NOTES)) ? [`its release notes: ${NOTES}`] : [])],
                releases: ['the newest build the testing channels have, to everyone once Meta has approved the app'],
                problems: unset,
                where: "Meta's dashboard",
                steps: [
                    { text: 'Verify your organization: Meta publishes no app before that.', url: 'https://developers.meta.com/vr/resources/publish-organization-verification/' },
                    { text: 'Create the app, and copy its App ID, under Development › API, into metaHorizonStore({ appId }).', url: DASHBOARD },
                    { text: "Download Meta's ovr-platform-util, and name it with crossbind config set OVR_PLATFORM_UTIL <path>, unless it is on the PATH.", url: UTILITY_PAGE },
                    { text: 'Make a token under Account › Account settings › Get Oculus platform utility token, which the first upload on a terminal asks for.' },
                    { text: 'Invite your own account to the testing channel, under Release Channels, and accept it: Meta lists a channel to its members alone, and a release needs to see its builds.' },
                    { text: "Fill in the app's page, its pictures and its age rating, which Meta takes on this site alone. Only an app that takes user data through Meta's Platform SDK needs a Data Use Checkup." },
                    { text: 'After the first crossbind release meta-horizon-store, press Submit for Review: Meta asks for it two weeks before the day the app is to be out.' },
                    { text: 'Keep a copy of the release key: Meta takes each update signed with the key of the first build alone.' },
                ],
            }),
        },
    };
}
