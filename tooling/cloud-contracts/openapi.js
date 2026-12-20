import { roles } from './access.js';
import { appTools } from './mcp.js';
import { MAX_FILES, MAX_PACKAGES } from '../playground/compiler/validate.js';

const string = { type: 'string' };
const integer = { type: 'integer' };
const number = { type: 'number' };
const optionalTime = { type: ['integer', 'null'], description: 'UTC Unix milliseconds' };
const binary = { type: 'string', format: 'binary' };
const object = (properties, required = []) => ({ type: 'object', properties, ...(required.length ? { required } : {}) });
const list = (name, items) => object({ [name]: { type: 'array', items } }, [name]);
const ref = (name) => ({ $ref: '#/components/schemas/' + name });
const period = { starts: integer, ends: integer };
const schemas = {
    Error: object({ error: string, requestId: string, reason: string }, ['error']),
    Workspace: object({ id: string, project: string, name: string, plan: { enum: ['free'] }, kind: { enum: ['personal', 'team'] }, accountType: { enum: ['personal', 'organization'] },
        role: { enum: ['owner', ...roles] } }, ['id']),
    Project: object({ id: string, name: string, workspace: string, created_at: integer }, ['id', 'name']),
    Usage: object({
        account: object({
            id: string, type: { enum: ['personal', 'organization'] },
            memberLimit: { type: ['integer', 'null'], description: 'Null for organizations with unlimited members.' },
        }, ['id', 'type', 'memberLimit']),
        plan: { enum: ['free'] }, retention: integer,
        playground: object({ limit: integer, remaining: integer }),
        builds: { anyOf: [{ type: 'null' }, object({
            month: string, period: object(period), opensOn: { type: 'string', format: 'date' },
            usedSeconds: number, limitSeconds: number, reservedSeconds: number, availableSeconds: number,
            byImage: { type: 'object', additionalProperties: number },
        })] },
    }, ['account', 'plan', 'builds', 'playground']),
    AppUsage: object({
        used: object({ revisions: integer, handoffs: integer, downloads: integer }),
        limits: object({ revisions: integer, handoffs: integer, downloads: integer }), resets: integer,
    }, ['used', 'limits', 'resets']),
    Listing: object({ version: integer, digest: string, listing: object({ title: string, short: string,
        description: string, notes: string, mark: string, color: string }) }, ['version', 'digest', 'listing']),
    Build: object({
        id: string, cursor: integer, state: { enum: ['running', 'succeeded', 'failed', 'interrupted'] },
        created_at: integer, finished: optionalTime, duration: { type: ['integer', 'null'], description: 'Elapsed milliseconds' },
        bytes: { type: ['integer', 'null'] }, expires: integer,
    }, ['id', 'state', 'created_at', 'expires']),
    Source: object({
        files: { type: 'object', additionalProperties: string, required: ['main.js'], maxProperties: MAX_FILES },
        packages: { type: 'array', items: string, maxItems: MAX_PACKAGES, uniqueItems: true },
    }, ['files']),
    Preview: object({ id: string, project_name: string, version: integer, bytes: integer, expires_at: { type: 'string', format: 'date-time' } }, ['id', 'version']),
    Upload: object({ id: string, version: integer, files: integer, bytes: integer, expiresAt: { type: 'string', format: 'date-time' } }, ['id', 'version']),
    AccessToken: object({ access_token: string, token_type: { const: 'Bearer' }, expires_in: integer, project: string },
        ['access_token', 'token_type', 'expires_in', 'project']),
};

const response = (schema, description) => ({
    description,
    headers: { 'X-Request-Id': { schema: string } },
    content: { [schema === binary ? 'application/octet-stream' : 'application/json']: { schema } },
});

// Account mutations are deliberately outside the bearer API.
export function openApi(origin) {
    const paths = {};
    const workspace = '/workspaces/{workspace}';
    const projects = workspace + '/projects';
    const builds = projects + '/{project}/builds';
    const previews = projects + '/{project}/snapshots';
    function route(method, path, operationId, summary, output, scope, body, status = 200) {
        const parameters = [...path.matchAll(/{(\w+)}/g)].map(([, name]) => ({ name, in: 'path', required: true, schema: string }));
        const responses = { [status]: response(output, summary), default: response(ref('Error'), 'Rejected request or service error') };
        if (operationId === 'listBuilds') parameters.push({ name: 'before', in: 'query', schema: integer, description: 'Last cursor of the previous page. Up to 50 results.' });
        if (operationId === 'compile') {
            parameters.push({ name: 'Idempotency-Key', in: 'header', required: true, schema: { type: 'string', pattern: '^[a-zA-Z0-9._-]{8,128}$' } });
            responses[200] = response(output, 'Existing build for this project, key and source.');
            responses[409] = response(ref('Error'), 'Key reused with different source.');
        }
        const operation = { operationId, summary, parameters, responses, 'x-crossbind-access': scope };
        if (operationId === 'exchange') operation.security = [];
        if (body) operation.requestBody = { required: true, content: { [body === binary ? 'application/x-tar' : 'application/json']: { schema: body } } };
        paths[path] ??= {};
        paths[path][method] = operation;
    }
    for (const { tool } of appTools) route('post', workspace + '/studio/' + tool.name, tool.name, tool.description,
        tool.name === 'get_listing' ? ref('Listing') : tool.name === 'get_app_usage' ? ref('AppUsage') : object({}), 'CLI', tool.inputSchema);
    route('get', '/workspaces', 'listWorkspaces', 'List personal accounts and organizations accessible to the caller', list('workspaces', ref('Workspace')), 'usage:read');
    route('post', '/oidc/{grant}', 'exchange', 'Exchange a GitHub Actions ID token for short-lived access', ref('AccessToken'), 'GitHub OIDC', object({ assertion: string }, ['assertion']));
    route('get', workspace + '/usage', 'usage', 'Read the account plan and shared usage', ref('Usage'), 'usage:read');
    route('get', projects, 'listProjects', 'List accessible projects', list('projects', ref('Project')), 'project grant or CLI');
    route('post', projects, 'createProject', 'Create a project', object({ id: string }, ['id']), 'CLI', object({ name: string }, ['name']), 201);
    route('get', builds, 'listBuilds', 'List latest builds', list('builds', ref('Build')), 'builds:read');
    route('post', builds, 'compile', 'Compile WebAssembly', ref('Build'), 'builds:write', ref('Source'), 201);
    route('get', builds + '/{build}', 'getBuild', 'Read build state', ref('Build'), 'builds:read');
    route('get', builds + '/{build}/logs', 'getLogs', 'Read build log', object({ log: string }, ['log']), 'builds:read');
    route('get', builds + '/{build}/artifact', 'getArtifact', 'Download the JSON result including loader, Wasm and log', binary, 'artifacts:read');
    route('get', previews, 'listSnapshots', 'List shared versions', list('snapshots', ref('Preview')), 'snapshots:read');
    route('put', previews, 'upload', 'Upload and share a ustar archive with Content-Length', ref('Upload'), 'snapshots:write', binary, 201);
    route('get', previews + '/{session}', 'download', 'Download the shared archive', binary, 'snapshots:read');
    route('delete', previews + '/{session}', 'unshare', 'Stop sharing this version', object({ removed: { type: 'boolean' } }), 'snapshots:write');
    return { openapi: '3.1.0', info: { title: 'crossbind Cloud', version: '1.0.0' }, servers: [{ url: origin + '/v1' }],
        security: [{ bearer: [] }], components: { schemas, securitySchemes: { bearer: { type: 'http', scheme: 'bearer' } } }, paths };
}
