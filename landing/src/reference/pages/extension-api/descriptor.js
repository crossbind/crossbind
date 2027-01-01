export default {
    slug: 'extension-api/descriptor',
    title: 'Extension descriptors',
    description: 'Import the package root in the build config and call its default export.',
    lede: 'Import the package root in the build config and call its default export. The returned descriptor states what this extension supplies and which extensions it needs.',
    blocks: [
        { type: 'h2', id: 'what-an-extension-is', text: 'A native app part' },
        { type: 'code', file: 'index.js', code: 'export default function greeting({ word = \'Hello\' } = {}) {\n    return {\n        name: \'greeting\', contract: 13, root: import.meta.dirname,\n        gives: { \'app:part\': {\n            sources: [\'native/greeting.cpp\'],\n            options: ({ app }) => ({ word, from: app.name }),\n        } },\n    }\n}' },
        {
            type: 'entries',
            items: [
                { name: '`name`', text: 'Stable extension name used in diagnostics, `without` and extension commands.' },
                { name: '`root`', text: 'Absolute package folder for the extension’s files.' },
                { name: '`extensions`', text: 'Other extensions this one brings. Declare the packages it imports as dependencies.' },
                { name: '`platforms`', text: 'Platforms where the extension works.' },
                { name: '`options`', text: 'Options received from the project.' },
                { name: '`gives`', text: 'Contributions to a channel opened by another extension. An app opens `app:part`.' },
            ],
        },
        { type: 'h2', id: 'versions', text: 'Versions' },
        { type: 'p', text: '`contract` names the version of this API the extension is written for. This crossbind takes versions `13` to `15`. Name the oldest one that has everything the extension uses, so it builds with as many crossbind versions as it can.' },
        {
            type: 'entries',
            items: [
                { name: '`13`', text: 'The oldest version this crossbind takes.' },
                { name: '`14`', text: 'Adds `usePage()` and `nativePart()` to the [native code](/reference/extension-api/native/), `assets`, `hybridManifests` and `window.hybrid` to the [Android part](/reference/extension-api/mobile/), `inStore` to [a part](/reference/extension-api/descriptor/#parts) and `output()` to [a command](/reference/extension-api/publishers/#commands).' },
                { name: '`15`', text: 'Adds `tv` and the Java class `BackHolder` to the [Android part](/reference/extension-api/mobile/), and `optIn: false` to [an output](/reference/extension-api/api/#the-api). The `install` of a [package source](/reference/extension-api/libraries/#package-sources) receives `libraries`, those the project links.' },
            ],
        },
        { type: 'p', text: 'On any other version the build stops and says what to update: the extension or crossbind. An extension that also works with versions from before a breaking change lists them, as in `contract: [12, 13]`. To use a newer function only where the host has it, check `#if CROSSBIND_EXTENSION_CONTRACT >= 15` in C++ and `Extension.CONTRACT` in Java. [The contract](/guide/using-extensions/#contract) says which changes raise the version.' },
        { type: 'h2', id: 'parts', text: 'Parts and roles' },
        { type: 'p', text: 'Set `roles` to the roles a part implements. If a part takes `tray` only on macOS, other platforms keep the host’s tray. Set `app:part.options` to a JSON value or return one from a function of `{ platform, app, project }`. The native entry reads it through `registry.options()`. A part that updates the app provides `update`. List third-party code in `bundled` so `crossbind licenses` can include it.' },
        { type: 'p', text: 'A build for a store that updates its apps itself leaves out an extension whose part has `update`. To have another part there instead, give it as `inStore` beside `update`.' },
        { type: 'p', text: 'Put shared files under `sources` and platform-specific files under `macos`, `linux`, `windows`, `ios` or `android`. A platform may add `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` and `maven` as appropriate. See [mobile parts](/reference/extension-api/mobile/), [native code](/reference/extension-api/native/) and [page requests](/reference/extension-api/page/).' },
        { type: 'p', text: 'On macOS and iOS, `localizedPlist` gives a text of the `plist` in the app’s other languages, as `{ tr: { NSLocalNetworkUsageDescription: \'…\' } }`. The build writes those of the languages `app({ languages })` lists.' },
        { type: 'p', text: 'In `app:part`, use `ios.swiftPackages` for Swift products pinned to an exact version, `ios.xcodeSources` for Swift files compiled in the app target and `android.strings` for public identifiers in Android resources.' },
        {
            type: 'code',
            file: 'JavaScript',
            code: `export default function example() {
    return {
        name: 'example', contract: 13, root: import.meta.dirname,
        gives: { 'app:part': {
            ios: {
                sources: ['native/ios.mm'],
                swiftPackages: [{ url: 'https://github.com/RevenueCat/purchases-ios.git', version: '5.109.0', product: 'RevenueCat' }],
                xcodeSources: ['native/Service.swift'],
            },
            android: { strings: { example_app_id: 'example-123' } },
        } },
    };
}`,
        },
        { type: 'h2', id: 'channels', text: 'Other contributions' },
        {
            type: 'entries',
            items: [
                { name: '`library`', text: '[Archives, recipes and package sources](/reference/extension-api/libraries/).' },
                { name: '`language`', text: '[Source files and bindings](/reference/extension-api/languages/).' },
                { name: '`integration`', text: '[Build and serve a page](/reference/extension-api/languages/#integrations).' },
                { name: '`platform`', text: 'Describe a platform’s machines and toolchain.' },
                { name: '`runner`', text: 'Return one command as an array of strings for each step. The step supplies `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (names only), `hasNetwork` and `isHeavy`. For package sources, `step.sourceRoot` gives a stable `{ host, container }` mount that covers the store and the work directory. A persistent runner can use it in place of the separate mounts. The runner decides how to mount tools and whether heavy jobs must take turns. The app extension requires `runner.usesDocker = true` for its local Docker image builds. It can read its own `settings`. These are omitted when serializing the step. A runner that transfers files sets `runner.transfersFiles = true` so package sources must declare the store folders to return. A runner that handles `step.cache` (the local directory and sccache variable names) sets `runner.supportsSccache = true`. An optional `runner.describe(settings, { exec, hasImage })` returns lines for `crossbind doctor`.' },
                { name: '`outputs`', text: '[Build files for selected targets](/reference/extension-api/api/).' },
                { name: '`packager`', text: '[Make a distribution file](/reference/extension-api/publishers/#installers).' },
                { name: '`publisher`', text: '[Send files or a project](/reference/extension-api/publishers/).' },
                { name: '`commands`', text: '[Add commands](/reference/extension-api/publishers/#commands) under the extension name.' },
                { name: '`settings`', text: 'Declare settings the extension reads on this machine.' },
                { name: '`keys`', text: 'Describe keys the project can manage with `crossbind key`.' },
            ],
        },
    ],
};
