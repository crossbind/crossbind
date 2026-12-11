import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
    BUILD_TOKEN_ENVIRONMENT_VARIABLE,
    createFixtureClients,
    createLiveClients,
    FIXTURE_ENVIRONMENT_VARIABLE,
    renderSnapshotModule,
    resolveSiteRelease,
} from '../release/resolve-site-release.mjs';
import {
    buildPortsCatalog,
    createFixtureRegistryClient,
    createRegistryClient,
    rememberingRegistryClient,
    renderCatalogModule,
} from './build-ports-catalog.mjs';
import { buildCommunityCatalog, renderCommunityModule } from './build-community-catalog.mjs';
import { readExtensionPages, renderExtensionPagesModule } from './build-extension-pages.mjs';
import { buildExtensionsCatalog, renderExtensionsModule } from './build-extensions-catalog.mjs';
import { buildPackagesCatalog, renderPackagesModule } from './build-packages-catalog.mjs';
import { DEMOS_ROOT, MANIFEST_NAME } from './build-example-demos.mjs';
import { buildLibraryExamples, renderLibraryExamplesModule } from './build-library-examples.mjs';
import { siteNativeVersions } from './native-versions.mjs';
import { spawnCommand } from '../lib/command.mjs';
import { parseReleaseNotes, RELEASE_NOTES_DIRECTORY } from '../release/release-lib.mjs';
import { releaseNotesBlocks } from '../release/release-notes-blocks.mjs';
import {
    assertChangelogCurrent,
    CHANGELOG_FILE,
    NOTE_FILE,
    NOTES_DIRECTORY,
    REPOSITORY_ROOT as CHANGELOG_ROOT,
    renderSection,
    sectionHash,
    splitChangelog,
} from '../release/render-changelog.mjs';
import { DEFAULT_LANGUAGE, LANGUAGES } from '../../landing/src/i18n/index.js';

// Everything the site needs from outside its own tree, resolved once per dev/build run:
// the verified release snapshot, and the ports, extensions and packages catalogs with their npm publication
// state. Each is written as a generated module, then vite runs with a one-off token that vite.config.js checks,
// so a bare `vite build` cannot reuse files left behind by an earlier run. One fixture document
// (CROSSBIND_SITE_RELEASE_FIXTURE) feeds both for offline work; such a build is marked and
// refused by the deploy step.

const log = (message) => process.stderr.write(`${message}\n`);

async function loadChannel(configFile) {
    const { default: config } = await import(pathToFileURL(path.resolve(configFile)).href);
    if (!config || typeof config.channel !== 'string') throw new Error(`${configFile} must export { channel }.`);
    return config.channel;
}

function loadFixture(env) {
    const file = env[FIXTURE_ENVIRONMENT_VARIABLE];
    if (!file) return null;
    try {
        return JSON.parse(fs.readFileSync(path.resolve(file), 'utf8'));
    } catch (error) {
        throw new Error(`${FIXTURE_ENVIRONMENT_VARIABLE}=${file} is not a readable JSON fixture: ${error.message}`, { cause: error });
    }
}

// The site's other languages each have a folder of translated notes, releases/crossbind/<code>/<version>.md: the
// English note's frontmatter and body translated, and `translates`, the hash of the section it translates. A note
// becomes a section the way an English one does in CHANGELOG.md, so the two compare block for block
// (landing/test/changelog.test.mjs).
const LANGUAGE_FOLDER = /^[a-z]{2}(?:-[A-Z]{2})?$/;

function readTranslations(versions) {
    const folders = fs
        .readdirSync(NOTES_DIRECTORY, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && LANGUAGE_FOLDER.test(entry.name));
    return folders.flatMap(({ name: code }) =>
        fs
            .readdirSync(path.join(NOTES_DIRECTORY, code))
            .filter((name) => NOTE_FILE.test(name))
            .map((name) => {
                const source = `${RELEASE_NOTES_DIRECTORY}/${code}/${name}`;
                const { metadata, body } = parseReleaseNotes(fs.readFileSync(path.join(NOTES_DIRECTORY, code, name), 'utf8'), source);
                if (`${metadata.version}.md` !== name)
                    throw new Error(`${source}: frontmatter version "${metadata.version}" does not match the file name.`);
                if (!versions.has(metadata.version))
                    throw new Error(`${source} translates ${metadata.version}, which CHANGELOG.md has no section for.`);
                const [section] = splitChangelog(renderSection({ version: metadata.version, summary: metadata.summary, body }));
                return { code, version: metadata.version, translates: metadata.translates ?? null, blocks: releaseNotesBlocks(section.body, source) };
            }),
    );
}

