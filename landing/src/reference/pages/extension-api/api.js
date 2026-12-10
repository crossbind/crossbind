export default {
    slug: 'extension-api/api',
    title: 'The api and doctor',
    description: 'The api crossbind hands an extension, and the checks an extension adds to crossbind doctor.',
    lede: 'The services crossbind hands an extension, and the checks it can add to `crossbind doctor`.',
    blocks: [
        { type: 'h2', id: 'the-api', text: 'The api' },
        {
            type: 'p',
            text: 'A publisher\'s, an installer\'s or a command\'s code imports nothing of crossbind\'s: each step gets the `api`, made for its extension and its run, and frozen. A package source\'s steps get [their own](/reference/extension-api/libraries/#package-sources), and an integration [its own](/reference/extension-api/languages/#integrations).',
        },
        {
            type: 'entries',
            items: [
                {
                    name: '`name`, `platform`, `isGuided`, `options`',
                    text: 'The extension\'s name, the platform it publishes or makes what installs, whether a terminal answers questions, and a publisher\'s or a command\'s options.',
                },
                {
                    name: '`project`',
                    text: '`{ root, name, package }`: the project\'s folder, its name, `general.name`, which names the app\'s files, and its `package.json`.',
                },
                {
                    name: '`workDir`',
                    text: 'A folder of the extension\'s own under the build\'s, `.crossbind/build/<name>`, for its files and logs, which the extension makes as it needs it.',
                },
                {
                    name: '`app`',
                    text: 'The app as its platform\'s build makes it: `id`, `name`, `version`, which is package.json\'s, `appleVersion`, its numbers alone as Apple takes them, `versionCode`, Android\'s, `buildNumber`, `team`, the Apple team, `encryption`, `urlSchemes`, the schemes whose links open it, `fileTypes`, the types of files it opens, its extensions\' among them, each `{ name, extensions, mimeTypes, role, contentTypes }`, `depends`, what a Linux app\'s package depends on beside WebKitGTK and GTK, as its extensions\' `linux.depends` list it, and `category`, `app({ category })` as macOS and a Linux menu name it, `{ macos, linux }`, or null.',
                },
                {
                    name: '`config`',
                    text: '`crossbind.config.js`\'s export as crossbind read it, with the changes a publisher\'s `build` made and the `app` options the api wrote since, which each read sees, read-only: none of this machine\'s settings or of what crossbind fills in. `await config.write(\'app.id\', \'com.example.app\')` writes `app.id`, `app.name`, `app.icon`, `app.encryption` or `app.privacy` into it once the user says yes on a terminal, and fails without one. A value the build would refuse fails with `isInvalid` set, for the publisher to ask again; one the config sets already is the user\'s to change.',
                },
                {
                    name: '`parametersOf(name)`',
                    text: 'What the call of the extension of that name took that it gives as its `parameters`, as `updater({ url, publicKey })` gives github the address its update goes to: a frozen copy, or null where the config lists no such extension or its call took none.',
                },
                {
                    name: '`publisherChanges`',
                    text: 'An installer\'s: the changes a publisher\'s `build` made to this build\'s config, as its JSON merge patch, or null.',
                },
                { name: '`log(text)`, `warn(text)`', text: 'A line of crossbind\'s output.' },
                {
                    name: '`ask(question)`, `askYesNo(question)`',
                    text: 'A question on the terminal, which fails without one.',
                },
                {
                    name: '`askHidden(question)`',
                    text: 'A question whose answer the terminal does not show, as a key\'s, which fails without one.',
                },
                {
                    name: '`openUrl(url)`',
                    text: 'Opens an http or https page in the user\'s browser, as a store\'s console.',
                },
                {
                    name: '`settings`',
                    text: '`get(key)` and `set(values)`: this machine\'s settings in `~/.crossbind/config.json`, by uppercase names, each with text: crossbind\'s own by their names, which `set` takes as `crossbind config set` does, and by any other name the extension\'s own, which the file keeps apart from crossbind\'s and every other extension\'s, under `extensions` by the extension\'s name, as `{ "extensions": { "demo-store": { "TOKEN": "…" } } }`. `set` writes all it is given or none. `crossbind config list` shows them as `demo-store.TOKEN`, which `crossbind config get` and `crossbind config delete` take.',
                },
                {
                    name: '`secrets`',
                    text: '`get(name)`, null without one or without a keychain, and `set(name, secret)`, true where the keychain took it: secrets the system keychain keeps under the extension\'s own service, which goes by its name, so one in the place of crossbind\'s own store has that store\'s.',
                },
                {
                    name: '`run(command, { cwd, isSigning })`',
                    text: 'An installer\'s: runs a tool to its end where crossbind packages the platform\'s apps, on this Mac with Apple\'s tools, `/bin`, `/usr/sbin` and `/sbin` on the PATH for macOS, and for Linux and Windows in crossbind\'s linux or windows image, which sees the project\'s `paths.base` alone. `command` is the program and its arguments; `cwd`, relative to the project\'s folder, which it is without it, is under the base for an image. `isSigning` gives a Windows tool the key that signs the app, which `windows.signer` signs with. The tool\'s output goes to crossbind\'s, and a failure throws, saying the tool\'s exit status.',
                },
                {
                    name: '`windows`',
                    text: '`icon()`, the app\'s icon as a Windows `.ico`, or null without `app({ icon })`; `logo(size)`, the app\'s icon as a square PNG of `size` pixels, as an MSIX package\'s logos are, or null without `app({ icon })`; and `signer`, the script that signs a file in the windows image with the key the environment names, which a tool that signs as it builds runs, as NSIS does, or null without a key.',
                },
                {
                    name: '`android`',
                    text: '`signing()`, the environment a release builds in with this machine\'s upload key, as `{ env, isSigned }`, and `makeUploadKey()`, as `crossbind app key upload` makes it.',
                },
                {
                    name: '`apple`',
                    text: '`key()`, the App Store Connect API key the environment names, or null; `teams()`, the teams Xcode is signed in to; `xcodebuild(what, args, { log, facts, causes })`, which writes xcodebuild\'s output to the file `log` names and returns it, and whose failure names xcodebuild\'s reasons and the fix of the cause it finds, crossbind\'s first, then one of `causes`; `unreasonedApis(binary, privacy)`, the required reason API a binary calls with no reason in `privacy`; `privacyCategories`; and `dsyms()`, the dSYMs of the prebuilt frameworks crossbind puts in an app.',
                },
            ],
        },
        {
            type: 'p',
            text: 'Each function of the api may return a promise, so a step awaits each: one that answers at once now may wait in a later crossbind. A publisher\'s or a command\'s code runs in crossbind\'s process, and an installer\'s in the Vite build\'s, with the developer\'s credentials, as all build code does: listing an extension is the decision to trust it. `e2e/desktop-app` checks the contract with the probe\'s store, a mirror after it and the probe\'s installer: its `pnpm e2e:publish` publishes through the two stores, and every build makes the installer\'s note beside the app, which its `pnpm e2e:prod` reads.',
        },

        { type: 'h2', id: 'doctor', text: 'Doctor' },
        {
            type: 'p',
            text: '`crossbind doctor` says what this machine and the project in the folder it runs in lack for crossbind\'s builds, before a build stops halfway on it: the Node it runs on; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, its `cmake` and `@crossbind/bridge-tools`; whether the project\'s config and every extension load; and for an app, the page\'s tool and whether `crossbind app preview` runs on it, `adb`, and what each installer checks. It exits 1 when it finds a problem, which a build would stop on, and 0 with warnings alone, which stop some builds. What each store takes and the keys that sign the app are `crossbind app store`\'s and `crossbind app key`\'s to say.',
        },
        {
            type: 'p',
            text: 'An extension says what it needs beyond that with `doctor(api)`, which every extension of the project runs, those `crossbind.config.js` lists and crossbind\'s own, and which gives a list of lines, each `{ ok }`, `{ warn }` or `{ fail }` with its text. `crossbind doctor` shows them under the extension\'s name.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `// crossbind.extension.js
import { spawnSync } from 'node:child_process';

export default function acme() {
    return {
        name: 'acme',
        contract: 11,
        root: import.meta.dirname,
        doctor(api) {
            if (api.config.packages?.acme === undefined) return [];
            const { status, stdout } = spawnSync('acme', ['--version'], { encoding: 'utf8' });
            return status === 0 ? [{ ok: stdout.trim() }] : [{ fail: 'acme-tool installs the packages of acme({ … }): brew install acme-tool.' }];
        },
        packageSource: { /* ... */ },
    };
}`,
        },
        {
            type: 'code',
            file: 'text',
            code: `This project (demo)
  ✓ crossbind.config.js loads
  ✗ acme: acme-tool installs the packages of acme({ … }): brew install acme-tool.`,
        },
        {
            type: 'entries',
            items: [
                { name: '`api.project`', text: 'The project\'s `root` and `name`.' },
                { name: '`api.config`', text: '`crossbind.config.js`\'s export, to read.' },
                {
                    name: '`api.runner`',
                    text: 'Where toolchain steps run, `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`, or null for a `RUNNER` that is none of them, which the machine\'s lines name.',
                },
                {
                    name: '`api.platforms`',
                    text: 'The platforms the config\'s `target.platform` names, or null where it names none, as a project that builds whichever the command line asks for.',
                },
            ],
        },
        {
            type: 'p',
            text: 'A `doctor` asks nothing, writes nothing of the project\'s or the user\'s and sends nothing over the network, so that `crossbind doctor` runs anywhere, CI too: a tool\'s version is asked with what changes nothing, in a folder of its own where the tool writes as it starts. One that throws, or gives what is no list of lines, is a problem of its own, and the others still run. `@crossbind/extension-conan`\'s says whether the `conan` on the PATH builds a project\'s Conan packages for iOS and macOS on a Mac, and for every platform under `RUNNER=LOCAL`.',
        },
    ],
};
