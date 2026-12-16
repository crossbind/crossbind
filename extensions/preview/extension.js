// Keep the page's named exports at the root until the app and examples use /page.
export * from './index.js';

// The clouds a build asks, each with its snapshot host: crossbind cloud's own two, and one on this machine's loopback,
// as CI's stand-in and the cloud's local run serve, which names its snapshot host itself.
const CLOUDS = Object.freeze({
    production: { api: 'https://api.crossbind.dev', snapshots: 'https://snapshots.crossbind.dev' },
    staging: { api: 'https://api-staging.crossbind.dev', snapshots: 'https://snapshots-staging.crossbind.dev' },
});
const LOOPBACK = /^http:\/\/(127\.0\.0\.1|localhost):[1-9]\d{0,4}$/;
// Ubuntu 22.04's libsecret, its headers and its library for each architecture, as its Packages index pins them.
const LIBSECRET = [
    'amd64 libsecret-1-dev_0.20.5-2_amd64.deb eeecfa21bbc8f8e06ccbdaab98a50afb633f174e489399c41c409277c9be8765',
    'amd64 libsecret-1-0_0.20.5-2_amd64.deb 60bd53073b4d76ce67f2990eaf1e9b9c5279349a17d7a2bae0c2f9976f4ce58a',
    'arm64 libsecret-1-dev_0.20.5-2_arm64.deb 00794b363a53dda4440717d41fbee7cfb5a92e81e042b7b2a170e5c538bd91a8',
    'arm64 libsecret-1-0_0.20.5-2_arm64.deb a75bc5ca651822881b98d78ced2854baa7e37dde85c6135203d10d96b6f4774c',
];

function cloudOf(cloud, snapshots) {
    if (typeof cloud === 'string' && Object.hasOwn(CLOUDS, cloud) && snapshots === undefined) return CLOUDS[cloud];
    if (LOOPBACK.test(cloud ?? '') && LOOPBACK.test(snapshots ?? '')) return { api: cloud, snapshots };
    throw new Error(`crossbind: preview's cloud is 'production', 'staging', or one on this machine for a test, as { cloud: 'http://127.0.0.1:8686', snapshots: 'http://127.0.0.1:8687' }, not ${JSON.stringify({ cloud, snapshots })}.`);
}

// The crossbind app's previews of the account it is signed in to: the sign-in in one pass, which returns as a link of
// the app's own scheme or, on Windows and Linux, to the loopback, and the token in the system's store; the account's
// list, the opener and the proxy of a session's origin, with links of the app's scheme and, on a phone, of
// crossbind.dev/open; and what a page asks to use and the files dropped on it, by the page's role, in place of the
// host's page-permissions and page-drops, a project's camera, microphone and location at the app's own question. With
// projects: false, an app without Projects: the sign-in, the token and the compiles alone, with no role of the host's,
// no link of crossbind.dev, no local network and no plain http.
export default function preview({ cloud = 'production', snapshots, projects = true } = {}) {
    const asked = cloudOf(cloud, snapshots);
    if (typeof projects !== 'boolean') {
        throw new Error(`crossbind: preview's projects is true for an app with Projects, as when it is left out, or false for one without them, not ${JSON.stringify(projects)}.`);
    }
    const apple = {
        sources: ['native/apple.mm'],
        frameworks: ['Security', 'AuthenticationServices'],
        ...(projects ? {
            plist: {
                NSAppTransportSecurity: { NSAllowsLocalNetworking: true },
                NSLocalNetworkUsageDescription: 'crossbind Lab connects to your computer over the local network to open your project.',
            },
        } : {}),
    };
    return {
        name: 'preview',
        contract: 13,
        root: import.meta.dirname,
        gives: { 'app:part': {
            ...(projects ? { roles: ['page-permissions', 'page-drops'] } : {}),
            options: ({ app }) => ({ ...asked, version: app.version, ...(projects ? {} : { projects }) }),
            urlSchemes: ['dev.crossbind.app'],
            ...(projects ? { links: ['crossbind.dev/open'] } : {}),
            sources: ['native/preview.cpp', 'native/cloud.cpp', 'native/opener.cpp', 'native/clearing.cpp', 'native/indicator.cpp', 'native/requests.cpp', 'native/consents.cpp', 'native/values.cpp'],
            macos: apple,
            ios: apple,
            windows: { sources: ['native/windows.cpp', 'native/loopback.cpp'], libraries: ['advapi32', 'bcrypt', 'comctl32', 'ws2_32'] },
            linux: { sources: ['native/linux.cpp', 'native/loopback.cpp'], packages: LIBSECRET, libraries: ['secret-1'], depends: ['libsecret-1-0'] },
            android: {
                sources: ['native/android.cpp'],
                java: 'native/android',
                class: 'dev.crossbind.extension.preview.PreviewExtension',
                // A dev server on the network is plain http.
                ...(projects ? { cleartext: true } : {}),
            },
        } },
    };
}
