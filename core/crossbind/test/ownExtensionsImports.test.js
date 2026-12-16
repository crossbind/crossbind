import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import upath from 'upath';
import { describe, expect, test } from 'vitest';
import { appOptionName } from '../src/utils/appOptions.js';

const REPOSITORY = path.join(import.meta.dirname, '..', '..', '..');
const OWN_PACKAGE = '@crossbind/extension-';
const SHARED = '@crossbind/core-store-kit';
const ACCOUNT = '@crossbind/core-account';
// What a package's page.js alone takes of crossbind's, as a page runs it.
const PAGE_API = 'crossbind/runtime/app.js';
// What an app adds to set it, with what it takes in its call: the updater, activities, shortcuts and the stores.
const ADDED = ['activities', 'app-store', 'github', 'google-play', 'microsoft-store', 'shortcuts', 'updater'];
// What a project lists itself: those, the app host, which makes it an app, and as its page imports it, for its native
// module, as a React Native app does, for the packages it declares, as cargo and conan, or for the language it is
// written in, as cpp and rust.
const OPTIONAL = [...ADDED, 'app', 'cargo', 'clipboard', 'conan', 'cpp', 'preview', 'react-native', 'react-native-ios', 'rust'];

const filesIn = (dir) => fs.readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.name !== 'node_modules')
    .flatMap((entry) => (entry.isDirectory() ? filesIn(path.join(dir, entry.name)) : [path.join(dir, entry.name)]));
const extensionsOf = (...folder) => Object.keys(JSON.parse(fs.readFileSync(path.join(REPOSITORY, ...folder, 'package.json'), 'utf8')).dependencies)
    .filter((name) => name.startsWith(OWN_PACKAGE)).map((name) => name.slice(OWN_PACKAGE.length));
// What an app has by having the host, and what every project has by having crossbind.
const own = extensionsOf('extensions', 'app');
const ofTheCore = extensionsOf('core', 'crossbind');
// Another of crossbind's own extensions, as the vite one runs the rollup one's plugin, is no part of crossbind's core.
const isSibling = (specifier, manifest) => Object.keys(manifest.dependencies ?? {}).filter(key => key.startsWith(OWN_PACKAGE)).map(key => key.slice(OWN_PACKAGE.length)).some((name) => specifier === `${OWN_PACKAGE}${name}` || specifier.startsWith(`${OWN_PACKAGE}${name}/`));
// A package of the extensions folder that is an extension; react-native-ios is the React Native extension's iOS pod.
const isExtension = name => isPackageFolder(name) && (ofTheCore.includes(name) || fs.existsSync(upath.join(REPOSITORY, 'extensions', name, 'crossbind.extension.js')));
// A folder of extensions/ that is a package itself: a library family's holds its packages instead.
const isPackageFolder = (name) => fs.existsSync(upath.join(REPOSITORY, 'extensions', name, 'package.json'));

describe("crossbind's own extensions", () => {
    test.each(own)("%s's README names what it reads, the roles it holds, its options and commands, and how to leave it out", async (name) => {
        const dir = path.join(REPOSITORY, 'extensions', name);
        const readme = fs.readFileSync(path.join(dir, 'README.md'), 'utf8');
        const entry = JSON.parse(fs.readFileSync(upath.join(dir, 'package.json'), 'utf8')).exports?.['./crossbind.extension.js'] ?? 'crossbind.extension.js';
        const { default: descriptor } = await import(pathToFileURL(upath.join(dir, entry)).href);
        const extension = descriptor();
        const kebab = (option) => option.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
        const named = [
            ...(extension.reads ?? []).map(appOptionName),
            ...(extension.app ? (extension.holds ?? [name]).map((role) => `\`${role}\``) : []),
            ...Object.keys(extension.publisher?.options ?? {}).map((option) => `--${kebab(option)}`),
            ...Object.keys(extension.commands ?? {}).map((command) => `crossbind app ${command}`),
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
            const entry = JSON.parse(fs.readFileSync(upath.join(dir, 'package.json'), 'utf8')).exports['.'] ?? 'crossbind.extension.js';
            const { default: descriptor } = await import(pathToFileURL(upath.join(dir, entry)).href);
            return descriptor().language ? [name] : [];
        }));
        expect(languages.flat()).toEqual([]);
    });

    test('carry the npm keyword crossbind-extension, as every extension does, those the host brings as well', () => {
        const folders = fs.readdirSync(upath.join(REPOSITORY, 'extensions')).filter(isExtension);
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
    test.each([...own, ...ofTheCore, ...ADDED])("%s uses only the public kit, page and runtime APIs and declared dependencies", (name) => {
        const dir = path.join(REPOSITORY, 'extensions', name);
        const manifest = JSON.parse(fs.readFileSync(upath.join(dir, 'package.json'), 'utf8'));
        const external = Object.keys(manifest.dependencies ?? {}).filter(key => !key.startsWith('@crossbind/') || key === ACCOUNT);
        const outside = filesIn(dir).filter((file) => file.endsWith('.js')).flatMap((file) => [...fs.readFileSync(file, 'utf8')
            .matchAll(/^\s*(?:import|export)\b[^'"=();]*?from\s+['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)/gm)]
            .map((match) => match[1] ?? match[2])
            .filter((specifier) => !specifier.startsWith('node:') && specifier !== SHARED && specifier !== 'crossbind/kit' && !external.includes(specifier) && !isSibling(specifier, manifest) && !(path.basename(file) === 'page.js' && specifier === PAGE_API)
                && !(specifier.startsWith('.') && path.resolve(path.dirname(file), specifier).startsWith(`${dir}${path.sep}`)))
            .map((specifier) => `${path.relative(dir, file)}: ${specifier}`));
        expect(outside).toEqual([]);
    });
});
