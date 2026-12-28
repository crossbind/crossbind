import fs from 'node:fs';
import path from 'node:path';
import { ACTIVITIES, PROBE_SCHEME, SHORTCUTS } from '../../e2e/launch.mjs';

// The same two publishers request the same files. Neither sends them anywhere.
const desktop = { macos: 'app', linux: 'app', windows: 'app' };
const store = {
    store: "the probe's store",
    takes: Object.fromEntries(Object.keys(desktop).map(os => [os, { form: 'probe' }])),
    options: { note: { help: 'a note the store records' } },
    check({ options, product, platform }) {
        return { session: { note: options.note, platform, name: product.name } };
    },
    upload({ work, session, product, files }) {
        const record = { session, name: product.name, files: files.map(({ file, arch, form }) => ({ file, arch, form })) };
        fs.writeFileSync(path.join(work, 'received.json'), JSON.stringify(record, null, 2));
    },
};

const packager = {
    from: desktop,
    makes: 'probe',
    make({ work, file, platform, arch, product }) {
        const note = path.join(work, path.basename(file) + '.probe.json');
        fs.writeFileSync(note, JSON.stringify({ platform, arch, name: product.name, version: product.version }, null, 2));
        return [note];
    },
};

// The e2e app's probe of the host's services, which src/main.js calls through @crossbind/extension-app/page's invoke, and which gets
// the links of a scheme of its own, with what an extension adds to an app on each platform: C beside its C++, from
// folders of its own, with its own macros, an Apple app's Info.plist key and an iOS app's privacy reasons, and an
// Android app's permission, manifest elements and resources; and a store and an installer of its own. It serves origins
// of a project's role, whose proxy fetches e2e/run.mjs's endpoint over plain http, which App Transport Security lets
// through to a local address, and Android with the extension's cleartext.
export default function probe() {
    const plist = { CrossbindProbe: 'plist', NSAppTransportSecurity: { NSAllowsLocalNetworking: true } };
    return {
        name: 'probe',
        contract: 13,
        root: import.meta.dirname,
        gives: {
            'app:part': {
                urlSchemes: [PROBE_SCHEME],
                fileTypes: [{ name: 'crossbind probe', extensions: ['cbprobe'], mimeTypes: ['application/x-crossbind-probe'] }],
                links: ['example.com/probe'],
                // The user activities of its own type, which its Apple code gets.
                activityTypes: [ACTIVITIES.probe],
                // A quick action of its own, whose taps its native code gets on a phone.
                shortcutItems: [{ type: SHORTCUTS.probe, title: 'Probe' }],
                sources: ['probe.cpp', 'origins.cpp', 'compiled.c'],
                // A file of its own the app carries, which probe.carried reads.
                files: ['carried/'],
                includes: ['include'],
                defines: ['PROBE_OFFSET=1'],
                macos: { sources: ['apple.mm', 'probe.swift'], plist, frameworks: ['UserNotifications'] },
                ios: {
                    // The pushes probe.silentPush hands the app's delegate.
                    entitlements: { 'aps-environment': 'development' },
                    // The defaults of its own, and of the App Group it shares with its targets, which probe.writeGroup writes.
                    sources: ['apple.mm', 'probe.swift'], plist, privacy: { userDefaults: ['CA92.1', '1C8F.1'] }, frameworks: ['UserNotifications'],
                    // An app extension of each kind, which e2e/run.mjs finds in the app as iOS registers it, those that ask
                    // for it sharing the App Group the probe writes into.
                    targets: [
                        { name: 'probe-widget', kind: 'widget', sources: ['ios/targets/ProbeWidget.swift'], appGroup: true, privacy: { userDefaults: ['1C8F.1'] } },
                        {
                            name: 'probe-share', kind: 'share', sources: ['ios/targets/ProbeShare.swift'], principalClass: 'ProbeShareViewController',
                            activation: { text: true, urls: 1 }, appGroup: true, displayName: 'Probe',
                        },
                        {
                            name: 'probe-service', kind: 'notification-service', sources: ['ios/targets/ProbeService.m'], principalClass: 'ProbeNotificationService',
                            frameworks: ['UserNotifications'],
                        },
                        {
                            name: 'probe-content', kind: 'notification-content', sources: ['ios/targets/ProbeContent.swift'],
                            principalClass: 'ProbeContentViewController', categories: ['probe.invite'],
                        },
                        {
                            name: 'probe-keys', kind: 'other', sources: ['ios/targets/ProbeKeys.swift'], extensionPoint: 'com.apple.keyboard-service',
                            principalClass: 'ProbeKeyboardViewController', attributes: { IsASCIICapable: false, PrimaryLanguage: 'en-US', RequestsOpenAccess: false },
                        },
                    ],
                },
                // zstd, which crossbind's sysroot lacks: Ubuntu 22.04's packages of its headers and library for each
                // architecture, as its Packages index pins them, and the one an installed app needs.
                linux: {
                    sources: ['linux.cpp'],
                    packages: [
                        'amd64 libzstd-dev_1.4.8+dfsg-3build1_amd64.deb 971297916405f1f184ec0ee5f18734b448a80b45813fe40ff2e00b77609689e7',
                        'amd64 libzstd1_1.4.8+dfsg-3build1_amd64.deb ae7db00ce8b093e50c994518b90203544e063b4bc574836a048bb142b950b2c9',
                        'arm64 libzstd-dev_1.4.8+dfsg-3build1_arm64.deb 5382229c585552619e1c75210ef07ee5d0e4230351bf388552e6511d053a19c7',
                        'arm64 libzstd1_1.4.8+dfsg-3build1_arm64.deb 0102eb80384c2432c4be819663341a1c4e511d05f13ec1467643696531ec6491',
                    ],
                    libraries: ['zstd'],
                    depends: ['libzstd1'],
                },
                // WinRT's activation of its classes, which the probe's toast template takes.
                windows: { sources: ['windows.cpp'], libraries: ['runtimeobject'] },
                android: {
                    sources: ['android.cpp'],
                    java: 'android',
                    class: 'dev.crossbind.e2e.probe.ProbeExtension',
                    permissions: ['android.permission.VIBRATE'],
                    manifest: 'android/AndroidManifest.xml',
                    resources: 'android/res',
                    // A library of Maven's the image's cache lacks, which the app's Gradle project resolves online, checked.
                    maven: ['org.jsoup:jsoup:1.18.1'],
                    verification: 'android/verification-metadata.xml',
                    // src/main.js checks a project's page reaches the run's machine over plain http and ws.
                    cleartext: true,
                },
            },
        },
        publisher: store,
        packager,
    };
}

export function probeMirror() {
    return {
        name: 'probe-mirror',
        contract: 13,
        root: import.meta.dirname,
        publisher: { ...store, store: "the probe's mirror" },
    };
}
