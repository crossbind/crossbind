import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import {
    buildCommunityCatalog,
    communityRow,
    createCommunityClient,
    isCompatible,
    KEYWORD,
    ownPackages,
    readBlocklist,
    repositoryUrl,
} from '../build-community-catalog.mjs';

const FIXTURE = JSON.parse(fs.readFileSync(new URL('../../release/test/fixtures/site-release/beta.json', import.meta.url), 'utf8'));

const packumentOf = (manifest, version = '1.0.0') => ({
    'dist-tags': { latest: version },
    versions: { [version]: { name: 'crossbind-extension-x', version, ...manifest } },
});
const peer = { peerDependencies: { crossbind: '^2.0.0-beta.83' } };

// A client that answers from tables, as npm would.
function clientOf({ found = [], packuments = {}, latest = {} } = {}) {
    return {
        search: async (keyword) => (keyword === KEYWORD ? found : []),
        packument: async (name) => packuments[name] ?? null,
        latest: async (name) => latest[name] ?? null,
    };
}

test('a range is compatible when it takes the site version with its prereleases, or the stable release it leads to', () => {
    assert.equal(isCompatible('^2.0.0-beta.83', '2.0.0-rc.1'), true);
    assert.equal(isCompatible('^2.0.0', '2.0.0-rc.1'), true);
    assert.equal(isCompatible('^2.0.0-beta.83', '2.0.0'), true);
    assert.equal(isCompatible('^2.0.0', '2.1.0-rc.1'), true);
    assert.equal(isCompatible('^1.4.0', '2.0.0-rc.1'), false);
    assert.equal(isCompatible('>=3.0.0', '2.0.0'), false);
    assert.equal(isCompatible('not a range', '2.0.0'), false);
});

test('a repository becomes an https link, from a URL, git+https:// or github:owner/repo, and anything else none', () => {
    assert.equal(repositoryUrl('git+https://github.com/me/crossbind-extension-share.git'), 'https://github.com/me/crossbind-extension-share');
    assert.equal(repositoryUrl({ type: 'git', url: 'https://gitlab.com/me/share' }), 'https://gitlab.com/me/share');
    assert.equal(repositoryUrl('github:me/share'), 'https://github.com/me/share');
    for (const given of [
        'git://github.com/me/share.git',
        'http://example.com/share',
        'javascript:alert(1)',
        'me/share',
        'https://me:secret@example.com/share',
        '',
        null,
        { url: 7 },
    ]) {
        assert.equal(repositoryUrl(given), null, JSON.stringify(given));
    }
});

test('community search only imports bounded plain keyword strings', () => {
    const keywords = ['remote', null, 2, {}, 'x'.repeat(65), ...Array(40).fill('cloud')];
    const { row } = communityRow('x', packumentOf({ ...peer, keywords }), { siteVersion: '2.0.0' });
    assert.deepEqual(row.keywords, ['remote', ...Array(27).fill('cloud')]);
    assert.equal(row.category, 'other');
});

test('a package is listed with crossbind as its peer, under the category it names or Other, its words as written', () => {
    const { row } = communityRow(
        'crossbind-extension-share',
        packumentOf({ ...peer, description: '  Shares\n[a link](javascript:x)  ', crossbind: { category: 'system' }, repository: 'github:me/share' }),
        { siteVersion: '2.0.0-rc.1' },
    );
    assert.deepEqual(row, {
        kind: 'community',
        verbatim: true,
        id: 'crossbind-extension-share',
        category: 'system',
        keywords: [],
        name: 'crossbind-extension-share',
        summary: 'Shares [a link](javascript:x)',
        href: 'https://www.npmjs.com/package/crossbind-extension-share',
        links: [{ type: 'repository', href: 'https://github.com/me/share' }],
        marks: ['community'],
        range: '^2.0.0-beta.83',
    });
    assert.equal(communityRow('x', packumentOf({ ...peer, crossbind: { category: 'social' } }), { siteVersion: '2.0.0' }).row.category, 'other');
    assert.equal(communityRow('x', packumentOf({ ...peer, description: 'a'.repeat(400) }), { siteVersion: '2.0.0' }).row.summary.length, 160);
});

