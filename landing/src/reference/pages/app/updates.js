export default {
    slug: 'app/updates',
    title: 'Updates',
    description: 'How an app updates itself, and the settings and keys of its updates.',
    lede: 'The settings of `app()` for updates, and the keys that sign them.',
    blocks: [
        {
            type: 'p',
            text: 'A desktop app updates itself with `@crossbind/extension-updater`, which `crossbind add @crossbind/extension-updater` installs and lists, from where its call says, with updates the key it names has signed:',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `import app from '@crossbind/extension-app';
import updater from '@crossbind/extension-updater';

export default {
    extensions: [
        app({ id: 'com.example.myapp' }),
        updater({
            url: 'https://example.com/updates/<name>-{platform}-{arch}.update.json',
            publicKey: '<what crossbind key create updater prints>',
        }),
    ],
};`,
        },
        {
            type: 'p',
            text: "An update's signature covers the app's id, which `app({ id })` sets, as above: a project that lists `updater()` without it stops `crossbind build` before anything compiles, naming it.",
        },
        {
            type: 'p',
            text: '`crossbind key create updater` makes the key pair. The public key goes in `publicKey`; the private one goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else, as whoever has it can sign an update the app installs. With it, `crossbind build` writes each desktop app\'s update beside the app, signed with Ed25519:',
        },
        {
            type: 'ul',
            items: [
                '`release/<name>-<platform>-<arch>.update.json`, the manifest: package.json\'s version, the update\'s file and its signature.',
                'The file: on macOS `release/<name>-darwin-<arch>.app.zip`, the app as signed and notarized, zipped with ditto; on Linux the app\'s `.tar.gz`, of its `tar-gz` installer; on Windows its setup program, of its `nsis` installer. A Linux or Windows app keeps that installer, as a build whose `without` excludes it stops, naming it.',
            ],
        },
        {
            type: 'p',
            text: 'Both go where `url` points, with `{platform}` as `darwin`, `linux` or `win32` and `{arch}` as `x64` or `arm64`, and the file beside the manifest, as a GitHub release holds them (see [GitHub Releases](/guide/github-releases/)). The page asks for an update and installs it when it decides to, as once its user agrees; the host asks no one:',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `import { updater } from '@crossbind/extension-updater/page';

const update = await updater.check();
if (update && confirm(\`Install \${update.version}?\`)) await updater.install();`,
        },
        {
            type: 'p',
            text: '`updater.check()` gives `{ version }` when the manifest\'s version is newer than the app\'s, as semver orders them, and `null` otherwise. `updater.install()` downloads the file into the app\'s cache folder and installs it only when the signature covers the app\'s id, its platform and architecture, its version and its SHA-512. The app then quits and opens the new version, so it saves what it needs first; the promise rejects when installing fails. One check or install runs at a time, and another rejects meanwhile. A manifest past 64 KiB or a file past 2 GiB fails. A development session checks, but installs nothing in place of the app its dev server opened.',
        },
        {
            type: 'ul',
            items: [
                'macOS: the bundle in the zip takes the app\'s place, and opens.',
                'Linux: the folder in the archive takes the app\'s place, and its executable opens.',
                'Windows: the setup program waits up to 30 seconds for the app to quit, installs the update in the app\'s folder and opens it, or opens the app as it was once it has waited in vain.',
            ],
        },
        {
            type: 'p',
            text: 'An app signed for its platform holds an update to its own signer as well, so that the updater\'s key alone installs nothing else. On macOS, as Sparkle does, the bundle in the zip meets the requirement the app\'s own signature states, which for a Developer ID names its identifier and team. On Windows the setup program carries an Authenticode signature Windows trusts, whose certificate has the common name of the app\'s own: a name, which any authority Windows trusts may certify for whoever it finds holds it. A renewed certificate keeps the team and the common name, so its updates install. Windows checks no revocation for them. An app signed ad hoc or not at all, and a Linux app, which no signature names, take any update the key signed; a Windows app signed with a certificate Windows does not trust, as a self-signed one, installs none and says why.',
        },
        {
            type: 'p',
            text: 'On macOS and Linux the app\'s folder swaps the app for its update in one step, which local file systems such as APFS and ext4 do; where it cannot, as on a network share, the update fails and leaves the app as it is. An app updates where its user can change it, too: a macOS app opened from its disk image, or from where it was downloaded to, updates once it is moved to Applications, and a Linux app installed from its Debian package updates with the package manager. The C++ of an app calls the same with `<crossbind/extension.h>`\'s `invoke("updater.check", …)`. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package as Windows installs a newer package, from the Store or from whoever handed it out: `updater.check()` and `updater.install()` reject there, unless the app takes [page updates](/reference/app/updates/#page-updates).',
        },
        {
            type: 'p',
            text: 'A `url` that is neither https nor http on localhost or names no manifest, a public key that is none or one anyone can forge signatures for, a package.json version that is not semver, and a private key that is not the public key\'s pair stop `crossbind build` before anything compiles. The updater, which a desktop app that lists it alone has, checks signatures with Monocypher, which it compiles in.',
        },

        { type: 'h2', id: 'page-updates', text: 'Page updates' },
        {
            type: 'p',
            text: 'With `pageUrl`, an app takes a new page from your server while its native part stays as it was installed:',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `updater({
    url: 'https://example.com/updates/<name>-{platform}-{arch}.update.json',
    pageUrl: 'https://example.com/updates/<name>-{platform}-{native}.page-update',
    publicKey: '<what crossbind key create updater prints>',
}),`,
        },
        {
            type: 'ul',
            items: [
                'With both addresses, iOS and Android apps and the desktop apps built for a store take pages from `pageUrl`, and the other desktop apps whole updates from `url`. With `pageUrl` alone every app takes pages.',
                '`{platform}` is `ios`, `android`, `darwin`, `linux` or `win32`. `{native}` is the id of the native part, 16 hex digits, and the file name has to hold it.',
            ],
        },
        {
            type: 'p',
            text: '`crossbind updater build -p <platform>` builds the page for one platform and writes the update to `release/updates/`, signed with `CROSSBIND_UPDATER_PRIVATE_KEY`:',
        },
        {
            type: 'ul',
            items: [
                "`<name>-<platform>-<native>.page-update`, the list: the app's id, the platform and native part, the version of `package.json`, each file's path, size and hash, and the signature over all of it.",
                "The page's files, each named with the first 64 hex digits of its SHA-512.",
            ],
        },
        {
            type: 'p',
            text: 'Put them side by side where `pageUrl` points, the list last, and keep the files the lists of other native parts name. An app downloads only the files it does not have. It follows a redirect to another https address and gives each file 60 seconds. A page takes 256 MiB at most and its list 1 MiB.',
        },
        {
            type: 'p',
            text: "`crossbind updater upload` uploads them where `uploadTo` names the bucket `pageUrl` shows, by its address in the S3 API of Cloudflare R2: `https://<account>.r2.cloudflarestorage.com/<bucket>`. Each file goes to the path it has at `pageUrl`. The command takes the update last built for each platform, if it has the version of `package.json`, uploads the files the bucket does not have and then the list, and checks that `pageUrl` shows it. It deletes nothing, and stops where the address has another list of this version or a newer one. The access key has to read, write and list the bucket's objects. No app gets `uploadTo`.",
        },
        {
            type: 'p',
            text: "An update fits the apps with the same native part, and each app asks for the list of its own alone. The id changes with the app's native code, the native packages and the headers the page imports from them, the versions of crossbind and its extensions, and the options the build compiles in. The app's version, name and icon do not change it. After such a change send a new version through the store; the apps still on an older one keep the updates made for theirs.",
        },
        {
            type: 'ul',
            items: [
                '`updater.ready()`: Says that the page works, and keeps its update. It does nothing in the page the app came with and in an app without updates.',
                "`updater.check()`: `{ version }` when the list's version is newer than the app's and than each update the app has installed, else `null`. It rejects when the address does not answer with a list the key signed for this app. A development session gets `null`.",
                '`updater.install({ restart })`: Downloads that version, checks it and shows it in every window at once, or with `restart: false` from the next start of the app on.',
                'The held event `updater.taken-back`, `{ version }`: Tells the page that took over which update was taken back. `events.held()` gives one that came before the page asked.',
            ],
        },
        {
            type: 'p',
            text: 'An update whose page never calls `updater.ready()` is taken back: after 10 seconds with the app in front, or as the app starts after three such starts. The app then shows the update before it, or the page it came with, and does not install that version again. To undo an update whose page does call it, send the older page under a higher version.',
        },
        {
            type: 'p',
            text: 'The new page keeps the stored data of the old one, such as `localStorage`, as its origin stays the same. Change the form of that data only after `updater.ready()`, or a page that comes back may not read it. A new version from the store ends the updates that are not newer than it and those made for another native part.',
        },
    ],
};
