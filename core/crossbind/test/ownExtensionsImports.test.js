import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import upath from 'upath';
import { describe, expect, test, vi } from 'vitest';

const REPOSITORY = path.join(import.meta.dirname, '..', '..', '..');
const OWN_PACKAGE = '@crossbind/extension-';
const SHARED = '@crossbind/core-store-kit';
// What a package's page.js alone takes of crossbind's, as a page runs it.
const PAGE_API = 'crossbind/app/core';
// What an app lists itself: as its page imports it, or for its native module, as a React Native app does.
const OPTIONAL = ['clipboard', 'preview', 'react-native', 'react-native-ios'];

const filesIn = (dir) => fs.readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.name !== 'node_modules')
    .flatMap((entry) => (entry.isDirectory() ? filesIn(path.join(dir, entry.name)) : [path.join(dir, entry.name)]));
const extensionsOf = (...folder) => Object.keys(JSON.parse(fs.readFileSync(path.join(REPOSITORY, ...folder, 'package.json'), 'utf8')).dependencies)
    .filter((name) => name.startsWith(OWN_PACKAGE)).map((name) => name.slice(OWN_PACKAGE.length));
// What an app has by having the host, and what every project has by having crossbind.
const own = extensionsOf('core', 'app-host');
const ofTheCore = extensionsOf('core', 'crossbind');
// Another of crossbind's own extensions, as the vite one runs the rollup one's plugin, is no part of crossbind's core.
const isSibling = (specifier) => ofTheCore.some((name) => specifier === `${OWN_PACKAGE}${name}` || specifier.startsWith(`${OWN_PACKAGE}${name}/`));
// A package of the extensions folder that is an extension; react-native-ios is the React Native extension's iOS pod.
const isExtension = (name) => fs.existsSync(upath.join(REPOSITORY, 'extensions', name, 'crossbind.extension.js'));

describe("crossbind's own extensions", () => {
    test.each(own)("%s's README names what it reads, the roles it holds, its options and commands, and how to leave it out", async (name) => {
        const dir = path.join(REPOSITORY, 'extensions', name);
        const readme = fs.readFileSync(path.join(dir, 'README.md'), 'utf8');
        const { default: descriptor } = await import(pathToFileURL(path.join(dir, 'crossbind.extension.js')).href);
        const extension = descriptor();
        const kebab = (option) => option.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
        const named = [
            ...(extension.reads ?? []).map((option) => `app.${option}`),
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
        const missing = fs.readdirSync(path.join(REPOSITORY, 'extensions')).flatMap((name) => [...fs.readFileSync(path.join(REPOSITORY, 'extensions', name, 'README.md'), 'utf8')
            .matchAll(/docs\/api\/([a-z-]+\.md)#([a-z0-9-]+)/g)]
            .filter(([, file, anchor]) => !headings(file).has(anchor))
            .map(([link]) => `${name}: ${link}`));
        expect(missing).toEqual([]);
    });

    // The tests ask Rust's copy they import (languages.setup.js); crossbind itself reads its own extensions with require.
    test('give the languages crossbind binds, as crossbind reads them: Rust\'s', async () => {
        const { languagesOfCrossbind } = await vi.importActual('../src/utils/crossbindExtensions.js');
        expect(languagesOfCrossbind().map(({ name, files, schemes }) => ({ name, files, schemes }))).toEqual([{ name: 'rust', files: ['rs'], schemes: ['cargo'] }]);
    });

    test('carry the npm keyword crossbind-extension, as every extension does, those the host brings as well', () => {
        const folders = fs.readdirSync(upath.join(REPOSITORY, 'extensions')).filter(isExtension);
        const without = folders.filter((name) => !JSON.parse(fs.readFileSync(path.join(REPOSITORY, 'extensions', name, 'package.json'), 'utf8')).keywords?.includes('crossbind-extension'));
        expect(without).toEqual([]);
    });

    test('are every package of the extensions folder that an app does not list itself', () => {
        const folders = fs.readdirSync(path.join(REPOSITORY, 'extensions')).filter((name) => !OPTIONAL.includes(name));
        expect([...own, ...ofTheCore].toSorted()).toEqual(folders.toSorted());
    });

    // An import holds no = ( ) or ;, so a declaration's text cannot run on to a `from '…'` in a comment below it.
    test.each([...own, ...ofTheCore])("%s imports nothing of crossbind's but in its page.js, as an extension's package does not: what it uses comes through the api", (name) => {
        const dir = path.join(REPOSITORY, 'extensions', name);
        const outside = filesIn(dir).filter((file) => file.endsWith('.js')).flatMap((file) => [...fs.readFileSync(file, 'utf8')
            .matchAll(/^\s*(?:import|export)\b[^'"=();]*?from\s+['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)/gm)]
            .map((match) => match[1] ?? match[2])
            .filter((specifier) => !specifier.startsWith('node:') && specifier !== SHARED && !isSibling(specifier) && !(path.basename(file) === 'page.js' && specifier === PAGE_API)
                && !(specifier.startsWith('.') && path.resolve(path.dirname(file), specifier).startsWith(`${dir}${path.sep}`)))
            .map((specifier) => `${path.relative(dir, file)}: ${specifier}`));
        expect(outside).toEqual([]);
    });
});
