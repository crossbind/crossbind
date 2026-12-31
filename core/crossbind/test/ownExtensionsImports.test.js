import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import upath from 'upath';
import { describe, expect, test } from 'vitest';
import { extensionEntry } from '../src/config/extension.js';

const REPOSITORY = path.join(import.meta.dirname, '..', '..', '..');
const OWN_PACKAGE = '@crossbind/extension-';
const SHARED = '@crossbind/core-store-kit';
const ACCOUNT = '@crossbind/core-account';
const PAGE_API = '@crossbind/core-app-page';
// What an app adds to set it, with what it takes in its call: the updater, activities, shortcuts, the snap and the stores.
const ADDED = ['activities', 'app-store', 'github', 'google-play', 'meta-horizon-store', 'microsoft-store', 'shortcuts', 'snap', 'snap-store', 'updater'];
// What a project lists itself: those, the app host, which makes it an app, and as its page imports it, for its native
// module, as a React Native app does, for the packages it declares, as cargo and conan, for the language it is
// written in, as cpp and rust, or for the engine it is made with, as godot.
const MOBILE = Object.keys(JSON.parse(fs.readFileSync(upath.join(REPOSITORY, 'e2e/mobile-services/package.json'), 'utf8')).dependencies)
    .filter(name => name.startsWith(OWN_PACKAGE) && name !== OWN_PACKAGE + 'app').map(name => name.slice(OWN_PACKAGE.length));
const OPTIONAL = [
    ...ADDED, ...MOBILE, 'android-tv', 'app', 'cargo', 'clipboard', 'cocos', 'conan', 'cpp', 'defold', 'fastly', 'figma',
    'freebsd', 'godot', 'harmonyos', 'lambda', 'native-ui', 'obsidian', 'openxr', 'preview', 'quest', 'quickjs', 'raspberry-pi',
    'react-native', 'react-native-ios', 'rust', 'steam-deck', 'tv', 'tvos', 'unity', 'unreal', 'uxp', 'vercel', 'visionos',
    'vscode', 'watchos', 'wear-os', 'web-extension', 'xr',
];

const filesIn = (dir) => fs.readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.name !== 'node_modules')
    .flatMap((entry) => (entry.isDirectory() ? filesIn(path.join(dir, entry.name)) : [path.join(dir, entry.name)]));
const extensionsOf = (...folder) => Object.keys(JSON.parse(fs.readFileSync(path.join(REPOSITORY, ...folder, 'package.json'), 'utf8')).dependencies)
    .filter((name) => name.startsWith(OWN_PACKAGE)).map((name) => name.slice(OWN_PACKAGE.length));
// What an app has by having the host, and what every project has by having crossbind.
const ofTheCore = extensionsOf('core', 'crossbind');
// The app also consumes helpers from platform packages already shipped by the CLI.
const own = extensionsOf('extensions', 'app').filter(name => !ofTheCore.includes(name));
// Another of crossbind's own extensions, as the vite one runs the rollup one's plugin, is no part of crossbind's core.
const isSibling = (specifier, manifest) => Object.keys(manifest.dependencies ?? {}).filter(key => key.startsWith(OWN_PACKAGE)).map(key => key.slice(OWN_PACKAGE.length)).some((name) => specifier === `${OWN_PACKAGE}${name}` || specifier.startsWith(`${OWN_PACKAGE}${name}/`));
// A package of the extensions folder that is an extension; react-native-ios is the React Native extension's iOS pod.
// A folder of extensions/ that is a package itself: a library family's holds its packages instead.
const isPackageFolder = (name) => fs.existsSync(upath.join(REPOSITORY, 'extensions', name, 'package.json'));

