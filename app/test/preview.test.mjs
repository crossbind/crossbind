import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import preview from '@crossbind/extension-preview';
import { preview as page } from '@crossbind/extension-preview/page';
import { ACCOUNT_FUNCTIONS, PROJECTS_FUNCTIONS } from '../e2e/functions.js';

const ROOT = dirname(fileURLToPath(import.meta.resolve('@crossbind/extension-preview')));
const PRODUCTION = { api: 'https://api.crossbind.dev', snapshots: 'https://snapshots.crossbind.run' };
const STAGING = { api: 'https://api-staging.crossbind.dev', snapshots: 'https://snapshots-staging.crossbind.run' };
const LOOPBACK = { cloud: 'http://127.0.0.1:8686', snapshots: 'http://127.0.0.1:8687' };
const ON_THIS_MACHINE = { api: LOOPBACK.cloud, snapshots: LOOPBACK.snapshots };

test('only explicit VR selection changes the opening, and it is not kept for the next one', async context => {
    const calls = [];
    globalThis.__crossbind_page_api = { app: (name, options) => calls.push([name, options]) };
    context.after(() => { delete globalThis.__crossbind_page_api; });
    await page.open('first');
    await page.open('next', { immersive: true });
    await page.open('next', { immersive: false });
    await page.open('last');
    for (const immersive of [1, 'true', null, {}, []]) {
        await assert.rejects(page.open('invalid', { immersive }), TypeError);
    }
    assert.deepEqual(calls, [
        ['preview.open', { session: 'first' }],
        ['preview.open', { session: 'next', immersive: true }],
        ['preview.open', { session: 'next' }],
        ['preview.open', { session: 'last' }],
    ]);
});

// The extension as a build takes it, with what its fromApp gives an app of version 1.0.0 in the function's place.
function declared(options) {
    const extension = preview(options);
    const { options: values, roles, ...app } = extension.gives['app:part'];
    return {
        name: extension.name, contract: extension.contract, root: extension.root, app,
        ...(roles ? { replaces: roles } : {}),
        fromApp: values({ app: { version: '1.0.0' } }),
    };
}
const without = (object, ...keys) => Object.fromEntries(Object.entries(object).filter(([key]) => !keys.includes(key)));

// What the extension declared before a build without Projects, written out: what one with them declares still.
const APPLE = {
    sources: ['native/apple.mm'],
    frameworks: ['Security', 'AuthenticationServices'],
    plist: {
        NSAppTransportSecurity: { NSAllowsLocalNetworking: true },
        NSLocalNetworkUsageDescription: 'crossbind Lab connects to your computer over the local network to open your project.',
    },
};
const withProjects = (cloud) => ({
    name: 'preview',
    contract: 15,
    root: ROOT,
    replaces: ['page-permissions', 'page-drops'],
    fromApp: { ...cloud, version: '1.0.0' },
    app: {
        urlSchemes: ['dev.crossbind.lab'],
        links: ['crossbind.dev/open', 'crossbind.dev/tv'],
        sources: ['native/preview.cpp', 'native/cloud.cpp', 'native/codes.cpp', 'native/opener.cpp', 'native/clearing.cpp', 'native/indicator.cpp', 'native/requests.cpp', 'native/consents.cpp', 'native/values.cpp', 'native/words.cpp'],
        macos: APPLE,
        ios: APPLE,
        windows: { sources: ['native/windows.cpp', 'native/loopback.cpp'], libraries: ['advapi32', 'bcrypt', 'comctl32', 'ws2_32'] },
        linux: {
            sources: ['native/linux.cpp', 'native/loopback.cpp', 'native/snap.cpp'],
            packages: [
                'amd64 libsecret-1-dev_0.20.5-2_amd64.deb eeecfa21bbc8f8e06ccbdaab98a50afb633f174e489399c41c409277c9be8765',
                'amd64 libsecret-1-0_0.20.5-2_amd64.deb 60bd53073b4d76ce67f2990eaf1e9b9c5279349a17d7a2bae0c2f9976f4ce58a',
                'arm64 libsecret-1-dev_0.20.5-2_arm64.deb 00794b363a53dda4440717d41fbee7cfb5a92e81e042b7b2a170e5c538bd91a8',
                'arm64 libsecret-1-0_0.20.5-2_arm64.deb a75bc5ca651822881b98d78ced2854baa7e37dde85c6135203d10d96b6f4774c',
            ],
            libraries: ['secret-1'],
            depends: ['libsecret-1-0'],
        },
        android: {
            sources: ['native/android.cpp'], java: 'native/android', class: 'dev.crossbind.extension.preview.PreviewExtension', cleartext: true,
        },
    },
});
// Without Projects: no role of the host's, no link, no key of an Apple app's Info.plist and no plain http, and
// projects: false among its options; the app's scheme, which the sign-in returns by, its sources and the rest as they are.
function withoutProjects(cloud) {
    const main = withProjects(cloud);
    const apple = without(APPLE, 'plist');
    return {
        ...without(main, 'replaces'),
        fromApp: { ...main.fromApp, projects: false },
        app: {
            ...without(main.app, 'links'), macos: apple, ios: apple, android: without(main.app.android, 'cleartext'),
        },
    };
}

