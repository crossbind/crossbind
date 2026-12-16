import { appUpdater, checkProduct as checkUpdate, packageUpdate as makeUpdate, newUpdaterKey } from './src/update.js';

// The updater as an app's crossbind.config.js lists it, with where the app finds its updates and the key their signatures
// are checked with: extensions: [updater({ url, publicKey })]. Listed without them, its key command still makes the pair.
export default function updater(parameters) {
    const sources = ['native/updater.cpp', 'native/monocypher.cpp', 'native/monocypher-ed25519.cpp'];
    return {
        gives: { 'app:part': {
            update: parameters,
            macos: { sources: [...sources, 'native/darwin.mm'], frameworks: ['Security'] },
            linux: { sources: [...sources, 'native/linux.cpp'] },
            windows: { sources: [...sources, 'native/windows.cpp'], libraries: ['winhttp', 'wintrust', 'crypt32'] },
            bundled: [{
                name: 'monocypher',
                version: '4.0.3',
                license: 'BSD-2-Clause OR CC0-1.0',
                file: 'native/monocypher/LICENCE.md',
                source: 'https://monocypher.org/download/monocypher-4.0.3.tar.gz',
                sha256: '8cc9bc341a66249016db9bd70e9142d8d0aef9945973744b1ac05dbc55d8ee66',
            }],
            options({ app, project }) {
                if (!parameters) throw new Error('crossbind: updater needs url and publicKey.');
                return { ...appUpdater({ project, product: { version: app.version, update: parameters } }), id: app.id };
            },
        } },
        name: 'updater',
        contract: 13,
        root: import.meta.dirname,
        settings: { UPDATER_PRIVATE_KEY: { help: "the key that signs a desktop app's updates", isSecret: true } },
        // An update is a file the app knows how to install: its own archive, or its setup program.
        ...(parameters ? {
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
                help: "the key pair that signs a desktop app's updates",
                settings: ['UPDATER_PRIVATE_KEY'],
                create() {
                    const { publicKey, privateKey } = newUpdaterKey();
                    return { settings: { UPDATER_PRIVATE_KEY: privateKey }, options: { publicKey } };
                },
            },
        },
    };
}
