import androidKey from '@crossbind/extension-android-key';
import dmg from '@crossbind/extension-dmg';
import deb from '@crossbind/extension-deb';
import nsis from '@crossbind/extension-nsis';
import zip from '@crossbind/extension-zip';
import tarGz from '@crossbind/extension-tar-gz';
import host from './crossbind.extension.js';

// Where each fact a store asks for is set.
const SET_IN = {
    id: 'app({ id }) in crossbind.config.js, as com.example.myapp',
    team: "app({ team }) in crossbind.config.js, or this machine's XCODE_DEVELOPMENT_TEAM, to its id",
    icon: 'app({ icon }) in crossbind.config.js to a square PNG, at best 1024 × 1024',
    encryption: 'app({ encryption }) in crossbind.config.js',
    category: 'app({ category }) in crossbind.config.js',
    privacy: "app({ privacy }) in crossbind.config.js, as { fileTimestamp: ['C617.1'] }",
    isSigned: 'the key that signs it up with crossbind key create android, or CROSSBIND_ANDROID_KEYSTORE_PASSWORD where this machine has one without its password',
};


export default function app(options = {}) {
    const ask = Object.fromEntries(Object.keys(SET_IN).filter(key => key !== 'category').map(key => [
        key, async context => (await import('./src/product/asks.js'))[key](context, options),
    ]));
    return {
        ...host(options), contract: 13,
        extensions: [androidKey(), dmg(), deb(), nsis(), zip(), tarGz()],
        outputs: {
            app: {
                runsOn: ({ machine: { os, variant }, arch, forms = [] }) =>
                    (['macos', 'ios', 'android', 'windows'].includes(os) && !(forms.includes('xcarchive') && arch === 'simulator'))
                    || (os === 'linux' && variant === 'gnu'),
                forms: { macos: ['app', 'symbols'], ios: ['xcarchive', 'project'], android: ['aab', 'apk', 'symbols', 'project'], linux: ['app'], windows: ['app'] },
                product: {
                    setIn: SET_IN, ask,
                    facts: async context => (await import('./src/product/index.js')).facts(context, options),
                },
                assemble: async context => (await import('./src/product/index.js')).assemble(context, options),
            },
        },
    };
}
