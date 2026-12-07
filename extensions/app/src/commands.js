import { assertAppProject, state } from './crossbind.js';
import appKeys from './actions/appKeys.js';
import appPreview from './actions/appPreview.js';
import { appTool, runTool } from './actions/appTool.js';
import addExtensionCommands from './actions/extensionCommands.js';
import { iosDeviceOption } from './actions/iosDevice.js';
import { publishHelp, publishersOf, uploadStores } from './actions/publish.js';
import release from './actions/release.js';
import storeGuide from './actions/storeGuide.js';
import {
    makeUploadKey, releaseSigningEnv, showUploadKeyPassword, useUploadKey,
} from './actions/uploadKey.js';

// An app's page is the build of the project's tool, which crossbind() in the tool's config makes into the app of the
// platform named; the tool's integration says how crossbind runs it (src/actions/appTool.js).
const APP_PLATFORMS = ['android', 'ios', 'linux', 'macos', 'windows'];

const assertAppCommand = () => assertAppProject(state.config, 'crossbind app builds an app');

// crossbind app's commands, which the host adds to crossbind's app command, and those of the app's extensions: crossbind
// app alone loads them, so that an extension's package that cannot be read stops no other command.
export default function addAppCommands(commandApp) {
    [
        ['dev', 'open the app on the dev server, and open it anew as its native code changes'],
        ['build', 'build the app with its page: for Android also its APK, and with an upload key its bundle'],
    ].forEach(([name, description]) => {
        const appCommand = commandApp.command(name).description(description)
            .addOption(commandApp.createOption('-p, --platform <platform>', "the app's platform (default: CROSSBIND_APP_PLATFORM, else this machine's)").choices(APP_PLATFORMS));
        if (name === 'dev') {
            appCommand.option('--device [name]', 'open an iOS app on a connected iPhone or iPad, the one named or else the only one, rather than in the Simulator');
        }
        appCommand
            // The tool's own options, as --port or --mode, go on to the tool.
            .allowUnknownOption()
            .allowExcessArguments()
            .action(async ({ platform, device }, command) => {
                assertAppCommand();
                // An Android build checks its upload key before the native build, not after it.
                const isAndroidBuild = name === 'build' && (platform ?? process.env.CROSSBIND_APP_PLATFORM) === 'android';
                const { env: signing } = isAndroidBuild ? await releaseSigningEnv() : { env: {} };
                const onDevice = device === undefined ? {} : { CROSSBIND_APP_DEVICE: iosDeviceOption(device, platform ?? process.env.CROSSBIND_APP_PLATFORM) };
                const env = { ...process.env, ...signing, CROSSBIND_APP_BUILD: '1', ...(platform ? { CROSSBIND_APP_PLATFORM: platform } : {}), ...onDevice };
                process.exit(await runTool(appTool(), name, command.args, env));
            });
    });

    // Hidden until the crossbind app that opens it is in the stores.
    commandApp.command('preview', { hidden: true })
        .description("serve the project's web build to the crossbind app on a device of this network, as the address and key it prints say")
        .option('--host <address>', "the address a device reaches this machine at (default: the default route's); 0.0.0.0 listens on every one")
        .option('--port <port>', 'the port the dev server holds (default: the first free one from 5173)')
        .option('--cloud', "upload the project's web build to crossbind cloud as a snapshot, which the crossbind app on your account's devices opens from anywhere, and end")
        .option('--remove', "with --cloud: remove the project's snapshot from crossbind cloud, which the crossbind app on your account's devices then lists no more")
        // The tool's own options, as --mode, go on to the tool.
        .allowUnknownOption()
        .allowExcessArguments()
        .action(async ({
            host, port, cloud, remove,
        }, command) => {
            assertAppCommand();
            const owner = appTool();
            if (!owner.integration.tool.previews) {
                throw new Error(`crossbind: crossbind app preview serves the page on the dev server of a tool whose integration takes a preview, and ${owner.name}'s does not.`);
            }
            process.exit(await appPreview({
                host, port, asSnapshot: Boolean(cloud), isRemoval: Boolean(remove), args: command.args, owner, runTool: (action, args, env, options) => runTool(owner, action, args, env, options),
            }));
        });

    const commandKey = commandApp.command('key')
        .argument('[key]', 'the key to make: upload, or one an extension adds, as updater')
        .description('say which keys sign the app and where each is kept, or make one: crossbind app key <key>')
        .action((name) => appKeys(name));

    commandKey.command('upload')
        .description("make this machine's upload key, which signs an Android app's bundle for Google Play")
        .option('--use <keystore>', 'make a key you have the upload key instead, once it opens with its password')
        .option('--alias <alias>', 'the alias of the key in the keystore --use names', 'upload')
        .option('--no-keychain', 'keep the password in no keychain, so builds ask for it')
        .option('--show-password', 'print the password the keychain keeps, for another machine or CI')
        .action(async ({ use, alias, keychain, showPassword }) => {
            if (showPassword) showUploadKeyPassword();
            else if (use) await useUploadKey(use, { alias, isKeychain: keychain });
            else await makeUploadKey({ isKeychain: keychain });
        });

    commandApp.command('upload')
        .usage('[store] [options]')
        .description("build the app and upload it to a store's testers, as its publisher does, one of crossbind's own or of an extension's; without a store, to each one app.stores names")
        .addOption(commandApp.createOption('-p, --platform <platform>', "the app's platform: without a store, the one that goes first for it (default: CROSSBIND_APP_PLATFORM, else for a store of desktop apps this machine's, else every one the store takes, as app-store's ios and macos)").choices(APP_PLATFORMS))
        .addHelpText('after', () => publishHelp(publishersOf(state.config?.extensions ?? [])))
        // The store's own options, and the tool's, as --mode, which go on to the tool.
        .allowUnknownOption()
        .allowExcessArguments()
        .action(async ({ platform }, command) => {
            assertAppCommand();
            const owner = appTool();
            await uploadStores(command.args, {
                platform,
                envPlatform: process.env.CROSSBIND_APP_PLATFORM,
                runBuild: (args, env) => runTool(owner, 'build', args, env),
                toolName: owner.name,
                toolOptions: owner.integration.tool.options,
            });
        });

    commandApp.command('release')
        .argument('[store]', 'the store, as google-play, app-store, microsoft-store or github (default: each one app.stores names, else the one -p goes first for)')
        .description("put out to everyone what a store's testers have, with no build: Google Play's production, App Review, the Microsoft Store's certification or the GitHub release")
        .addOption(commandApp.createOption('-p, --platform <platform>', "the app's platform, whose release alone goes out, as app-store's ios or macos (default: CROSSBIND_APP_PLATFORM, else for a store of desktop apps this machine's, else every one the store takes)").choices(APP_PLATFORMS))
        .option('--rollout <percent>', 'start with this percent of the users, as 10 or 10%, which Google Play and the Microsoft Store raise; App Store Connect releases in its own phases over 7 days, and a store that reaches every user at once, as github, takes none')
        .action(async (store, { platform, rollout }) => {
            assertAppCommand();
            await release(store === undefined ? [] : [store], { platform, envPlatform: process.env.CROSSBIND_APP_PLATFORM, rollout: rollout ?? null });
        });

    commandApp.command('store')
        .argument('[store]', 'the store, as google-play, app-store or microsoft-store (default: every one)')
        .description("say what each store takes of the app and what it has now: what crossbind app upload sends, what --send sends from store/, what the store would refuse of it, and the steps only the store's own site takes")
        .option('--send', "send the app's page in store/ to each store, with no build: its listing, screenshots and settings")
        .addOption(commandApp.createOption('-p, --platform <platform>', "the app's platform, whose page alone goes, as app-store's ios or macos (default: every one the store takes)").choices(APP_PLATFORMS))
        .action(async (store, { send, platform }) => {
            assertAppCommand();
            if (await storeGuide(store, { send, platform }) > 0) process.exitCode = 1;
        });

    addExtensionCommands(commandApp);
}
