import { LIBRARIES_PATH, PLATFORM_IDS } from './agent-libraries.js';
import { indexPath, QUERY_LIMIT, SEARCH_PATH } from './agent-search.js';
import { agentSkillFiles } from './agent-skills.js';
import { BRAND, libraryHref, MCP_URL, SITE } from './data.js';
import { platformsOfTargets } from './extensions/registry.js';
import { searchIndex } from './guide/search.js';
import { DEFAULT_LANGUAGE, LANGUAGES } from './i18n/index.js';
import { BIN_TARGET, PORTS } from './ports/catalog.js';
import { RELEASE } from './release.js';

const host = new URL(SITE).hostname;
const openApiUrl = `${SITE}/openapi.json`;
const serverCard = { href: `${MCP_URL}/server-card`, type: 'application/mcp-server-card+json' };
const issuer = 'https://auth.crossbind.dev';

function manifest(archive) {
    return {
        specVersion: '1.0',
        host: { displayName: BRAND, identifier: `did:web:${host}` },
        entries: [
            {
                identifier: `urn:air:${host}:skill:${BRAND}`,
                displayName: 'crossbind',
                type: 'application/agent-skills+gzip',
                url: `${SITE}${archive}`,
                representativeQueries: ['Call Rust from JavaScript', 'Build a desktop app with crossbind'],
            },
            {
                identifier: `urn:air:${host}:api:documentation`,
                displayName: 'crossbind documentation and libraries',
                type: 'application/vnd.oai.openapi+json',
                url: openApiUrl,
                representativeQueries: ['Which libraries support WASI?', 'Find the OPFS guide'],
            },
            {
                identifier: `urn:air:${host}:mcp:cloud`,
                displayName: 'crossbind Cloud',
                type: serverCard.type,
                url: serverCard.href,
            },
        ],
    };
}

// Keep the platform names the Extensions page filters by and the exact package behind each target.
// A WASI CLI package alone does not imply a linkable WASI library.
export function libraryEntry(port) {
    const targets = port.targets.filter(({ published }) => published);
    return {
        family: port.family,
        name: port.name,
        summary: port.summary,
        nativeVersion: port.nativeVersion,
        license: port.license,
        licenseUrl: port.licenseUrl,
        documentation: `${SITE}${libraryHref(port.family)}`,
        package: port.npm,
        version: port.published,
        platforms: platformsOfTargets(targets.map(({ target }) => target)),
        targets: targets.map(({ target, package: name, published }) => ({ target, package: name, version: published })),
        commands: targets.some(({ target }) => target === BIN_TARGET) ? port.binCommands : [],
    };
}

const string = { type: 'string' };
const strings = { type: 'array', items: string };
const object = (properties) => ({ type: 'object', required: Object.keys(properties), properties });
const library = object({
    family: string, name: string, summary: string, nativeVersion: string, license: string, licenseUrl: string,
    documentation: string, package: string, version: { type: ['string', 'null'] }, platforms: strings,
    targets: { type: 'array', items: object({ target: string, package: string, version: string }) },
    commands: strings,
});

const openApi = {
    openapi: '3.1.0',
    info: { title: 'crossbind documentation and libraries', version: '1.2.0' },
    servers: [{ url: SITE }],
    paths: {
        [SEARCH_PATH]: {
            get: {
                operationId: 'searchDocs',
                summary: 'Find pages and sections by keyword, question or error message.',
                parameters: [
                    { name: 'q', in: 'query', required: true, schema: { type: 'string', minLength: 1, maxLength: QUERY_LIMIT }, example: 'OPFS' },
                    { name: 'lang', in: 'query', schema: { type: 'string', enum: LANGUAGES.map(({ code }) => code), default: DEFAULT_LANGUAGE } },
                ],
                responses: {
                    200: {
                        description: 'Markdown links and excerpts by default. Request application/json for site-relative page links.',
                        content: {
                            'text/markdown': { schema: string },
                            'application/json': { schema: object({
                                results: { type: 'array', items: object({ title: string, href: string, sub: string, snippet: string }) },
                            }) },
                        },
                    },
                    400: { description: 'Missing or invalid query or language' },
                    503: { description: 'Search index unavailable' },
                },
            },
        },
        [LIBRARIES_PATH]: {
            get: {
                operationId: 'listLibraries',
                summary: 'List libraries with upstream versions, licenses, published npm variants and WASI commands.',
                parameters: [{
                    name: 'platform', in: 'query', style: 'form', explode: true,
                    description: 'Repeat to require support for every listed platform. WASI commands alone do not count as WASI library support.',
                    schema: { type: 'array', items: { type: 'string', enum: PLATFORM_IDS } },
                    example: ['ios', 'android'],
                }],
                responses: {
                    200: {
                        description: 'Libraries on the release channel used by this site',
                        content: { 'application/json': { schema: object({ distTag: string, libraries: { type: 'array', items: library } }) } },
                    },
                    400: { description: 'Unknown platform' },
                    503: { description: 'Library catalog unavailable' },
                },
            },
        },
    },
};

const json = (path, data) => ({ path, body: `${JSON.stringify(data)}\n` });

// Yield one index at a time after loadLanguages(), alongside the single skill archive and its discovery index.
export function* discoveryFiles() {
    const skill = agentSkillFiles();
    yield* skill;
    yield json('/.well-known/ai-catalog.json', manifest(skill.find(({ path }) => path.endsWith('.tar.gz')).path));
    yield json('/.well-known/api-catalog', {
        linkset: [
            {
                anchor: `${SITE}/`,
                'service-desc': [{ href: openApiUrl, type: 'application/json' }],
            },
            {
                anchor: MCP_URL,
                'service-desc': [serverCard],
                'service-doc': [{ href: `${SITE}/guide/mcp/`, type: 'text/html' }],
                describedby: [{ href: new URL('/.well-known/oauth-protected-resource/mcp', MCP_URL).href, type: 'application/json' }],
            },
            {
                anchor: issuer,
                'service-desc': [{ href: `${issuer}/.well-known/oauth-authorization-server`, type: 'application/json' }],
            },
        ],
    });
    yield json('/openapi.json', openApi);
    yield json(LIBRARIES_PATH, { distTag: RELEASE.distTag, libraries: PORTS.map(libraryEntry) });
    for (const { code } of LANGUAGES) yield json(indexPath(code), searchIndex(code));
}
