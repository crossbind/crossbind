import { EXTENSIONS_URL } from '../../data.js';

const META = 'https://developers.meta.com/vr';
const RESOURCES = `${META}/resources`;

export default {
    slug: 'meta-horizon-store',
    title: 'Meta Horizon Store',
    description: "Release a Quest app in the Meta Horizon Store, from your organization's verification and a private testing channel to Meta's review.",
    lede: "`crossbind upload meta-horizon-store -p android` builds the app's APK and puts it on a private testing channel of the Meta Horizon Store. `crossbind release meta-horizon-store -p android` copies the tested build to the store's own channel, with no build. Meta reviews a new app before it goes out to everyone.",
    blocks: [
        { type: 'h2', id: 'needs', text: 'What it needs' },
        {
            type: 'ul',
            items: [
                "The store's extension: `crossbind add @crossbind/extension-meta-horizon-store` installs and lists it. An app in a window also takes [`quest()`](/guide/virtual-reality/#quest).",
                `An app in [Meta's dashboard](${META}/manage/). Its App ID is under **Development › API**.`,
                `[Meta's \`ovr-platform-util\`](${RESOURCES}/publish-reference-platform-command-line-utility/), the program that sends the build.`,
                `A [release key](/guide/google-play/#upload-key). Keep a copy of it and its password: Meta takes each update [signed with the key of the first build](${RESOURCES}/publish-mobile-app-signing/) alone.`,
            ],
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import app from '@crossbind/extension-app';
import metaHorizonStore from '@crossbind/extension-meta-horizon-store';
import quest from '@crossbind/extension-quest';

export default {
    output: 'app',
    platforms: ['android'],
    extensions: [
        app({ id: 'dev.example.app' }),
        quest(),
        metaHorizonStore({ appId: '1234567890123456', ageGroup: 'TEENS_AND_ADULTS' }),
    ],
};`,
        },
        {
            type: 'p',
            text: '`ageGroup` says who the app is for: `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`. Unless the program is on the `PATH`, say where it is:',
        },
        { type: 'code', file: 'shell', code: 'npx crossbind config set OVR_PLATFORM_UTIL ~/tools/ovr-platform-util' },
        {
            type: 'p',
            text: '`crossbind store meta-horizon-store` lists what is left to do at any time, with what each channel has now.',
        },

        { type: 'h2', id: 'organization', text: 'Verifying your organization' },
        {
            type: 'p',
            text: `Meta publishes no app of [an organization it has not verified](${RESOURCES}/publish-organization-verification/), so start with this. If you have no registered business, answer **No / I'm not sure** when the dashboard asks. [Admin verification](${RESOURCES}/publish-organization-verification-admin/) then checks your own photo ID:`,
        },
        {
            type: 'ul',
            items: [
                'The name and the date of birth of your Meta account have to match the ID. Correct them first: the date can change four times in all, a week apart.',
                'Have the ID itself at hand, a passport, a driver\'s license or an identity card, and a phone with a camera.',
            ],
        },

        { type: 'h2', id: 'token', text: 'The token' },
        {
            type: 'p',
            text: "Meta takes builds with your account's token. Make one in the dashboard under **Account › Account settings › Get Oculus platform utility token**. The first upload in a terminal asks for it, and the system keychain keeps it; `crossbind config delete META_HORIZON_STORE_TOKEN` removes it. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.",
        },

        { type: 'h2', id: 'testing', text: 'Testing on a headset' },
        { type: 'code', file: 'shell', code: 'npx crossbind upload meta-horizon-store -p android' },
        {
            type: 'entries',
            items: [
                { name: '`--channel`', text: 'The testing channel an upload puts the build on: `alpha`, `beta`, `rc` or one of your own.', default: '`alpha`' },
            ],
        },
        {
            type: 'p',
            text: 'The text of `store/meta-horizon-store/release_notes.txt` goes with the build as its release notes. Then:',
        },
        {
            type: 'ol',
            items: [
                'Under **Release Channels** in the dashboard, invite your testers by email. Invite your own account too, and accept the invitation: Meta lists a channel to its members alone, even where you own the app, and a release needs to see its builds.',
                "Wait until Meta has checked the build. Its results are on the build's page in the dashboard.",
                'Remove the app from the headset if `crossbind app open` put it there. That build has another key, so the one from the store does not install over it. Its data goes with it.',
                'Install the app from the store with the invited account, and try all of it, with the controllers and with your hands.',
            ],
        },

        { type: 'h2', id: 'page', text: "The app's page" },
        {
            type: 'p',
            text: `Meta takes the page in its dashboard alone, under the app's submission, so crossbind sends none of it. The name takes 40 characters, the short description 500 and the long one 1500. Prepare these pictures as PNG ([Meta's rules](${RESOURCES}/asset-guidelines/)):`,
        },
        {
            type: 'table',
            head: ['Store image', 'Pixels'],
            rows: [
                ['Hero cover', '3000 × 900'],
                ['Landscape cover', '2560 × 1440'],
                ['Square cover', '1440 × 1440'],
                ['Portrait cover', '1008 × 1440'],
                ['Icon', '512 × 512'],
                ['Logo, transparent', 'at most 9000 × 1440'],
                ['Five screenshots', '2560 × 1440'],
            ],
        },
        {
            type: 'p',
            text: "The covers carry the app's title, away from the edges. The screenshots show five different scenes of the app as it is, with no text or frame added. Two more parts of the submission:",
        },
        {
            type: 'ul',
            items: [
                `**Age rating**: An app that another store has rated can [use the same IARC certificate](${META}/policy/app-policies/), if its content and features are the same. Play Console shows its number under **App content › Content rating**. Without one, the dashboard opens IARC's questionnaire, which is free.`,
                `**Data use**: Only an app that takes user data through Meta's Platform SDK needs a [Data Use Checkup](${RESOURCES}/publish-data-use/).`,
            ],
        },

        { type: 'h2', id: 'review', text: "Meta's review" },
        {
            type: 'p',
            text: '**Submit for Review** stays off until the Production channel has a build. Copy the one your testers have there:',
        },
        { type: 'code', file: 'shell', code: 'npx crossbind release meta-horizon-store -p android' },
        {
            type: 'p',
            text: `For a new app, [nothing goes out yet](${RESOURCES}/publish-release-channels/). Fill in the rest of the submission first:`,
        },
        {
            type: 'ul',
            items: [
                'Why the app needs each permission the dashboard lists, such as the camera, the microphone or the location. Name the feature that uses it.',
                'Whether the app shows ads.',
                'For an app with a sign-in, a test account with something in it to look at. Make one for the review alone, as the reviewer may delete it.',
                "A contact address you read: Meta's questions go there.",
            ],
        },
        {
            type: 'p',
            text: `Then press **Submit for Review**, [at least two weeks](${RESOURCES}/publish-submit/) before the day the app is to be out. You set the release date once Meta has approved the app.`,
        },

        { type: 'h2', id: 'updates', text: 'Updates' },
        {
            type: 'p',
            text: `Once Meta has approved the app, \`crossbind release meta-horizon-store\` gives the newest tested build to everyone at once. To start with a share of the users, set up a [phased release](${RESOURCES}/publish-phased-releases/) in the dashboard: the command takes no \`--rollout\`.`,
        },

        { type: 'h2', id: 'ci', text: 'From CI' },
        {
            type: 'p',
            text: "CI asks nothing, so it takes the token from `CROSSBIND_META_HORIZON_STORE_TOKEN`, a secret. Meta's program has to be on the `PATH` there. The release key goes in as it does for [Google Play](/guide/google-play/#ci). Meta calls its Linux program experimental.",
        },
        {
            type: 'p',
            text: `The [meta-horizon-store](${EXTENSIONS_URL}meta-horizon-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).`,
        },
    ],
};
