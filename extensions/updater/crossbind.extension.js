import {
    UPDATER_KEY, appUpdater, checkUpdate, makeUpdate, newUpdaterKey,
} from './src/update.js';

const NO_PARAMETERS = "crossbind: updater() in crossbind.config.js names no url and publicKey, where a desktop app finds its updates and the key their signatures are checked with: list updater({ url, publicKey }), whose key pair crossbind app key updater makes.";

// The updater as an app's crossbind.config.js lists it, with where the app finds its updates and the key their signatures
// are checked with: extensions: [updater({ url, publicKey })]. Listed without them, its key command still makes the pair.
export default function updater(parameters) {
    return {
        name: 'updater',
        contract: 11,
        root: import.meta.dirname,
        ...(parameters === undefined ? {} : { parameters }),
        // A phone's store updates it. An update's signature covers the app's id and version.
        fromApp(api) {
            if (!['macos', 'linux', 'windows'].includes(api.platform)) return null;
            const found = appUpdater(api);
            if (!found) throw new Error(NO_PARAMETERS);
            return { ...found, id: api.app.id };
        },
        app: {
            sources: ['native/updater.cpp', 'native/monocypher.cpp', 'native/monocypher-ed25519.cpp'],
            macos: { sources: ['native/darwin.mm'], frameworks: ['Security'] },
            linux: { sources: ['native/linux.cpp'] },
            windows: { sources: ['native/windows.cpp'], libraries: ['winhttp', 'wintrust', 'crypt32'] },
            licenses: [{
                name: 'monocypher',
                version: '4.0.3',
                license: 'BSD-2-Clause OR CC0-1.0',
                file: 'native/monocypher/LICENCE.md',
                source: 'https://monocypher.org/download/monocypher-4.0.3.tar.gz',
                sha256: '8cc9bc341a66249016db9bd70e9142d8d0aef9945973744b1ac05dbc55d8ee66',
            }],
        },
        // An update is made last, of what the app's installers made.
        installer: {
            platform: 'desktop',
            isLast: true,
            check: checkUpdate,
            make: makeUpdate,
        },
        keys: {
            updater: {
                help: "make the key pair that signs a desktop app's updates",
                run(api) {
                    const { publicKey, privateKey } = newUpdaterKey();
                    api.log(`crossbind: updater's publicKey in crossbind.config.js: ${publicKey}`);
                    api.log(`crossbind: ${UPDATER_KEY}, kept secret where the app is built: ${privateKey}`);
                },
                // Where the pair is kept: the public key in crossbind.config.js, and the private one where the app is
                // built.
                state(api) {
                    if (!parameters?.publicKey) return ["none, as updater's publicKey is not set; crossbind app key updater makes the pair"];
                    const isHere = Boolean(process.env[UPDATER_KEY]);
                    return [`updater's publicKey in crossbind.config.js, and ${UPDATER_KEY} ${isHere ? 'set here' : 'not set here, as where the app is built it has to be'}`];
                },
            },
        },
    };
}
