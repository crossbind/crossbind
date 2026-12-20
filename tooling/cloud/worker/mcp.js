import { studioGrant } from './connect.js';
import { appTools, tools, versions } from '../../cloud-contracts/mcp.js';
// Stateless Streamable HTTP. Only the credential can select the workspace.
// No cookies, user-supplied URLs or credentials in tool arguments.
import { MAX_BODY_BYTES } from '../../playground/compiler/validate.js';
import { CloudError, requireCloud } from './cloud-http.js';
import { machine } from './grants.js';
import { jsonResponse, readLimited, SECURITY_HEADERS } from './http.js';
import { workspaceRoutes } from './workspaces.js';

const record = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

function valid({ properties, required }, args) {
    return record(args) && required.every((name) => Object.hasOwn(args, name))
        && Object.entries(args).every(([name, value]) => {
            if (!Object.hasOwn(properties, name)) return false;
            const schema = properties[name];
            if (schema.type === 'string') return typeof value === 'string' && new RegExp(schema.pattern).test(value);
            if (schema.type === 'integer') return Number.isSafeInteger(value) && value >= schema.minimum;
            // The compiler validates file names, packages and source limits.
            return schema.type === 'object' ? record(value) : Array.isArray(value);
        });
}

async function invoke(context, grant, entry, args) {
    const { method, route, tool } = entry;
    const base = new URL(context.request.url).origin + '/v1/workspaces/' + grant.workspace;
    const projects = base + '/projects';
    const target = grant.studio ? base + '/studio/' + tool.name : tool.name === 'project' ? projects : (tool.name === 'usage' ? base : projects + '/' + grant.project) + route(args);
    const request = new Request(target, {
        method,
        ...(method === 'POST' ? {
            headers: { 'content-type': 'application/json', 'idempotency-key': args.key },
            body: JSON.stringify(grant.studio ? args : { files: args.files, packages: args.packages }),
        } : {}),
    });
    try {
        const response = await workspaceRoutes({ ...context, request }, grant);
        if (response.ok && response.headers.get('content-type') === 'application/octet-stream') {
            // Keep large artifacts and archive bytes out of the model context. The link grants no access on its own.
            await response.body?.cancel();
            const data = { url: target, authentication: 'Bearer' };
            return { content: [{ type: 'text', text: JSON.stringify(data) }], structuredContent: data };
        }
        const data = await response.json();
        return { isError: !response.ok, content: [{ type: 'text', text: JSON.stringify(data) }], structuredContent: data };
    } catch (error) {
        if (!(error instanceof CloudError)) throw error;
        return { isError: true, content: [{ type: 'text', text: error.message }] };
    }
}

export async function mcp(context) {
    const { request } = context;
    const { headers } = request;
    if (headers.has('origin')) requireCloud(headers.get('origin') === new URL(request.url).origin, 403, 'Invalid origin.');
    const metadata = 'Bearer realm="crossbind Cloud", resource_metadata="' + new URL(request.url).origin + '/.well-known/oauth-protected-resource/mcp"';
    if (request.method !== 'POST') return jsonResponse(405, { error: 'Use POST.' }, { allow: 'POST', 'www-authenticate': metadata });
    const grant = await studioGrant(context).then((studio) => studio ?? machine(context)).catch((failure) => {
        if (failure instanceof CloudError && failure.status === 401) return null;
        throw failure;
    });
    if (!grant) return jsonResponse(401, { error: 'Connect an account or supply a valid project token.' }, { 'www-authenticate': metadata });
    const version = headers.get('mcp-protocol-version');
    requireCloud(version === null || versions.includes(version), 400, 'Unsupported MCP protocol version.');
    requireCloud(headers.get('content-type')?.split(';')[0].trim() === 'application/json', 415, 'Send JSON.');
    const raw = await readLimited(request, MAX_BODY_BYTES + 4096);
    let message;
    const error = (code, text, id = null, status = 400) => jsonResponse(status, { jsonrpc: '2.0', id, error: { code, message: text } });
    try {
        message = JSON.parse(raw);
    } catch {
        return error(-32700, 'Parse error');
    }
    const { jsonrpc, id, method, params = {} } = message ?? {};
    if (jsonrpc !== '2.0' || typeof method !== 'string' || (id !== undefined && typeof id !== 'string' && !Number.isSafeInteger(id))) {
        return error(-32600, 'Invalid Request');
    }
    if (id === undefined) return new Response(null, { status: 202, headers: SECURITY_HEADERS });
    const ok = (result) => jsonResponse(200, { jsonrpc, id, result });
    const invalid = () => error(-32602, 'Invalid parameters', id, 200);
    if (!record(params)) return invalid();
    if (method === 'initialize') {
        if (typeof params.protocolVersion !== 'string') return invalid();
        return ok({
            protocolVersion: versions.includes(params.protocolVersion) ? params.protocolVersion : versions[0],
            capabilities: { tools: {} }, serverInfo: { name: 'crossbind-cloud', version: '1.0.0' },
        });
    }
    if (method === 'ping') return ok({});
    const available = (grant.studio ? appTools : tools).filter(({ scope }) => !scope || grant.scopes.includes(scope));
    if (method === 'tools/list') return ok({ tools: available.map(({ tool }) => tool) });
    if (method !== 'tools/call') return error(-32601, 'Method not found', id, 200);
    const entry = available.find(({ tool }) => tool.name === params.name);
    const args = params.arguments === undefined ? {} : params.arguments;
    if (!entry || !record(args) || (!grant.studio && !valid(entry.tool.inputSchema, args))) return invalid();
    return ok(await invoke(context, grant, entry, args));
}
