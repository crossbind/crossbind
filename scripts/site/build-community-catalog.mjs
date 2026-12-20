import fs from 'node:fs';
import path from 'node:path';
import semver from 'semver';
import { CATEGORY_IDS, OTHER } from '../../landing/src/extensions/categories.js';
import { listFamilies, portName } from '../lib/ports.js';
import { mapWithConcurrency, REGISTRY_CONCURRENCY, REGISTRY_TIMEOUT_MS, REGISTRY_URL, REPOSITORY_ROOT } from './build-ports-catalog.mjs';

// The community's rows of /extensions/, read from npm at every deploy: the packages npm's search finds by the keyword,
// npm's metadata alone. No third party's code runs and no README renders. A package is listed when its latest version
// takes crossbind as a peer, and hidden when npm marks it deprecated or the repository's blocklist names it. Its category
// is the one its package.json names, or Other; its marks are Community, Provenance where npm holds an attestation, and
// Outdated where its crossbind range takes neither the site's version nor the stable one it leads to.

export const KEYWORD = 'crossbind-extension';
export const BLOCKLIST_FILE = path.join(REPOSITORY_ROOT, 'scripts', 'site', 'community-blocklist.json');
const SEARCH_PAGE = 250;
const SUMMARY_LIMIT = 160;
const OWN_SCOPE = '@crossbind/';

export function createCommunityClient({ fetchImplementation = fetch, registry = REGISTRY_URL, timeoutMs = REGISTRY_TIMEOUT_MS } = {}) {
    const get = async (url, what) => {
        const response = await fetchImplementation(url, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(timeoutMs) });
        if (response.status === 404) return null;
        if (!response.ok) throw new Error(`npm registry answered HTTP ${response.status} for ${what}.`);
        return response.json();
    };
    return {
        async search(keyword) {
            const names = [];
            for (let from = 0; ; from += SEARCH_PAGE) {
                const body = await get(
                    `${registry}/-/v1/search?text=keywords:${encodeURIComponent(keyword)}&size=${SEARCH_PAGE}&from=${from}`,
                    `the search for ${keyword}`,
                );
                const objects = body?.objects ?? [];
                names.push(...objects.map((object) => object.package.name));
                if (objects.length < SEARCH_PAGE || names.length >= (body.total ?? 0)) return names;
            }
        },
        packument: (name) => get(`${registry}/${name.replaceAll('/', '%2f')}`, name),
        latest: (name) => get(`${registry}/${name.replaceAll('/', '%2f')}/latest`, `${name}@latest`),
    };
}

// The same answers from the release fixture (npm.search[keyword], npm.packages[name]), so CI builds the site offline.
export function createFixtureCommunityClient(fixture) {
    const npm = fixture?.npm ?? {};
    const entryOf = (name) => npm.packages?.[name] ?? null;
    return {
        search: async (keyword) => npm.search?.[keyword] ?? [],
        packument: async (name) => (entryOf(name) ? { 'dist-tags': entryOf(name).distTags ?? {}, versions: entryOf(name).versions ?? {} } : null),
        latest: async (name) => entryOf(name)?.versions?.[entryOf(name)?.distTags?.latest] ?? null,
    };
}