// The changelog page is CHANGELOG.md, converted section by section, and each language's translations of its sections,
// by version, which the language's chunk of the site carries (landing/src/i18n/<code>/index.js). Two checks keep it
// honest: the generated region must match the notes in releases/crossbind/, and every released version's note in the
// tree must be the one published with it, so the page shows what shipped.
function buildChangelog(snapshot) {
    assertChangelogCurrent();
    const english = splitChangelog(fs.readFileSync(CHANGELOG_FILE, 'utf8'));
    const translations = readTranslations(new Set(english.map((section) => section.version)));
    const sections = english.map((section) => ({
        version: section.version,
        hash: sectionHash(section.body),
        blocks: releaseNotesBlocks(section.body, `CHANGELOG.md ${section.version}`),
    }));
    const notesIn = Object.fromEntries(
        [...new Set(translations.map(({ code }) => code))].map((code) => [
            code,
            Object.fromEntries(
                translations.filter((entry) => entry.code === code).map(({ version, translates, blocks }) => [version, { translates, blocks }]),
            ),
        ]),
    );
    if (!sections.some((section) => section.version === snapshot.version)) {
        throw new Error(`CHANGELOG.md has no entry for ${snapshot.version}; add its release note and run pnpm changelog.`);
    }
    for (const entry of snapshot.history) {
        const file = path.join(CHANGELOG_ROOT, entry.releaseNotes.source);
        if (!fs.existsSync(file)) throw new Error(`${entry.releaseNotes.source} shipped with ${entry.version} but is missing from the tree.`);
        const local = releaseNotesBlocks(parseReleaseNotes(fs.readFileSync(file, 'utf8'), entry.releaseNotes.source).body, entry.releaseNotes.source);
        if (JSON.stringify(local) !== JSON.stringify(entry.releaseNotes.blocks)) {
            throw new Error(
                `${entry.releaseNotes.source} differs from the note published with ${entry.version} at ${entry.gitCommit}; the site shows what shipped.`,
            );
        }
    }
    return { sections, notesIn };
}

