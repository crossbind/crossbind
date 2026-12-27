export default {
    slug: 'app/installers',
    title: 'Installers and signing',
    description: 'The installers crossbind makes for each desktop system, and how it signs macOS and Windows apps.',
    lede: 'The settings of `app()` for the installers of a desktop app and the signing of macOS and Windows apps.',
    blocks: [
        { type: 'h2', id: 'installers', text: 'Installers' },
        {
            type: 'p',
            text: '`crossbind build` writes what installs a desktop app beside it, with each installer of its platform:',
        },
        {
            type: 'ul',
            items: [
                'macOS, `dmg`: `release/<name>.dmg`, a disk image that holds the app beside a link to Applications, onto which its user drags it.',
                'Linux, `deb`: `release/<name>-linux-<arch>.deb`, a Debian package that puts the app in `/usr/lib/<package>`, its command in `/usr/bin` and its entry and icon in the menu. It depends on WebKitGTK 4.1, release 2.40 or later, GTK 3 and what its extensions\' `linux.depends` name, which `apt install ./<name>-linux-<arch>.deb` installs with it. The package is named after `name`, in lower case with a hyphen for each underscore, from its first letter or digit; package.json\'s `author` and `description` are its maintainer and description, and the app\'s name stands for both without them.',
                'Linux, `tar-gz`: `release/<name>-linux-<arch>.tar.gz`, the app\'s folder, which unpacks anywhere its user can write.',
                "Linux, `snap`: `release/<name>-linux-<arch>.snap`, a strictly confined snap for the Snap Store, which a build makes only where the project lists [`snap()`](/extensions/snap/). It runs on the GNOME runtime snap of `core24`, which brings WebKitGTK and GTK. It is named after `name`, in lower case with a hyphen for each underscore and dot; package.json's `description`, of 128 characters at most, is its summary, and a prerelease gets the grade `devel`.",
                'Windows, `nsis`: `release/<name>-win32-<arch>-setup.exe`, which installs the app for the user who runs it, with no administrator\'s approval, in `%LOCALAPPDATA%\\Programs\\<app name>`. It adds the app to the Start menu and to the apps Settings lists, which name package.json\'s `author` as its publisher and whose Uninstall removes it again and leaves its data, and when the system has no WebView2 Runtime it downloads Microsoft\'s bootstrapper and, once it carries a valid signature of Microsoft\'s, runs it, which installs the runtime. While the app runs, an update or Uninstall asks to close it and changes nothing. `/S` installs without a window. NSIS, in crossbind\'s windows image, builds it.',
                'Windows, `zip`: `release/<name>-win32-<arch>.zip`, the app\'s folder as signed.',
                'Windows, `msix`: `release/<name>-win32-<arch>.msix`, the app\'s MSIX package, which a build makes only where it is asked for: with `msix({ name, publisher, publisherDisplayName })`, the identity the Microsoft Store gives the app, unsigned, as the Store signs it (see [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store)); or where the project lists `msix()`, handed out, named after the app\'s id and signed with the app\'s key, whose certificate\'s subject is its publisher, so that Windows installs it where that certificate is trusted. Windows 10 1809 and later install it for the user, with the app in the Start menu and the apps Settings lists, its URL schemes and file types, and an alias, `<name>.exe`, and start the app with the package\'s identity. Its logos come from `app({ icon })`, which it needs, and its version is package.json\'s as `1.2.3.0`: a prerelease stops the build, as the Store cannot tell it from its release.',
            ],
        },
        {
            type: 'p',
            text: "To leave out a package format, set `without` in the project. List `msix()` from `@crossbind/extension-msix` to produce an MSIX package, and `snap()` from `@crossbind/extension-snap` to produce a snap.",
        },
        {
            type: 'p',
            text: "The setup program and the MSIX package need the app's id, by which Windows knows the installed app, as `app({ id: 'com.example.myapp' })` sets it; a new app from the template has one. Without it, `crossbind build` leaves the setup program out and says so, and an installer the project lists, as `msix()`, stops it before anything compiles, naming what the app lacks.",
        },
        {
            type: 'p',
            text: 'The Debian package and the shortcut and folder take their names from the app\'s, so a `name` that makes no Debian name, or an app name with any of `< > : / | ? *` or a space or dot at its end, stops `crossbind build` before anything compiles.',
        },
        {
            type: 'p',
            text: 'A macOS or Windows app is signed with a key in the environment, as the next sections tell. The Debian package is not signed: apt checks the signature of a repository, not of a package.',
        },

        { type: 'h2', id: 'signing-a-macos-app', text: 'Signing a macOS app' },
        {
            type: 'p',
            text: '`crossbind build` signs a macOS app ad hoc, which opens it on the Mac that built it alone, and says so. With a Developer ID it signs the app and its framework with that identity instead, in the hardened runtime, and with an App Store Connect API key Apple also notarizes the app, whose ticket the build staples to it before it makes the disk image: the app then opens on any Mac, offline too. The disk image stays unsigned, so that Gatekeeper judges the app in it, which Apple has notarized. Both come from the environment, and the key from `~/.crossbind/config.json` too:',
        },
        {
            type: 'entries',
            items: [
                {
                    name: '`CROSSBIND_APPLE_SIGNING_IDENTITY`',
                    text: 'A code signing identity in the keychain, by name or hash, as `Developer ID Application: <name> (<team>)`.',
                },
                {
                    name: '`CROSSBIND_APPLE_API_KEY`',
                    text: 'The API key\'s `.p8` file, which App Store Connect gives once, or its text, as a CI secret holds it; with the text, `CROSSBIND_APPLE_API_KEY_ID` names the ID.',
                },
                {
                    name: '`CROSSBIND_APPLE_API_KEY_ID`',
                    text: 'The key\'s ID, which the file\'s name tells where it keeps the one App Store Connect gives it, `AuthKey_<key id>.p8`.',
                },
                { name: '`CROSSBIND_APPLE_API_ISSUER`', text: 'The issuer ID of the key\'s team.' },
            ],
        },
        {
            type: 'p',
            text: 'On a Mac of your own, `~/.crossbind/config.json` keeps the key under the same names without `CROSSBIND_`, and each variable the environment sets wins: `crossbind config set APPLE_API_KEY <its .p8 file>` keeps the file\'s full path, and refuses the key\'s own text, which goes in no file; `crossbind config set APPLE_API_ISSUER <its issuer ID>` keeps the issuer, and `APPLE_API_KEY_ID` the ID where the file has another name. The key then serves `crossbind store app-store --send`, releases and App Store Connect uploads too.',
        },
        {
            type: 'p',
            text: 'An identity the keychain does not hold or a name two of its identities share, as after a renewal, stops `crossbind build` before anything compiles, and so does a key beside the identity that lacks one of its three variables or comes with an identity other than a Developer ID Application one. Without an identity the key signs nothing here, as it serves iOS uploads too (see [Stores](/reference/app/stores/)), and the app is signed ad hoc. Apple takes a few minutes to check the app, two hours at most before the build gives up, and a rejection stops the build with Apple\'s log. A signed app that is not notarized opens on another Mac only once its user allows it in System Settings, and the build says so.',
        },
        { type: 'h3', id: 'the-app-sandbox', text: 'The App Sandbox' },
        {
            type: 'p',
            text: '`app({ macos: { sandbox: true } })` runs a macOS app in the App Sandbox, which the Mac App Store takes alone. Its signature claims the sandbox, the connections its page and native code open, the files its user picks, opens or saves, and the devices of `app({ permissions })`, the microphone by the sandbox\'s own key as well. An ad hoc signature serves to try it on the Mac that built it, and a Developer ID one to hand it out. In the sandbox:',
        },
        {
            type: 'ul',
            items: [
                'The app\'s folders are in its container, `~/Library/Containers/<app({ id })>/Data/Library/…`, and what a build outside the sandbox keeps in `~/Library/Application Support/<app({ id })>` is not there.',
                'The app starts in its container\'s `Data` folder, whatever folder launched it: `app.launchArgs().cwd` is that folder, and a relative path among its arguments is made absolute against it.',
                'The page and native code reach the container, and a file or folder its user picked in a dialog, saved to or opened the app with during this run; the system refuses any other path. A path kept for a later run takes picking again.',
                'A download its user saves where the save panel says arrives in a folder the system gives for a file that replaces another, and takes its place once whole.',
            ],
        },

        { type: 'h2', id: 'signing-a-windows-app', text: 'Signing a Windows app' },
        {
            type: 'p',
            text: '`crossbind build` leaves a Windows app and its setup program unsigned, so SmartScreen warns about them once they are downloaded, and says so. With a key in the environment, jsign in crossbind\'s windows image signs the app before its zip is made, and the setup program and its uninstaller as NSIS writes them, with Authenticode and a timestamp. The key is jsign\'s own: a cloud\'s key service whose credentials jsign takes as its password, such as Azure Artifact Signing, formerly Trusted Signing, Azure Key Vault, AWS or Google Cloud KMS, or SSL.com eSigner, or a PKCS#12 file. Its files reach the container read-only, and its passwords by name, never on a command line:',
        },
        {
            type: 'entries',
            items: [
                {
                    name: '`CROSSBIND_WINDOWS_SIGNING_STORETYPE`',
                    text: 'Jsign\'s store type, as `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` or `PKCS12`.',
                },
                {
                    name: '`CROSSBIND_WINDOWS_SIGNING_KEYSTORE`',
                    text: 'The key store: the service\'s endpoint or name, or the PKCS#12 file.',
                },
                { name: '`CROSSBIND_WINDOWS_SIGNING_ALIAS`', text: 'The key\'s name in it.' },
                {
                    name: '`CROSSBIND_WINDOWS_SIGNING_STOREPASS`',
                    text: 'Its password, or the service\'s access token.',
                },
                {
                    name: '`CROSSBIND_WINDOWS_SIGNING_KEYPASS`',
                    text: 'The key\'s password, where it is not the store\'s.',
                },
                {
                    name: '`CROSSBIND_WINDOWS_SIGNING_CERTFILE`',
                    text: 'The certificate chain a cloud key comes without, as a `.p7b` file.',
                },
                {
                    name: '`CROSSBIND_WINDOWS_SIGNING_TSAURL`',
                    text: 'The timestamp server; `http://timestamp.digicert.com` without it.',
                },
            ],
        },
        { type: 'p', text: 'With Azure Artifact Signing, for one:' },
        {
            type: 'code',
            file: 'shell',
            code: `export CROSSBIND_WINDOWS_SIGNING_STORETYPE=TRUSTEDSIGNING
export CROSSBIND_WINDOWS_SIGNING_KEYSTORE=weu.codesigning.azure.net
export CROSSBIND_WINDOWS_SIGNING_ALIAS=<account>/<profile>
export CROSSBIND_WINDOWS_SIGNING_STOREPASS="$(az account get-access-token --resource https://codesigning.azure.net --query accessToken -o tsv)"`,
        },
        {
            type: 'p',
            text: 'A variable without the store type, a store type jsign does not take, a key file that is not there, or a hardware token, which the container does not reach, stops `crossbind build` before anything compiles. SmartScreen trusts a signed app as its certificate\'s downloads build a reputation, so the first downloads of a new certificate may still warn.',
        },
    ],
};