test('the marks say what npm holds: an attestation for Provenance, a range that takes neither version for Outdated', () => {
    const attested = { ...peer, dist: { attestations: { provenance: { predicateType: 'https://slsa.dev/provenance/v1' } } } };
    assert.deepEqual(communityRow('x', packumentOf(attested), { siteVersion: '2.0.0-rc.1' }).row.marks, ['community', 'provenance']);
    assert.deepEqual(communityRow('x', packumentOf({ peerDependencies: { crossbind: '^1.0.0' } }), { siteVersion: '2.0.0-rc.1' }).row.marks, [
        'community',
        'outdated',
    ]);
});

test('a package with no crossbind peer, a deprecated one and a blocklisted one are not listed', () => {
    assert.deepEqual(communityRow('x', packumentOf({}), { siteVersion: '2.0.0' }), { skipped: 'no crossbind peer' });
    assert.deepEqual(communityRow('x', packumentOf({ ...peer, deprecated: 'use y' }), { siteVersion: '2.0.0' }), { skipped: 'deprecated' });
    assert.deepEqual(communityRow('x', packumentOf(peer), { siteVersion: '2.0.0', blocklist: ['x'] }), { skipped: 'blocklisted' });
    assert.deepEqual(communityRow('x', null, { siteVersion: '2.0.0' }), { skipped: 'no latest version' });
});

test('our own packages never become community rows, and the rest come sorted by name', async () => {
    const client = clientOf({
        found: ['zeta-crossbind', '@crossbind/extension-dialog', 'alpha-crossbind'],
        packuments: { 'zeta-crossbind': packumentOf(peer), 'alpha-crossbind': packumentOf(peer), '@crossbind/extension-dialog': packumentOf(peer) },
    });
    const catalog = await buildCommunityCatalog({ siteVersion: '2.0.0-rc.1', client, blocklist: [] });
    assert.deepEqual(
        catalog.rows.map(({ name }) => name),
        ['alpha-crossbind', 'zeta-crossbind'],
    );
});

test('a search without one of ours whose latest carries the keyword stops the build; one whose latest does not yet is fine', async () => {
    const [own] = ownPackages();
    const tagged = { [own]: { keywords: [KEYWORD] } };
    await assert.rejects(
        buildCommunityCatalog({ siteVersion: '2.0.0', client: clientOf({ latest: tagged }), blocklist: [] }),
        new RegExp(`lists none of ${own.replace('/', '\\/')}`),
    );
    assert.deepEqual(
        (await buildCommunityCatalog({ siteVersion: '2.0.0', client: clientOf({ found: [own], latest: tagged }), blocklist: [] })).rows,
        [],
    );
    assert.deepEqual(
        (await buildCommunityCatalog({ siteVersion: '2.0.0', client: clientOf({ latest: { [own]: { keywords: ['crossbind'] } } }), blocklist: [] }))
            .rows,
        [],
    );
});

test("the offline fixture lists one community package, with its provenance, and the repository's blocklist is a list", async () => {
    const catalog = await buildCommunityCatalog({ siteVersion: '2.0.0-beta.56', fixture: FIXTURE, blocklist: readBlocklist() });
    assert.deepEqual(
        catalog.rows.map(({ name, category, marks }) => ({ name, category, marks })),
        [{ name: 'crossbind-extension-share', category: 'system', marks: ['community', 'provenance'] }],
    );
    assert.ok(Array.isArray(readBlocklist()));
});

test('the live client pages through the search and reads a package and its latest version', async () => {
    const asked = [];
    const answers = [
        { objects: Array.from({ length: 250 }, (_, index) => ({ package: { name: `p${index}` } })), total: 251 },
        { objects: [{ package: { name: 'p250' } }], total: 251 },
    ];
    const fetchImplementation = async (url) => {
        asked.push(url);
        if (url.includes('/-/v1/search')) return { ok: true, status: 200, json: async () => answers.shift() };
        return url.endsWith('/missing') ? { ok: false, status: 404 } : { ok: true, status: 200, json: async () => ({ url }) };
    };
    const client = createCommunityClient({ fetchImplementation, registry: 'https://registry.example' });
    assert.equal((await client.search(KEYWORD)).length, 251);
    assert.match(asked[0], /search\?text=keywords:crossbind-extension&size=250&from=0$/);
    assert.match(asked[1], /from=250$/);
    assert.deepEqual(await client.latest('@crossbind/extension-dialog'), { url: 'https://registry.example/@crossbind%2fextension-dialog/latest' });
    assert.equal(await client.packument('missing'), null);
});
