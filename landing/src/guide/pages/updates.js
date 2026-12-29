import { EXTENSIONS_URL } from '../../data.js';

export default {
    slug: 'updates',
    title: 'Updates',
    description: 'Update a desktop app as a whole, or the page of an app from a store, with updates that only your key signs.',
    lede: 'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. An app from a store updates through its store, but it can [take a new page](/guide/updates/#page-updates) from your server in between.',
    blocks: [
        { type: 'h2', id: 'key', text: 'The key' },
        {
            type: 'p',
            text: '`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind key create updater` makes the key pair. The public key goes in its call, beside the address of the update\'s manifest:',
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import app from '@crossbind/extension-app';
import updater from '@crossbind/extension-updater';

export default {
    name: 'my-app',
    extensions: [
        app({ id: 'com.example.myapp' }),
        updater({
            url: 'https://example.com/updates/my-app-{platform}-{arch}.update.json',
            publicKey: '<what crossbind key create updater prints>',
        }),
    ],
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
};`,
        },
        {
            type: 'p',
            text: 'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.',
        },

        { type: 'h2', id: 'build', text: 'What the build writes' },
        {
            type: 'p',
            text: "With the private key, `crossbind build` writes each desktop app's update beside the app, signed with Ed25519:",
        },
        {
            type: 'ul',
            items: [
                "`release/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.",
                "The update file: on macOS `release/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. Keep those packagers out of `without`.",
            ],
        },
        {
            type: 'p',
            text: 'Upload both where `url` points, the file beside the manifest; `{platform}` is `darwin`, `linux` or `win32`, and `{arch}` is `x64` or `arm64`. A GitHub release works as it is: [GitHub Releases](/guide/github-releases/#updates) uploads them and gives the address.',
        },

        { type: 'h2', id: 'page', text: 'Checking from the page' },
        {
            type: 'p',
            text: 'The page checks for an update and installs it when it decides to, such as after its user agrees; the app never asks on its own:',
        },
        {
            type: 'code',
            file: 'src/main.js',
            code: `import { updater } from '@crossbind/extension-updater/page';

const update = await updater.check();
if (update && confirm(\`Install \${update.version}?\`)) await updater.install();`,
        },
        {
            type: 'ul',
            items: [
                "`updater.check()` resolves to `{ version }` when the manifest's version is newer than the app's (by semver), else `null`.",
                "`updater.install()` downloads the file and installs it only if the signature covers the app's id, platform, architecture, version and the file's SHA-512. The app then quits and opens the new version, so save what you need first; the promise rejects if installing fails.",
                'One check or install runs at a time; another rejects meanwhile. A manifest over 64 KiB or a file over 2 GiB fails.',
                'In development, `check()` works but `install()` replaces nothing.',
            ],
        },
        {
            type: 'p',
            text: "The app's C++ calls the same by name, with `invoke(\"updater.check\", …)` from `<crossbind/extension.h>`.",
        },

        { type: 'h2', id: 'install', text: 'How it installs' },
        {
            type: 'ul',
            items: [
                "**macOS:** the bundle in the zip takes the app's place, and opens.",
                "**Linux:** the folder in the archive takes the app's place, and its executable opens.",
                "**Windows:** the setup program waits up to 30 seconds for the app to quit, installs the update and opens it; if the app does not quit, it opens the old one again.",
            ],
        },
        {
            type: 'p',
            text: 'On macOS and Linux the swap happens in one step, which local file systems such as APFS and ext4 support; on a network share the update fails and the app stays as it is. An app updates only where its user can change it: a macOS app run from its disk image or download folder updates once moved to Applications, and a Linux app installed from its Debian package updates through the package manager.',
        },

        { type: 'h2', id: 'signer', text: 'Who an update comes from' },
        {
            type: 'p',
            text: 'An app signed for its platform accepts updates only from its own signer, so the updater key alone cannot install anything else:',
        },
        {
            type: 'ul',
            items: [
                "**macOS:** the bundle in the zip must meet the requirement the app's own signature states; for a Developer ID, that names its identifier and team.",
                "**Windows:** the setup program must carry an Authenticode signature Windows trusts, whose certificate has the same common name as the app's. A common name is only a name: any authority Windows trusts may certify it for whoever it finds holds it, and Windows checks no revocation for it.",
            ],
        },
        {
            type: 'p',
            text: 'A renewed certificate keeps the team and the common name, so its updates install. An app signed ad hoc or not at all, and a Linux app, accept any update the key signed. A Windows app signed with a certificate Windows does not trust, such as a self-signed one, installs no update and says why.',
        },

        { type: 'h2', id: 'page-updates', text: 'Updating the page of a store app' },
        {
            type: 'p',
            text: 'An app from the App Store, Google Play or another store can take a new page from your server without a new version in the store: its HTML, CSS, JavaScript and the files beside them. Its C++, its extensions and their options stay as the store installed them. Add `pageUrl` to the call before you send the app to the store, as an app without it never asks:',
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `updater({
    url: 'https://example.com/updates/my-app-{platform}-{arch}.update.json',
    pageUrl: 'https://example.com/updates/my-app-{platform}-{native}.page-update',
    publicKey: '<what crossbind key create updater prints>',
}),`,
        },
        {
            type: 'p',
            text: 'An app that has no desktop version outside the stores needs no `url`. In the page, call `updater.ready()` once the page has drawn and its calls to the C++ answer, then look for an update:',
        },
        {
            type: 'code',
            file: 'src/main.js',
            code: `import { updater } from '@crossbind/extension-updater/page';

await updater.ready();

const update = await updater.check();
if (update) await updater.install({ restart: false });`,
        },
        {
            type: 'ul',
            items: [
                '`updater.ready()` keeps an update. If its page does not call it within 10 seconds in front of the user, or in three starts, the app goes back to the page before and does not install that version again.',
                '`restart: false` shows the new page from the next start of the app. Without it every window shows the new page at once, so save what you need first.',
            ],
        },
        {
            type: 'p',
            text: 'To send an update, raise the version in `package.json`, build the page for each platform with the private key set, and upload what is in `release/updates/` to where `pageUrl` points, the `.page-update` file last:',
        },
        { type: 'code', file: 'shell', code: 'crossbind updater build -p ios\ncrossbind updater build -p android' },
        {
            type: 'p',
            text: "Where `pageUrl` shows a bucket of Cloudflare R2, `crossbind updater upload` does the upload. Name the bucket in `updater()` as `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'`, and keep its access key with `crossbind config set UPDATER_ACCESS_KEY_ID` and `crossbind config set UPDATER_SECRET_ACCESS_KEY`.",
        },
        {
            type: 'p',
            text: 'Do the same for each version you send to a store, so that its address answers from the first day. After a change of the C++, an extension or crossbind, the apps that are out do not take the update, and the command says so: send that change through the store.',
        },
        {
            type: 'p',
            text: "Use this for fixes, texts and small changes. Apple's App Review Guideline 2.5.2 does not allow an app to download code that adds or changes its features, so a new feature goes through the store. [Page updates](/reference/app/updates/#page-updates) has the files, the limits and which apps an update fits.",
        },

        { type: 'h2', id: 'checks', text: 'What the build checks' },
        {
            type: 'p',
            text: '`crossbind build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key\'s pair.',
        },
        {
            type: 'p',
            text: `The [updater](${EXTENSIONS_URL}updater/) extension does all of this; an app has it only where its config lists it. Full reference: [Updates](/reference/app/updates/).`,
        },
    ],
};
