import { during } from './src/utils/session.js';
import { checkedAppKeys } from './src/utils/appKeys.js';
import androidKey from '@crossbind/extension-android-key';
import dmg from '@crossbind/extension-dmg';
import deb from '@crossbind/extension-deb';
import nsis from '@crossbind/extension-nsis';
import zip from '@crossbind/extension-zip';
import tarGz from '@crossbind/extension-tar-gz';
import { builtins } from './src/product/builtins.js';
import { TV_OUTPUT, hasTvPart } from './src/utils/androidTv.js';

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
    if (options === null || typeof options !== 'object' || Array.isArray(options)) {
        throw new Error("crossbind: app() takes an object of the app's settings, as app({ id: 'com.example.demo' }) does.");
    }
    checkedAppKeys(options);
    const ask = Object.fromEntries(Object.keys(SET_IN).filter(key => key !== 'category').map(key => [
        key, async context => (await import('./src/product/asks.js'))[key](context, options),
    ]));
    const output = {
        compileFlags: ({ platform }) => ['-DCROSSBIND_APP', ...(platform === 'ios' ? ['-g'] : [])],
        page: { glue: 'js/page.js' },
        assemble: context => during(context, options, async () => (await import('./src/product/index.js')).assemble(context, options)),
    };
    const product = (name) => ({
        setIn: SET_IN, ask,
        facts: context => during(context, options, async () => (await import('./src/product/index.js')).facts(context, options, name)),
    });
    const androidForms = ['aab', 'apk', 'symbols', 'project'];
    return {
        name: 'app', contract: 15, root: import.meta.dirname, options,
        host: async () => (await import('./src/host.js')).default(options),
        doctor: context => during(context, options, async () => (await import('./src/actions/appDoctor.js')).default()),
        opens: ['app:part'],
        commands: {
            dev: {
                help: 'opens the app as you edit it, or its browser preview with --web',
                platform: true,
                options: {
                    web: { isFlag: true, help: 'run the local browser simulator instead of a native host' },
                    device: { help: 'the iPhone or iPad the app opens on, by its name, where several are connected' },
                    port: { help: "the port the page's server takes" },
                    host: { help: "the address the page's server takes, as a phone reaches it" },
                },
                run: async context => {
                    if (context.options.web) {
                        if (context.options.device) throw new Error('crossbind: --device opens a physical device. Leave it out with --web.');
                        return (await import('./src/actions/appPreview.js')).previewPage(context, options);
                    }
                    return during(context, options, async () => (await import('./src/product/dev.js')).default(context));
                },
            },
            open: {
                help: "opens the app the last build made in the iOS Simulator, on an iPhone or iPad or on an Android device, with its page's console",
                platform: true,
                options: {
                    device: { help: 'the iPhone or iPad the app opens on, by its name, where several are connected' },
                    file: { help: 'an app this command built before, opened again without a build' },
                    id: { help: 'the app id the app must have, or nothing is installed or removed' },
                    clean: { isFlag: true, help: 'removes the app with its data before it installs it' },
                    json: { help: 'the file the app id, the device and the app go to once the app is open' },
                },
                run: context => during(context, options, async () => (await import('./src/product/open.js')).default(context)),
            },
            preview: {
                help: 'previews the page on your devices or in a local browser',
                options: {
                    web: { isFlag: true, help: 'simulate platforms in a browser without signing in for local projects' },
                    snapshot: { help: 'with --web, open a trusted build by ID from crossbind cloud previews' },
                    link: { isFlag: true, help: 'with --web --snapshot, print a private browser link for project members' },
                    workspace: { help: 'the workspace ID for --snapshot (or CROSSBIND_WORKSPACE)' },
                    project: { help: 'the project ID for --snapshot (or CROSSBIND_PROJECT)' },
                    presentation: { help: 'override Lab display detection with window, vr or hybrid' },
                    host: { help: 'the address a device reaches this computer at' },
                    port: { help: 'the port the preview listens on' },
                    remove: { isFlag: true, help: 'remove the uploaded snapshot' },
                    cloud: { isFlag: true, help: 'uploads the page instead, for this computer to be off' },
                },
                run: async (context) => (await import('./src/actions/appPreview.js')).previewPage(context, options),
            },
        },
        extensions: [androidKey(), dmg(), deb(), nsis(), zip(), tarGz(), ...builtins()],
        outputs: {
            app: {
                ...output,
                // A phone runs 64-bit code alone.
                runsOn: ({ machine: { os, variant, cpu }, arch, forms = [] }) =>
                    (['macos', 'ios', 'android', 'windows'].includes(os) && cpu !== 'arm' && !(forms.includes('xcarchive') && arch === 'simulator'))
                    || (os === 'linux' && variant === 'gnu'),
                forms: { macos: ['app', 'symbols'], ios: ['xcarchive', 'project'], android: androidForms, linux: ['app'], windows: ['app'] },
                product: product('app'),
            },
            // The app as a TV's own package, where androidTV({ banner }) is listed: another bundle of the same app for the store,
            // for older Androids and for 32-bit code too, which Google Play asks of a TV app.
            [TV_OUTPUT]: {
                ...output,
                runsOn: ({ machine: { os }, given }) => os === 'android' && given['app:part'].some(hasTvPart),
                optIn: false,
                forms: { android: androidForms },
                product: product(TV_OUTPUT),
            },
        },
    };
}
