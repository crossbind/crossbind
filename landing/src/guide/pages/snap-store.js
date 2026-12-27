import { EXTENSIONS_URL } from '../../data.js';

const PAGE = `store/snap-store/
├── store.json         title (40 characters), summary (128), website, contact, categories
├── description.txt    at most 4096
├── icon.png           a square of 40 to 512 pixels, at most 256 KB
├── banner.png         3 times as wide as high, from 720 × 240, at most 2 MB
└── screenshots/       in the order of their names: 480 × 480 to 3840 × 2160, at most 2 MB each`;

export default {
    slug: 'snap-store',
    title: 'Snap Store',
    description: 'Release a Linux app in the Snap Store with one command, to its testers first and then to everyone, with its page kept in files.',
    lede: "`crossbind upload snap-store -p linux` builds the Linux app's snaps, x64 and arm64, and puts them out to the testers of a Snap Store channel, `edge` unless you name another; `crossbind release snap-store -p linux` then puts them out to everyone.",
    blocks: [
        { type: 'h2', id: 'needs', text: 'What it needs' },
        {
            type: 'ul',
            items: [
                'Both extensions: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` installs and lists them.',
                "The snap's name, registered to your account on [the Store's page](https://dashboard.snapcraft.io/register-snap/). It is the `name` in `crossbind.config.js`, in lower case with a hyphen for each underscore and dot.",
                'A [sign-in](#sign-in) to that account.',
            ],
        },
        {
            type: 'p',
            text: 'The upload checks all of it before the build, and `crossbind store snap-store` lists it at any time, with what each channel has now.',
        },

        { type: 'h2', id: 'sign-in', text: 'Signing in' },
        {
            type: 'p',
            text: "The Snap Store takes uploads from an Ubuntu One account. The first upload in a terminal signs you in to it in your browser, on Ubuntu One's own page, so crossbind never sees your password. The browser has to run on the same machine. The system keychain keeps the sign-in, which lasts a year; `crossbind config delete SNAP_STORE_CREDENTIALS` removes it.",
        },

        { type: 'h2', id: 'channels', text: 'Channels and rollouts' },
        {
            type: 'entries',
            items: [
                { name: '`--channel`', text: 'The testing channel an upload puts the snaps on: `edge`, `beta` or `candidate`. A prerelease version, such as `1.2.3-beta.1`, goes to `edge` and `beta` alone.', default: '`edge`' },
            ],
        },
        {
            type: 'p',
            text: 'Testers get the app with `sudo snap install <name> --edge`. The Store checks each snap, and a person may look at the first one and at one with a new permission: the upload says so, and the snap goes out to its channel once it is let through.',
        },
        {
            type: 'p',
            text: '`crossbind release snap-store` puts the newest snaps the testing channels have on `stable`, with no build, after the [page](#page). `--rollout 10` gives them to that percent of the devices first, and a release with a higher `--rollout`, or none, raises it.',
        },

        { type: 'h2', id: 'page', text: "The app's page" },
        {
            type: 'p',
            text: "The first snap brings its title, summary and description to the page. A release or `crossbind store snap-store --send` adds the app's icon where the page has none. `store/snap-store` holds the rest, in one language, as the Snap Store shows a page in one:",
        },
        { type: 'code', file: 'store/snap-store', code: PAGE },
        {
            type: 'p',
            text: '`crossbind store snap-store --send` sends what differs from the page the Store has, and a release sends it too. What the folder leaves out stays as the Store has it. Images are PNG or JPEG, and one the Store would refuse stops the command before anything goes.',
        },

        { type: 'h2', id: 'permissions', text: 'Permissions' },
        {
            type: 'p',
            text: "The user turns on the camera and the microphone of a snap, as [`snap()`](/extensions/snap/#permissions) says. The Store's reviewers can turn one on from the start for an app that needs it: ask in [the Store's forum](https://forum.snapcraft.io/c/store-requests/19).",
        },

        { type: 'h2', id: 'ci', text: 'From CI' },
        {
            type: 'p',
            text: "CI asks nothing, so it takes the sign-in from `CROSSBIND_SNAP_STORE_CREDENTIALS`, a secret that holds what this command of Canonical's snapcraft prints:",
        },
        {
            type: 'code',
            file: 'shell',
            code: 'snapcraft export-login --snaps my-app --acls package_access,package_push,package_release,package_update -',
        },
        {
            type: 'p',
            text: "The snaps build in crossbind's linux image, so any Linux runner with Docker uploads them. A release builds nothing and runs anywhere.",
        },
        {
            type: 'p',
            text: `The [snap-store](${EXTENSIONS_URL}snap-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).`,
        },
    ],
};
