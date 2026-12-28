import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { readExtensionPages, renderExtensionPagesModule } from '../build-extension-pages.mjs';

const APP_EXTENSION = "export default () => ({ name: 'x', app: { sources: ['native/x.cpp'] } });\n";

function treeOf(t, name, readme, manifest = {}, { isExtension = true, extension = APP_EXTENSION } = {}) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-extension-pages-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const folder = path.join(root, 'extensions', name);
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(
        path.join(folder, 'package.json'),
        JSON.stringify({
            name: `@crossbind/extension-${name}`,
            homepage: `https://example.com/${name}`,
            license: 'MIT',
            crossbind: { category: 'system' },
            ...(isExtension ? { exports: { '.': './index.js' } } : {}),
            ...manifest,
        }),
    );
    fs.writeFileSync(path.join(folder, 'README.md'), readme);
    if (isExtension) fs.writeFileSync(path.join(folder, 'index.js'), extension);
    return root;
}

test("an extension's page is its README: the line under its title, then its sections, with the site's links its own", async (t) => {
    const root = treeOf(
        t,
        'dialog',
        '# @crossbind/extension-dialog\n\nThe dialogs.\n\n## Use\n\n```js\nawait dialog.open();\n```\n\n[The guide](https://crossbind.dev/guide/using-extensions/#replace) shows how.\n',
    );

    assert.deepEqual(await readExtensionPages(root), [
        {
            name: 'dialog',
            package: '@crossbind/extension-dialog',
            homepage: 'https://example.com/dialog',
            license: 'MIT',
            category: 'system',
            keywords: [],
            role: 'app',
            platforms: ['macos', 'ios', 'linux', 'windows', 'android'],
            includedBy: null,
            lede: 'The dialogs.',
            blocks: [
                { type: 'h2', id: 'use', text: 'Use' },
                { type: 'code', file: 'JavaScript', code: 'await dialog.open();' },
                { type: 'p', text: '[The guide](/guide/using-extensions/#replace) shows how.' },
            ],
        },
    ]);
});

