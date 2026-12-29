import { appUpdater, checkProduct as checkUpdate, packageUpdate as makeUpdate, newUpdaterKey } from './src/update.js';
import { buildPageUpdate } from './src/pageUpdate.js';
import { uploadPageUpdates } from './src/pageUpload.js';

const SHARED = ['native/version.cpp', 'native/signature.cpp', 'native/monocypher.cpp', 'native/monocypher-ed25519.cpp'];
// Each of the two has an entry of the extension's, so an app has the code of one: whole updates of a desktop app, or
// updates of an app's page.
const WHOLE = [...SHARED, 'native/updater.cpp'];
const WHOLE_PARTS = {
    macos: { sources: [...WHOLE, 'native/darwin.mm'], frameworks: ['Security'] },
    linux: { sources: [...WHOLE, 'native/linux.cpp'] },
    windows: { sources: [...WHOLE, 'native/windows.cpp'], libraries: ['winhttp', 'wintrust', 'crypt32'] },
};
const PAGE = [...SHARED, 'native/pages.cpp', 'native/page_list.cpp', 'native/page_keeper.cpp', 'native/page_rules.cpp'];
const PAGE_PARTS = {
    macos: { sources: [...PAGE, 'native/apple.mm'] },
    ios: { sources: [...PAGE, 'native/apple.mm'] },
    linux: { sources: PAGE },
    windows: { sources: PAGE },
    android: { sources: PAGE },
};
const BUNDLED = [{
    name: 'monocypher',
    version: '4.0.3',
    license: 'BSD-2-Clause OR CC0-1.0',
    file: 'native/monocypher/LICENCE.md',
    source: 'https://monocypher.org/download/monocypher-4.0.3.tar.gz',
    sha256: '8cc9bc341a66249016db9bd70e9142d8d0aef9945973744b1ac05dbc55d8ee66',
}];

const partOf = (platforms, update) => ({
    ...platforms,
    bundled: BUNDLED,
    options({ app, project }) {
        if (!update) throw new Error('crossbind: updater needs url and publicKey.');
        return { ...appUpdater({ project, product: { version: app.version, update } }), id: app.id };
    },
});

// The updater as an app's crossbind.config.js lists it, with where the app finds its updates and the key their signatures
// are checked with: extensions: [updater({ url, publicKey })]. pageUrl is where it finds those of its page, for an app
// from a store. Listed without them, its key command still makes the pair.
export default function updater(parameters) {
    const { url, pageUrl, ...others } = parameters ?? {};
    const isWhole = url !== undefined || pageUrl === undefined;
    return {
        gives: { 'app:part': {
            ...partOf({ ...(pageUrl !== undefined && PAGE_PARTS), ...(isWhole && WHOLE_PARTS) }, parameters),
            update: parameters,
            ...(pageUrl !== undefined && { inStore: partOf(PAGE_PARTS, { ...others, pageUrl }) }),
        } },
        commands: {
            build: {
                help: "makes an update of the app's page, for the apps the stores installed",
                platform: true,
                run: (context) => buildPageUpdate(context, parameters),
            },
            upload: {
                help: "uploads what updater build made to the Cloudflare R2 bucket behind pageUrl, for the installed apps to take",
                run: (context) => uploadPageUpdates(context, parameters),
            },
        },
        name: 'updater',
        contract: 14,
        root: import.meta.dirname,
        settings: {
            UPDATER_PRIVATE_KEY: { help: "the key that signs an app's updates", isSecret: true },
            UPDATER_ACCESS_KEY_ID: { help: "the ID of the access key to uploadTo's bucket" },
            UPDATER_SECRET_ACCESS_KEY: { help: "the secret of the access key to uploadTo's bucket", isSecret: true },
        },
        // An update is a file the app knows how to install: its own archive, or its setup program.
        ...(parameters && isWhole ? {
            packager: {
                from: { macos: 'app', linux: 'tar.gz', windows: 'nsis' },
                makes: 'update',
                needs: { id: { why: "an update's signature covers the app's id" } },
                check: checkUpdate,
                make: makeUpdate,
            },
        } : {}),
        keys: {
            updater: {
                help: "the key pair that signs an app's updates",
                settings: ['UPDATER_PRIVATE_KEY'],
                create() {
                    const { publicKey, privateKey } = newUpdaterKey();
                    return { settings: { UPDATER_PRIVATE_KEY: privateKey }, options: { publicKey } };
                },
            },
        },
    };
}
