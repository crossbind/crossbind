export default {
    slug: 'extension-api/publishers',
    title: 'Publishers, installers, commands and keys',
    description: 'How an extension adds a store, an installer, commands of crossbind app and keys.',
    lede: 'What an extension adds to shipping an app: a store it publishes to, an installer, commands of `crossbind app` and the keys they use.',
    blocks: [
        { type: 'h2', id: 'publishers', text: 'Publishers' },
        {
            type: 'p',
            text: 'An extension\'s `publisher` sends the app to a store: `crossbind app upload <name>` runs it, with the extension\'s name, to the store\'s testers, and `crossbind app release <name>` puts out to everyone what they have. crossbind\'s own `google-play`, `app-store`, `microsoft-store` and `github` are publishers of this kind, which use the same [`api`](/reference/extension-api/api/#the-api) alone, and an extension `extensions` lists under one of their names, with a publisher, replaces it; one with an `app` alone leaves it as it is.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `// crossbind.extension.js
export default function demoStore() {
    return {
        name: 'demo-store',
        contract: 11,
        root: import.meta.dirname,
        publisher: {
            platform: 'android',
            store: 'Demo Store',
            canStage: true,
            options: {
                channel: { help: 'the testing channel the build goes to', value: '<channel>', default: 'beta' },
            },
            async check(api) {
                const token = process.env.DEMO_STORE_TOKEN ?? api.secrets.get('token');
                if (!token) return { missing: ['Demo Store takes uploads with a token: set DEMO_STORE_TOKEN.'] };
                return { session: { token } };
            },
            async upload(api, { token }, { bundle }) {
                api.log(\`uploading \${bundle} to Demo Store's \${api.options.channel} channel.\`);
                // The store's own API takes it here.
                return { published: { url: 'https://store.example/apps/demo' } };
            },
            async release(api) {
                const token = process.env.DEMO_STORE_TOKEN ?? api.secrets.get('token');
                if (!token) return { missing: ['Demo Store takes releases with a token: set DEMO_STORE_TOKEN.'] };
                const share = api.options.rollout ?? 100;
                api.log(\`putting the testers' build out to \${share}% of Demo Store's users.\`);
                // The store's own API takes it here.
                return {};
            },
        },
    };
}`,
        },
        {
            type: 'entries',
            items: [
                {
                    name: '`platform`',
                    text: 'The platform of the apps it takes: `android`, `ios`, `macos`, `linux`, `windows`, or `desktop` for the last three; or a list of them.',
                },
                {
                    name: '`isDefault`',
                    text: 'True for the store an upload of its platforms goes to where it names none, or the list of those of them it does: the last that says so, an app\'s after crossbind\'s, whose `google-play` does for Android and `app-store`, `[\'ios\']`, for iOS alone of its two.',
                },
                {
                    name: '`store`',
                    text: 'The name the store goes by in crossbind\'s messages; the extension\'s name without it.',
                },
                {
                    name: '`options`',
                    text: 'The options it takes after its name, by camelCase names the command line writes in `--kebab-case`: `{ help }` for a flag, which is true or false, and `{ help, value, default }` for one that takes a value, which `value` names as `\'<channel>\'`. `platform`, `help` and `version` are the command\'s own, and those of the Vite build the upload runs, as `mode` and `debug`, are Vite\'s, so no publisher takes their names; two publishers of one upload take an option of one name alike.',
                },
                {
                    name: '`after`',
                    text: 'The publisher it comes after: the upload runs that one first, from the same build. A publisher after another takes no `build`, `buildNumber` or `buildEnv`, and asks for no other build.',
                },
                {
                    name: '`canStage`',
                    text: 'True where its `release` reaches a share of the users at first, as `--rollout` asks. A release with `--rollout` below 100 stops before any store releases where one of its stores has none.',
                },
                {
                    name: '`build(api)`',
                    text: 'The changes the upload\'s build makes to `crossbind.config.js`, the app\'s other builds keeping it as it is: a JSON merge patch of its export, in which objects merge, `null` removes a key and any other value takes the place of the one there. `{ app: { updater: null } }` builds the app without its updater, as a store that updates apps itself takes it, and signs no update whatever `CROSSBIND_UPDATER_PRIVATE_KEY` holds.',
                },
                {
                    name: '`check(api)`',
                    text: 'All the store needs, before the build: `{ missing }` lists what is not there, and `{ session }` is what the steps after it get. On a terminal, `api.isGuided`, it may ask for what is missing and set it up.',
                },
                {
                    name: '`buildNumber(api, session)`',
                    text: 'The build number, a whole number from 1 to 2100000000, as both stores take, which the build gets as `CROSSBIND_APP_BUILD_NUMBER`, or null for the app\'s own.',
                },
                {
                    name: '`buildEnv(api, session)`',
                    text: 'Variables the build runs with beside crossbind\'s; one set to `undefined` is left out.',
                },
                {
                    name: '`upload(api, session, output, published)`',
                    text: 'Sends what the build made to the store\'s testers, changing nothing its users see. It returns `{ isRebuildAsked: true }` for another build, after which it runs again, four builds in all at most, or `{ published }`: what it put out, which a publisher after it gets as `published`.',
                },
                {
                    name: '`release(api)`',
                    text: 'Puts out to everyone what the store\'s testers have, with no build, and the page `store/` holds with it, as `crossbind app release` runs it for each platform the publisher takes, or the one `-p` names. `api.options.rollout` is the share of the users it reaches at first, a percent below 100, or null for all of them. It returns `{ missing }` as `send` does.',
                },
                {
                    name: '`send(api)`',
                    text: 'Sends the store\'s page, the listing, screenshots and settings the project\'s `store/` folder holds, with no build, as `crossbind app store --send` runs it for each platform the publisher takes, or the one `-p` names. It returns `{ missing }` for what is not there, which the command names with every other store\'s at once, and asks for it and sets it up on a terminal, `api.isGuided`, as `check` does.',
                },
                {
                    name: '`state(api)`',
                    text: 'What the store has of the app now, as lines `crossbind app store` writes under its guide: it asks for nothing, and tells with the credentials an upload takes where they are at hand, or how to see it where they are not. A failure is written as a line of its own.',
                },
                {
                    name: '`guide(api)`',
                    text: 'What `crossbind app store` says of the store, with no build and no credentials: `{ uploads, sends, releases, problems, where, steps }`, the lines of what an upload sends, of what `--send` sends and of what a release puts out, every problem the store would refuse of the project\'s files, where the steps are done, and the steps only the store\'s own site takes, once for the app, each `{ text, url, details }`, its details a list of lines. A store whose publisher has none is left out of `crossbind app store`.',
                },
            ],
        },
        {
            type: 'p',
            text: 'All but `platform` and `upload` are optional. A step that fails with a message not crossbind\'s own stops the upload with one that names the publisher and the step, as `demo-store\'s check failed: …`.',
        },
        { type: 'h3', id: 'an-upload', text: 'An upload' },
        { type: 'p', text: '`crossbind app upload demo-store --channel stable --mode staging`:' },
        {
            type: 'ol',
            items: [
                'finds the publisher, after those it comes after, and says so of one an extension lists in the place of crossbind\'s own;',
                'builds for the platform `-p` names, else the publisher\'s only one, else `CROSSBIND_APP_PLATFORM`\'s, else this machine\'s desktop one for a store of desktop apps alone, else each one it takes, one after the other, as `app-store`\'s iOS, then macOS;',
                'takes each publisher\'s options from the command line, after the store\'s name: one of another store\'s is refused, naming whose it is, and any other goes on to Vite, as `--mode` does;',
                'runs the first publisher\'s `build`, then every `check`, for each platform before the first build: without a terminal, as in CI, every missing piece is named at once;',
                'builds each platform\'s app once, with the first publisher\'s changes, build number and environment;',
                'hands the build\'s output to each `upload` in turn. Where a platform fails after another went to the store, the error says which went and the `-p` that publishes the rest.',
            ],
        },
        {
            type: 'p',
            text: 'Without a name, `-p android` publishes to `google-play` and `-p ios` to `app-store`. `crossbind app upload --help` lists the app\'s stores, crossbind\'s own and its extensions\', with their options. Without a name, an upload goes to each store `app({ stores })` names, as a release does.',
        },
        { type: 'h3', id: 'what-the-build-made', text: 'What the build made' },
        {
            type: 'entries',
            items: [
                {
                    name: '`android`',
                    text: '`{ project, apk, bundle, symbols }`: the Gradle project, and beside it the APK, the bundle and the zip of the native debug symbols, each null where the build made none, as the bundle without an upload key.',
                },
                { name: '`ios`', text: '`{ project }`: the Xcode project, which a store archives.' },
                {
                    name: '`macos`, `linux`, `windows`',
                    text: '`{ apps }`, one `{ app, arch, installers }` for each arch: the app, and what each installer that made any made, as `[{ name: \'dmg\', files: [\'…/demo.dmg\'] }]`, in the order they ran. Where `updater()` and its key made an update, `updater`\'s files are its file and its manifest, the file one that an installer before it made on Linux and Windows.',
                },
            ],
        },

        { type: 'h2', id: 'installers', text: 'Installers' },
        {
            type: 'p',
            text: 'An extension\'s `installer` makes what installs a desktop app, beside it, in each build of the app. crossbind\'s own `dmg` on macOS, `deb` and `tar-gz` on Linux, and `nsis`, `zip` and `msix` on Windows are installers of this kind, which use the same [`api`](/reference/extension-api/api/#the-api) alone, and an extension `extensions` lists under one of their names, with an installer, replaces it. So is `updater`, which makes a desktop app\'s update after them, and whose place an extension takes with `replaces`.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `// crossbind.extension.js
import { spawnSync } from 'node:child_process';

export default function appimage() {
    return {
        name: 'appimage',
        contract: 11,
        root: import.meta.dirname,
        installer: {
            platform: 'linux',
            // appimagetool runs on this machine, where crossbind's linux image, which api.run runs in, has none.
            check() {
                const isThere = spawnSync('appimagetool', ['--version']).status === 0;
                if (!isThere) throw new Error('appimage takes appimagetool, which is on no folder of the PATH.');
            },
            make(api, { app, arch }) {
                // Here appimagetool packs a copy of the app's folder for the arch, with its AppRun and desktop entry.
                return [\`\${app}.AppImage\`];
            },
        },
    };
}`,
        },
        {
            type: 'entries',
            items: [
                {
                    name: '`platform`',
                    text: 'The platform of the apps it makes what installs: `macos`, `linux`, `windows`, or `desktop` for the three; or a list of them.',
                },
                {
                    name: '`isLast`',
                    text: 'True for one that runs after every other, whatever `app({ installers })` names, as `updater` does.',
                },
                {
                    name: '`licenses`',
                    text: 'The code of others what it makes carries, as `app.licenses` lists it, which the app\'s license report lists where it runs.',
                },
                {
                    name: '`check(api, { installers })`',
                    text: 'What it takes, checked before anything compiles: what it throws stops the build. `installers` names those that run.',
                },
                {
                    name: '`make(api, { app, arch, made })`',
                    text: 'Makes what installs the app, once every app of the build has its page: `app` is the app\'s bundle on macOS and its folder on Linux and Windows, beside which it writes, and `arch` is `x64` or `arm64`. A Linux or Windows app\'s folder holds its executable, named as `general.name`, with `.exe` on Windows, and its resources in `resources/`, a Linux app\'s icon as `resources/icon.png`. `made` is what those before it made, as `[{ name, files }]`. It returns the paths of the files it made, a relative one beside the app, or none.',
                },
            ],
        },
        {
            type: 'p',
            text: '`make` alone is required. A step that fails with a message not crossbind\'s own stops the build with one that names the installer and the step, as a publisher\'s does.',
        },
        {
            type: 'p',
            text: 'A desktop build runs every installer of its platform: crossbind\'s, then those of the extensions `extensions` lists, in its order, and says so of one listed in the place of crossbind\'s own. `app({ installers })` names those alone that run, as `installers: [\'deb\']` builds a Linux app without its tar.gz, and a publisher\'s `build` may narrow them for its own build, as `{ app: { installers: [\'pkg\'] } }` would for a store that takes a package. Those with `isLast` run after the others, whatever it names. A name that is no installer stops the build. The build\'s output gives each one\'s files to the publishers, in the order they ran.',
        },
        {
            type: 'p',
            text: 'A Linux or Windows app that lists `updater()` updates itself from an installer\'s first file: a Linux app from `tar-gz`\'s, which it unpacks with tar, and a Windows app from `nsis`\'s, a setup program it runs with `/S /UPDATE /D=<its folder>`. Its build takes that installer: one where `app({ installers })` leaves it out stops, naming it; an extension\'s installer in its place makes a file of the same kind. A macOS app\'s update is a zip of its own. `updater` makes the update last, with the key `CROSSBIND_UPDATER_PRIVATE_KEY` gives, beside the app: its file, and `<name>-<platform>-<arch>.update.json`, the manifest that signs it. Without the key it makes none.',
        },

        { type: 'h2', id: 'commands', text: 'Commands' },
        {
            type: 'p',
            text: 'An extension\'s `commands` add commands under `crossbind app`, which run in crossbind\'s process with the [`api`](/reference/extension-api/api/#the-api).',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `// crossbind.extension.js
export default function demoTool() {
    return {
        name: 'demo-tool',
        contract: 11,
        root: import.meta.dirname,
        commands: {
            'demo-report': {
                help: 'print what the app is',
                options: {
                    out: { help: 'the file it writes to', value: '<file>' },
                    short: { help: 'a line alone' },
                },
                run(api) {
                    api.log(\`\${api.app.name} \${api.app.version}\${api.options.short ? '' : \` in \${api.project.root}\`}\`);
                },
            },
        },
    };
}`,
        },
        {
            type: 'entries',
            items: [
                { name: '`help`', text: 'Its line in `crossbind app --help`.' },
                {
                    name: '`options`',
                    text: 'The options it takes, as a publisher\'s are: by camelCase names the command line writes in `--kebab-case`, `{ help }` for a flag and `{ help, value, default }` for one that takes a value.',
                },
                {
                    name: '`run(api)`',
                    text: 'Does its work, with the options in `api.options`. A failure with a message not crossbind\'s own stops the command with one that names the extension and the command.',
                },
            ],
        },
        {
            type: 'p',
            text: 'A command has no platform, so its `api.platform` is null and `api.run`, an installer\'s, refuses it. It is there only in a project whose `target.runtimeEnv` names no environment but `app`. A name that `crossbind app` has already, of crossbind\'s or of another extension\'s, stops `crossbind app` in the project, naming both; an extension that takes the place of one of crossbind\'s own, by its name or with `replaces`, takes the place of that one\'s commands too.',
        },

        { type: 'h2', id: 'keys', text: 'Keys' },
        {
            type: 'p',
            text: 'An extension\'s `keys` add the keys it signs with under `crossbind app key`, which makes one by its name and, with no name, says where each is kept, beside this machine\'s upload key. crossbind\'s own `updater` gives `crossbind app key updater` this way.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `keys: {
    updater: {
        help: "make the key pair that signs a desktop app's updates",
        run(api) {
            // makes the pair and prints where each half goes
        },
        state(api) {
            return [api.parametersOf('updater')?.publicKey ? "updater's publicKey in crossbind.config.js" : 'none yet'];
        },
    },
},`,
        },
        {
            type: 'ul',
            items: [
                '`help`, `options` and `run(api)`: As a command\'s, its line in `crossbind app key --help` and the step that makes the key.',
                '`state(api)`: Optional: lines of where the key is kept, which `crossbind app key` writes after its name, with no question; without it, the line says that `crossbind app key <name>` makes it.',
            ],
        },
        {
            type: 'p',
            text: 'A name `crossbind app key` has already, `upload` or another extension\'s, stops `crossbind app` in the project, naming both, and an extension that takes the place of one of crossbind\'s own takes the place of its keys too.',
        },
    ],
};
