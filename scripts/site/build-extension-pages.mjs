import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { CATEGORY_IDS } from '../../landing/src/extensions/categories.js';
import { releaseNotesBlocks } from '../release/release-notes-blocks.mjs';
import { REPOSITORY_ROOT } from './build-ports-catalog.mjs';

// The site's page of each app extension, from its README, as the release notes are made: the line under its title is
// the page's lede and the rest its blocks, so that the site says what the package says. A link to the site itself
// becomes one of the site's own. A private package, which npm has not, has no page, as it is in no catalog, and neither
// has an internal tool without a catalog category. Each names its heading on /extensions/ as its
// crossbind.category. /extensions/ says what each is and where it works, as its descriptor gives it.

const SITE_LINK = /\]\(https:\/\/crossbind\.dev\//g;
// A code block's language, as the site's blocks name what a block holds.
const LANGUAGES = { sh: 'shell', js: 'JavaScript' };

// The platforms an app has, and desktop's three, as core's extensionSteps.js names them.
const APP_PLATFORMS = ['macos', 'ios', 'linux', 'windows', 'android'];
const DESKTOP_PLATFORMS = ['macos', 'linux', 'windows'];
const ROLE_KEYS = ['publisher', 'installer', 'host', 'app', 'integration', 'language', 'packageSource', 'platform', 'outputs', 'packager'];

const inOrder = (names) => APP_PLATFORMS.filter((platform) => names.includes(platform));
const shipsTo = (platform) => inOrder([platform].flat().flatMap((one) => (one === 'desktop' ? DESKTOP_PLATFORMS : [one])));

// What an extension is to the reader and the app platforms it works on, or null for one that works at build time: an
// app's on those its native code names, every one for code they share; a sender's and an installer's on those it names.
function roleOf(extension, file) {
    const takes = extension.publisher?.takes;
    if (takes) return { role: 'publisher', platforms: takes.any ? DESKTOP_PLATFORMS : inOrder(Object.keys(takes)) };
    if (extension.publisher) return { role: 'publisher', platforms: shipsTo(extension.publisher.platform) };
    if (extension.host) return { role: 'app', platforms: APP_PLATFORMS };
    const part = extension.gives?.['app:part'] ?? extension.app;
    if (part) {
        const own = inOrder(Object.keys(part));
        return { role: 'app', platforms: own.length ? own : APP_PLATFORMS };
    }
    // An output can package its own build, as a serverless function does.
    if (extension.platform || extension.outputs) return { role: 'integration', platforms: null };
    if (extension.packager) return { role: 'installer', platforms: inOrder(Object.keys(extension.packager.from)) };
    if (extension.installer) return { role: 'installer', platforms: shipsTo(extension.installer.platform) };
    if (extension.integration || extension.gives?.['godot:export']) return { role: 'integration', platforms: null };
    if (extension.language) return { role: 'language', platforms: null };
    if (extension.packageSource || extension.combine) return { role: 'source', platforms: null };
    throw new Error(`${file} gives none of ${ROLE_KEYS.join(', ')}, by which /extensions/ says what it is.`);
}

// What a project has without adding: crossbind's dependencies, and the app host's, which every app has.
const BRINGERS = ['core/crossbind/package.json', 'extensions/app/package.json'];

function bringersIn(root) {
    return BRINGERS.map((file) => path.join(root, file))
        .filter((file) => fs.existsSync(file))
        .map((file) => JSON.parse(fs.readFileSync(file, 'utf8')))
        .map((manifest) => ({ name: manifest.name, dependencies: Object.keys(manifest.dependencies ?? {}) }));
}

// Give each factory the options it needs to describe its role, without building a project or loading its SDK.
const examples = {
    activities: { types: ['com.example.edit'] },
    shortcuts: { items: [{ type: 'new', title: 'New' }] },
    'android-tv': { id: 'org.example.tv', cpp: ['bridge.cpp'] },
    'wear-os': { id: 'org.example.wear', cpp: ['bridge.cpp'] },
};

async function extensionIn(root, name) {
    const manifest = JSON.parse(fs.readFileSync(path.join(root, 'extensions', name, 'package.json'), 'utf8'));
    const entry = manifest.exports?.['.'];
    const main = typeof entry === 'string' ? entry : (entry?.node ?? entry?.default);
    const file = path.join('extensions', name, main);
    const { default: extension } = await import(pathToFileURL(path.join(root, file)).href);
    return roleOf(typeof extension === 'function' ? extension(examples[name]) : extension, file);
}

export async function readExtensionPages(root = REPOSITORY_ROOT) {
    const folder = path.join(root, 'extensions');
    const pages = fs
        .readdirSync(folder, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(folder, entry.name, 'package.json')))
        .map((entry) => ({ entry, manifest: JSON.parse(fs.readFileSync(path.join(folder, entry.name, 'package.json'), 'utf8')) }))
        .filter(({ manifest }) => manifest.private !== true && manifest.exports?.['.'] && manifest.crossbind)
        .map(({ entry, manifest }) => {
            const category = manifest.crossbind?.category;
            if (!CATEGORY_IDS.includes(category)) {
                throw new Error(
                    `extensions/${entry.name}/package.json names ${JSON.stringify(category ?? null)} as its crossbind.category, which is none of ${CATEGORY_IDS.join(', ')}.`,
                );
            }
            const file = `extensions/${entry.name}/README.md`;
            const [title, ...lines] = fs.readFileSync(path.join(root, file), 'utf8').replace(SITE_LINK, '](/').split('\n');
            if (title !== `# ${manifest.name}`) throw new Error(`${file} opens with no # ${manifest.name}, the title of its page.`);
            const blocks = releaseNotesBlocks(lines.join('\n'), file).map((block) =>
                block.type === 'code' ? { ...block, file: LANGUAGES[block.file] ?? block.file } : block,
            );
            const [lede, ...rest] = blocks;
            if (lede?.type !== 'p') throw new Error(`${file} has no line under its title, which its page opens with.`);
            return {
                name: entry.name,
                package: manifest.name,
                homepage: manifest.homepage,
                license: manifest.license,
                keywords: manifest.keywords ?? [],
                category,
                lede: lede.text,
                blocks: rest,
            };
        })
        .sort((left, right) => left.name.localeCompare(right.name, 'en'));
    const bringers = bringersIn(root);
    return Promise.all(
        pages.map(async ({ blocks, lede, ...page }) => ({
            ...page,
            ...(await extensionIn(root, page.name)),
            includedBy: bringers.find(({ dependencies }) => dependencies.includes(page.package))?.name ?? null,
            lede,
            blocks,
        })),
    );
}

export function renderExtensionPagesModule(pages) {
    return `// Generated by scripts/site/build-extension-pages.mjs before every site build. Do not edit.\nexport default ${JSON.stringify(pages, null, 4)};\n`;
}