test('with Projects, left out or true, the extension declares what it declared before a build without them, to the member', () => {
    for (const [options, cloud] of [[undefined, PRODUCTION], [{ projects: true }, PRODUCTION], [{ cloud: 'staging' }, STAGING], [LOOPBACK, ON_THIS_MACHINE], [{ ...LOOPBACK, projects: true }, ON_THIS_MACHINE]]) {
        assert.deepEqual(declared(options), withProjects(cloud), JSON.stringify(options));
    }
});

test("without Projects the extension takes no role, declares the app's scheme but no link, local network or plain http, and gives its native code projects: false", () => {
    for (const [options, cloud] of [[{ projects: false }, PRODUCTION], [{ cloud: 'staging', projects: false }, STAGING], [{ ...LOOPBACK, projects: false }, ON_THIS_MACHINE]]) {
        assert.deepEqual(declared(options), withoutProjects(cloud), JSON.stringify(options));
    }
});

test('the text of the local network is the one given, in each language', () => {
    const { app } = declared({ localNetwork: { en: 'To open your project.', tr: 'Projenizi açmak için.' } });
    for (const { plist, localizedPlist } of [app.macos, app.ios]) {
        assert.equal(plist.NSLocalNetworkUsageDescription, 'To open your project.');
        assert.deepEqual(localizedPlist, { tr: { NSLocalNetworkUsageDescription: 'Projenizi açmak için.' } });
    }
    assert.throws(() => preview({ localNetwork: { tr: 'Projenizi açmak için.' } }), /^Error: crossbind: preview's localNetwork is the text the system shows/);
});

test('a projects that is no boolean is refused', () => {
    for (const projects of ['off', 'false', 0, 1, null, {}]) {
        assert.throws(() => preview({ projects }), /^Error: crossbind: preview's projects is true for an app with Projects, as when it is left out, or false for one without them, not /, JSON.stringify(projects));
    }
});

test("each function the extension's native sources register is the account's or Projects', on one list alone, and the lists name no other", () => {
    const registered = [];
    for (const name of readdirSync(join(ROOT, 'native')).filter((file) => /\.(cpp|mm|h)$/.test(file))) {
        const text = readFileSync(join(ROOT, 'native', name), 'utf8');
        for (const [, argument] of text.matchAll(/(?:\.|->)function\(\s*([^,]+?)\s*,/g)) {
            const literal = /^"([^"]+)"$/.exec(argument);
            assert.ok(literal, `native/${name} registers a function named ${argument}, which this test does not read`);
            registered.push(literal[1]);
        }
    }
    for (const name of registered) {
        const lists = [ACCOUNT_FUNCTIONS, PROJECTS_FUNCTIONS].filter((list) => list.includes(name)).length;
        assert.equal(lists, 1, `${name} is on ${lists} of the account's and Projects' lists`);
    }
    assert.deepEqual([...registered].sort(), [...ACCOUNT_FUNCTIONS, ...PROJECTS_FUNCTIONS].sort());
    assert.equal(ACCOUNT_FUNCTIONS.length, 10);
    assert.equal(PROJECTS_FUNCTIONS.length, 10);
});