export async function prepareSite({ channel, outDir, env = process.env }) {
    const fixture = loadFixture(env);
    if (fixture) log(`Resolving the site from fixture ${path.resolve(env[FIXTURE_ENVIRONMENT_VARIABLE])}; this build cannot be deployed.`);
    const clients = fixture ? createFixtureClients(fixture) : createLiveClients();
    const snapshot = await resolveSiteRelease({ channel, ...clients, source: fixture ? 'fixture' : 'live', log });
    const registry = rememberingRegistryClient(fixture ? createFixtureRegistryClient(fixture) : createRegistryClient());
    const catalog = await buildPortsCatalog({ distTag: snapshot.distTag, fixture: fixture ?? undefined, registry, log });
    const extensions = await buildExtensionsCatalog({ distTag: snapshot.distTag, fixture: fixture ?? undefined, registry, log });
    const packages = await buildPackagesCatalog({ distTag: snapshot.distTag, fixture: fixture ?? undefined, registry, log });
    const community = await buildCommunityCatalog({ siteVersion: snapshot.version, fixture: fixture ?? undefined, log });

    const buildToken = crypto.randomUUID();
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'release-snapshot.js'), renderSnapshotModule(snapshot, { buildToken }));
    const { sections, notesIn } = buildChangelog(snapshot);
    fs.writeFileSync(
        path.join(outDir, 'changelog.js'),
        `// Generated by scripts/site/prepare-site.mjs before every site build. Do not edit.\nexport default ${JSON.stringify({ sections }, null, 4)};\n`,
    );
    // Every language the site has gets its module, with no notes yet while it is being added, as its catalog imports it.
    const codes = new Set([...LANGUAGES.map(({ code }) => code).filter((code) => code !== DEFAULT_LANGUAGE), ...Object.keys(notesIn)]);
    for (const code of codes) {
        fs.writeFileSync(
            path.join(outDir, `changelog-${code}.js`),
            `// Generated by scripts/site/prepare-site.mjs before every site build. Do not edit.\nexport default ${JSON.stringify(notesIn[code] ?? {}, null, 4)};\n`,
        );
    }
    // /license/ shows the repository's LICENSE as it is, so the page cannot drift from it.
    fs.writeFileSync(
        path.join(outDir, 'license.js'),
        `// Generated by scripts/site/prepare-site.mjs before every site build. Do not edit.\nexport default ${JSON.stringify(fs.readFileSync(path.join(CHANGELOG_ROOT, 'LICENSE'), 'utf8'))};\n`,
    );
    fs.writeFileSync(path.join(outDir, 'ports-catalog.js'), renderCatalogModule(catalog));
    fs.writeFileSync(path.join(outDir, 'extensions-catalog.js'), renderExtensionsModule(extensions));
    fs.writeFileSync(path.join(outDir, 'packages-catalog.js'), renderPackagesModule(packages));
    fs.writeFileSync(path.join(outDir, 'extension-pages.js'), renderExtensionPagesModule(await readExtensionPages()));
    fs.writeFileSync(path.join(outDir, 'community-catalog.js'), renderCommunityModule(community));
    // Live demos are built separately (build-example-demos.mjs); the page shows the ones present.
    const manifestFile = path.join(DEMOS_ROOT, MANIFEST_NAME);
    const demos = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, 'utf8')) : { builtAt: null, distTag: null, demos: [] };
    const missing = demos.demos.filter((demo) => !fs.existsSync(path.join(DEMOS_ROOT, demo.id, 'index.html')));
    if (missing.length)
        throw new Error(`demos.json lists ${missing.map((demo) => demo.id).join(', ')} but the files are missing; rerun the demo build.`);
    fs.writeFileSync(
        path.join(outDir, 'example-demos.js'),
        `// Generated by scripts/site/prepare-site.mjs before every site build. Do not edit.\nexport default ${JSON.stringify(demos, null, 4)};\n`,
    );
    // The usage examples are source, not build output: the pages show them whether or not the
    // library modules were built, and run them only where the module is.
    const libraries = await buildLibraryExamples({ nativeVersions: siteNativeVersions(demos) });
    fs.writeFileSync(path.join(outDir, 'library-examples.js'), renderLibraryExamplesModule(libraries));
    const exampleCount = Object.values(libraries).reduce((total, library) => total + library.examples.length, 0);
    log(
        `Prepared ${outDir}: crossbind@${snapshot.version} (${snapshot.channel}, ${snapshot.source}, ${snapshot.gitCommit}), ` +
            `${sections.length} changelog entries (${snapshot.history.length} verified), ${catalog.ports.length} port families, ${demos.demos.length} live demos, ` +
            `${exampleCount} usage examples.`,
    );
    return { snapshot, catalog, buildToken };
}

function runWithToken(command, token) {
    return new Promise((resolve, reject) => {
        const child = spawnCommand(command[0], command.slice(1), {
            stdio: 'inherit',
            env: { ...process.env, [BUILD_TOKEN_ENVIRONMENT_VARIABLE]: token },
        });
        child.on('error', reject);
        child.on('exit', (code, signal) => resolve(signal ? 1 : (code ?? 1)));
    });
}

async function main(argv) {
    const separator = argv.indexOf('--');
    const options = separator === -1 ? argv : argv.slice(0, separator);
    const command = separator === -1 ? [] : argv.slice(separator + 1);
    const valueOf = (flag) => {
        const index = options.indexOf(flag);
        return index === -1 ? undefined : options[index + 1];
    };
    const configFile = valueOf('--config');
    if (!configFile) throw new Error('Pass --config <release.config.js>.');
    const outDir = path.resolve(valueOf('--out-dir') ?? 'generated');
    const { buildToken } = await prepareSite({ channel: await loadChannel(configFile), outDir });
    return command.length ? runWithToken(command, buildToken) : 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    main(process.argv.slice(2))
        .then((code) => process.exit(code))
        .catch((error) => {
            process.stderr.write(`${error.message}\n`);
            process.exit(1);
        });
}
