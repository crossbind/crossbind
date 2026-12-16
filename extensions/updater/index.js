import legacy from './crossbind.extension.js';
import { appUpdater, checkProduct as checkUpdate, packageUpdate as makeUpdate, newUpdaterKey } from './src/update.js';

// The updater as an app's crossbind.config.js lists it, with where the app finds its updates and the key their signatures
// are checked with: extensions: [updater({ url, publicKey })]. Listed without them, its key command still makes the pair.
export default function updater(parameters) {
    const { app: { sources, licenses, ...native } } = legacy(parameters);
    const platforms = Object.fromEntries(Object.entries(native).map(([key, value]) => [
        key, { ...value, sources: [...sources, ...value.sources] },
    ]));
    return {
        gives: { 'app:part': {
            ...platforms, bundled: licenses, update: parameters,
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