// A repository's page as https, from what package.json gives: a URL, git+https://, or github:owner/repo. Anything else
// is no link.
export function repositoryUrl(repository) {
    const given = typeof repository === 'string' ? repository : repository?.url;
    const raw = typeof given === 'string' ? given.trim() : '';
    if (!raw) return null;
    const github = raw.match(/^github:([\w.-]+\/[\w.-]+?)(?:\.git)?$/);
    const candidate = github ? `https://github.com/${github[1]}` : raw.replace(/^git\+https:\/\//, 'https://').replace(/\.git$/, '');
    try {
        const url = new URL(candidate);
        if (url.protocol !== 'https:' || url.username || url.password) return null;
        return url.href.replace(/\/$/, '');
    } catch {
        return null;
    }
}

// Whether a crossbind range takes the site's version, a prerelease included, or the stable version it leads to:
// 2.0.0-rc.1 counts as 2.0.0 for a range that waits for it.
export function isCompatible(range, siteVersion) {
    if (typeof range !== 'string' || !semver.validRange(range)) return false;
    if (semver.satisfies(siteVersion, range, { includePrerelease: true })) return true;
    const stable = semver.coerce(siteVersion)?.version;
    return Boolean(stable && semver.satisfies(stable, range));
}

// A description as one plain line, cut where it runs long.
function summaryOf(description) {
    const text =
        typeof description === 'string'
            ? description
                  .replace(/\p{Cc}+/gu, ' ')
                  .replace(/\s+/g, ' ')
                  .trim()
            : '';
    return text.length > SUMMARY_LIMIT ? `${text.slice(0, SUMMARY_LIMIT - 1).trimEnd()}…` : text;
}

// A package's row, or why it has none.
export function communityRow(name, packument, { siteVersion, blocklist = [] }) {
    if (blocklist.includes(name)) return { skipped: 'blocklisted' };
    const version = packument?.['dist-tags']?.latest;
    const manifest = packument?.versions?.[version];
    if (!manifest) return { skipped: 'no latest version' };
    if (manifest.deprecated) return { skipped: 'deprecated' };
    const range = manifest.peerDependencies?.crossbind;
    if (typeof range !== 'string') return { skipped: 'no crossbind peer' };
    const category = CATEGORY_IDS.includes(manifest.crossbind?.category) ? manifest.crossbind.category : OTHER.id;
    const repository = repositoryUrl(manifest.repository);
    const marks = [
        'community',
        ...(manifest.dist?.attestations?.provenance ? ['provenance'] : []),
        ...(isCompatible(range, siteVersion) ? [] : ['outdated']),
    ];
    return {
        row: {
            kind: 'community',
            verbatim: true,
            id: name,
            category,
            name,
            summary: summaryOf(manifest.description),
            keywords: Array.isArray(manifest.keywords)
                ? manifest.keywords.slice(0, 32).filter((word) => typeof word === 'string' && word.length <= 64)
                : [],
            href: `https://www.npmjs.com/package/${name}`,
            links: repository ? [{ type: 'repository', href: repository }] : [],
            marks,
            range,
        },
    };
}

// The repository's packages npm could list by the keyword: every published extension and every library family.
export function ownPackages(root = REPOSITORY_ROOT) {
    const folder = path.join(root, 'extensions');
    const extensions = fs
        .readdirSync(folder, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(folder, entry.name, 'package.json')))
        .map((entry) => JSON.parse(fs.readFileSync(path.join(folder, entry.name, 'package.json'), 'utf8')))
        .filter((manifest) => manifest.private !== true && (manifest.keywords?.includes('crossbind-extension') || manifest.crossbind?.category))
        .map((manifest) => manifest.name);
    return [...extensions, ...listFamilies(root).map((family) => portName(family))].sort();
}

export function readBlocklist(file = BLOCKLIST_FILE) {
    const list = JSON.parse(fs.readFileSync(file, 'utf8')).packages;
    if (!Array.isArray(list) || list.some((name) => typeof name !== 'string'))
        throw new Error(`${file} has no list of package names under "packages".`);
    return list;
}

export async function buildCommunityCatalog({
    siteVersion,
    fixture,
    client,
    root = REPOSITORY_ROOT,
    blocklist = readBlocklist(),
    log = () => {},
} = {}) {
    if (!siteVersion) throw new Error("The site's crossbind version is required to mark outdated packages.");
    const npm = client ?? (fixture ? createFixtureCommunityClient(fixture) : createCommunityClient());
    const found = [...new Set(await npm.search(KEYWORD))];
    // npm's search answered, but without ours whose latest carries the keyword: what it found cannot be trusted.
    const missing = (
        await mapWithConcurrency(ownPackages(root), REGISTRY_CONCURRENCY, async (name) =>
            (await npm.latest(name))?.keywords?.includes(KEYWORD) && !found.includes(name) ? name : null,
        )
    ).filter(Boolean);
    if (missing.length)
        throw new Error(
            `npm's search for ${KEYWORD} lists none of ${missing.join(', ')}, whose latest versions carry it; the community's rows would be wrong.`,
        );
    const others = found.filter((name) => !name.startsWith(OWN_SCOPE));
    const answers = await mapWithConcurrency(others, REGISTRY_CONCURRENCY, async (name) => ({
        name,
        ...communityRow(name, await npm.packument(name), { siteVersion, blocklist }),
    }));
    for (const { name, skipped } of answers) if (skipped) log(`${name}: not listed, ${skipped}`);
    const rows = answers
        .filter(({ row }) => row)
        .map(({ row }) => row)
        .sort((left, right) => left.name.localeCompare(right.name, 'en'));
    return { schemaVersion: 1, source: fixture ? 'fixture' : 'live', siteVersion, rows };
}

export function renderCommunityModule(catalog) {
    return `// Generated by scripts/site/build-community-catalog.mjs before every site build. Do not edit.\nexport default ${JSON.stringify(catalog, null, 4)};\n`;
}