test('a README that is not titled with its package, or has no line under its title, stops the build', async (t) => {
    await assert.rejects(readExtensionPages(treeOf(t, 'menu', '# Menu\n\nThe menus.\n')), /opens with no # @crossbind\/extension-menu/);
    await assert.rejects(readExtensionPages(treeOf(t, 'power', '# @crossbind/extension-power\n\n## Use\n')), /has no line under its title/);
});

test('an extension that names no category of the list stops the build, naming the list', async (t) => {
    const readme = '# @crossbind/extension-share\n\nShares.\n';
    await assert.rejects(
        readExtensionPages(treeOf(t, 'share', readme, { crossbind: {} })),
        /names null as its crossbind\.category, which is none of geo, .*, sources/,
    );
    await assert.rejects(
        readExtensionPages(treeOf(t, 'share', readme, { crossbind: { category: 'social' } })),
        /names "social" as its crossbind\.category/,
    );
});

// What /extensions/ says an extension is and where it works: from the extension crossbind loads, never from its words.
const ROLES = [
    [
        'a publisher, for the platforms it sends, desktop for the three',
        "{ publisher: { platform: ['ios', 'desktop'] } }",
        'publisher',
        ['macos', 'ios', 'linux', 'windows'],
    ],
    ['an installer, for its platform', "{ installer: { platform: 'linux' } }", 'installer', ['linux']],
    ['a packager for Linux apps', "{ packager: { from: { linux: ['app'] } } }", 'installer', ['linux']],
    ["an app's, for the platforms its native code names", "{ app: { sources: ['a.cpp'], android: {}, macos: {} } }", 'app', ['macos', 'android']],
    [
        "an app's with shared code alone, for every platform an app has",
        "{ app: { sources: ['a.cpp'] } }",
        'app',
        ['macos', 'ios', 'linux', 'windows', 'android'],
    ],
    [
        "an app's that installs too, for its app's platforms",
        "{ installer: { platform: 'desktop' }, app: { macos: {}, linux: {} } }",
        'app',
        ['macos', 'linux'],
    ],
    ['the host, for every platform an app has', '{ host: () => null }', 'app', ['macos', 'ios', 'linux', 'windows', 'android']],
    ['an integration, at build time', '{ integration: {} }', 'integration', null],
    ['a platform provider, at build time', '{ platform: { machines: { x64: {} } } }', 'integration', null],
    ['an output that packages its own build', "{ outputs: { example: {} }, packager: { from: { linux: ['example'] } } }", 'integration', null],
    ['a Godot export integration, at build time', "{ gives: { 'godot:export': () => ({}) } }", 'integration', null],
    ['a language, at build time', '{ language: {} }', 'language', null],
    ['a package source, at build time', '{ packageSource: {} }', 'source', null],
    ["a source of another's packages, at build time", '{ extensions: () => [], combine: () => ({}) }', 'source', null],
];
for (const [what, gives, role, platforms] of ROLES) {
    test(`an extension that gives ${gives} is ${what}`, async (t) => {
        const root = treeOf(
            t,
            'one',
            '# @crossbind/extension-one\n\nOne.\n',
            {},
            { extension: `export default (options = {}) => ({ name: 'one', ...${gives} });\n` },
        );
        const [page] = await readExtensionPages(root);
        assert.deepEqual({ role: page.role, platforms: page.platforms }, { role, platforms });
    });
}

test('an extension crossbind or the app host depends on comes with it, and one neither does is added', async (t) => {
    const root = treeOf(t, 'dialog', '# @crossbind/extension-dialog\n\nThe dialogs.\n');
    const write = (file, manifest) => {
        fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
        fs.writeFileSync(path.join(root, file), JSON.stringify(manifest));
    };
    write('core/crossbind/package.json', { name: 'crossbind', dependencies: { '@crossbind/extension-vite': '2.0.0' } });
    write('extensions/app/package.json', {
        name: '@crossbind/extension-app',
        private: true,
        dependencies: { '@crossbind/extension-dialog': '2.0.0' },
    });
    assert.equal((await readExtensionPages(root))[0].includedBy, '@crossbind/extension-app');

    write('extensions/app/package.json', { name: '@crossbind/extension-app', private: true, dependencies: {} });
    write('core/crossbind/package.json', { name: 'crossbind', dependencies: { '@crossbind/extension-dialog': '2.0.0' } });
    assert.equal((await readExtensionPages(root))[0].includedBy, 'crossbind');

    write('core/crossbind/package.json', { name: 'crossbind', dependencies: {} });
    assert.equal((await readExtensionPages(root))[0].includedBy, null);
});

test('an extension whose role the site does not know stops the build, naming it', async (t) => {
    const root = treeOf(
        t,
        'odd',
        '# @crossbind/extension-odd\n\nOdd.\n',
        {},
        { extension: "export default () => ({ name: 'odd', doctor: () => [] });\n" },
    );
    await assert.rejects(
        readExtensionPages(root),
        /extensions\/odd\/index\.js gives none of publisher, installer, host, app, integration, language, packageSource/,
    );
});

test('a private extension, which npm has not, has no page', async (t) => {
    assert.deepEqual(await readExtensionPages(treeOf(t, 'preview', '# @crossbind/extension-preview\n\nThe previews.\n', { private: true })), []);
});

test('a package with no index.js, which is no extension, has no page', async (t) => {
    const root = treeOf(t, 'react-native-ios', '# @crossbind/extension-react-native-ios\n\nThe pod.\n', {}, { isExtension: false });
    assert.deepEqual(await readExtensionPages(root), []);
});

test("the repository's published extensions each have a page, which the module holds", async () => {
    const pages = await readExtensionPages();
    const folder = new URL('../../../extensions/', import.meta.url);
    const published = fs
        .readdirSync(folder)
        .filter((name) => fs.existsSync(new URL(`${name}/package.json`, folder)))
        .filter((name) => JSON.parse(fs.readFileSync(new URL(`${name}/package.json`, folder), 'utf8')).crossbind?.category)
        .filter((name) => JSON.parse(fs.readFileSync(new URL(`${name}/package.json`, folder), 'utf8')).private !== true);
    assert.deepEqual(
        pages.map(({ name }) => name),
        published.toSorted((left, right) => left.localeCompare(right, 'en')),
    );
    for (const page of pages)
        assert.ok(
            page.blocks.some((block) => block.type === 'h2'),
            page.name,
        );
    assert.match(renderExtensionPagesModule(pages), /^\/\/ Generated by scripts\/site\/build-extension-pages\.mjs[^\n]*\nexport default \[/);
});