describe("crossbind's own extensions", () => {
    test.each(own)("%s uses the current contract and its README explains how to omit it", async (name) => {
        const dir = path.join(REPOSITORY, 'extensions', name);
        const readme = fs.readFileSync(path.join(dir, 'README.md'), 'utf8');
        const entry = extensionEntry(JSON.parse(fs.readFileSync(upath.join(dir, 'package.json'), 'utf8')));
        const { default: descriptor } = await import(pathToFileURL(upath.join(dir, entry)).href);
        const extension = descriptor();
        expect(extension.contract).toEqual(name === 'back' ? 15 : 13);
        const named = [
            `without: ['${name}']`,
        ];
        expect(named.filter((text) => !readme.includes(text))).toEqual([]);
    });

    test("READMEs link to headings their documents have", () => {
        const slug = (heading) => heading.toLowerCase().replace(/[^a-z0-9 -]/g, '').replace(/ /g, '-');
        const headings = (file) => new Set([...fs.readFileSync(path.join(REPOSITORY, 'docs', 'api', file), 'utf8').matchAll(/^#{2,3} (.+)$/gm)].map((match) => slug(match[1])));
        const missing = fs.readdirSync(upath.join(REPOSITORY, 'extensions')).filter(isPackageFolder).flatMap((name) => [...fs.readFileSync(upath.join(REPOSITORY, 'extensions', name, 'README.md'), 'utf8')
            .matchAll(/docs\/api\/([a-z-]+\.md)#([a-z0-9-]+)/g)]
            .filter(([, file, anchor]) => !headings(file).has(anchor))
            .map(([link]) => `${name}: ${link}`));
        expect(missing).toEqual([]);
    });

    test('give no language: a project lists the language it is written in, or a library or cargo brings it', async () => {
        const languages = await Promise.all(ofTheCore.map(async (name) => {
            const dir = upath.join(REPOSITORY, 'extensions', name);
            const entry = extensionEntry(JSON.parse(fs.readFileSync(upath.join(dir, 'package.json'), 'utf8')));
            const { default: descriptor } = await import(pathToFileURL(upath.join(dir, entry)).href);
            return descriptor().language ? [name] : [];
        }));
        expect(languages.flat()).toEqual([]);
    });

    test('carry the npm keyword crossbind-extension, as every extension does, those the host brings as well', () => {
        // The CocoaPods package contains native files only.
        const folders = fs.readdirSync(upath.join(REPOSITORY, 'extensions')).filter(name => isPackageFolder(name) && name !== 'react-native-ios');
        const without = folders.filter((name) => !JSON.parse(fs.readFileSync(path.join(REPOSITORY, 'extensions', name, 'package.json'), 'utf8')).keywords?.includes('crossbind-extension'));
        expect(without).toEqual([]);
    });

    test('are every package of the extensions folder that an app does not list itself', () => {
        const folders = fs.readdirSync(upath.join(REPOSITORY, 'extensions')).filter((name) => isPackageFolder(name) && !OPTIONAL.includes(name));
        expect([...own, ...ofTheCore].toSorted()).toEqual(folders.toSorted());
    });

    test('only app previews and the cloud runner depend on the account client among extensions', () => {
        const clients = fs.readdirSync(upath.join(REPOSITORY, 'extensions')).filter(isPackageFolder)
            .filter(name => JSON.parse(fs.readFileSync(upath.join(REPOSITORY, 'extensions', name, 'package.json'), 'utf8')).dependencies?.[ACCOUNT]);
        expect(clients.sort()).toEqual(['app', 'cloud']);
    });

    // An import holds no = ( ) or ;, so a declaration's text cannot run on to a `from '…'` in a comment below it.
    test.each([...own, ...ofTheCore, ...ADDED, ...MOBILE])("%s uses only the public kit, page and runtime APIs and declared dependencies", (name) => {
        const dir = path.join(REPOSITORY, 'extensions', name);
        const manifest = JSON.parse(fs.readFileSync(upath.join(dir, 'package.json'), 'utf8'));
        const external = Object.keys(manifest.dependencies ?? {}).filter(key => !key.startsWith('@crossbind/') || key === ACCOUNT || key === PAGE_API);
        const outside = filesIn(dir).filter((file) => file.endsWith('.js')).flatMap((file) => [...fs.readFileSync(file, 'utf8')
            .matchAll(/^\s*(?:import|export)\b[^'"=();]*?from\s+['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)/gm)]
            .map((match) => match[1] ?? match[2])
            .filter((specifier) => !specifier.startsWith('node:') && specifier !== SHARED && specifier !== 'crossbind/kit' && !external.includes(specifier)
                && !external.some(key => !key.startsWith('@crossbind/') && specifier.startsWith(key + '/')) && !isSibling(specifier, manifest)
                && !(manifest.dependencies?.['@crossbind/core-mobile'] && ['@crossbind/core-mobile', '@crossbind/core-mobile/page'].includes(specifier))
                && !(specifier.startsWith('.') && path.resolve(path.dirname(file), specifier).startsWith(`${dir}${path.sep}`)))
            .map((specifier) => `${path.relative(dir, file)}: ${specifier}`));
        expect(outside).toEqual([]);
    });
});
