// Read-only public probes. No session, project, preview or sign-in is created.
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { appTools } from '../../cloud-contracts/mcp.js';
import { studioScopes } from '../../cloud-contracts/access.js';

export async function checkStudio(stage, request = fetch) {
    assert.ok(['staging', 'production'].includes(stage), 'Choose staging or production explicitly.');
    const suffix = stage === 'staging' ? '-staging' : '';
    const api = 'https://api' + suffix + '.crossbind.dev';
    const cloud = 'https://cloud' + suffix + '.crossbind.dev';
    const get = async (url) => {
        const result = await request(url, { redirect: 'error', signal: AbortSignal.timeout(15000) });
        assert.equal(result.status, 200, url);
        return result.json();
    };
    const [oauth, resource, spec] = await Promise.all([
        get(api + '/.well-known/oauth-authorization-server'),
        get(api + '/.well-known/oauth-protected-resource/mcp'),
        get(cloud + '/dashboard/openapi.json'),
    ]);
    assert.equal(oauth.issuer, api);
    assert.equal(oauth.token_endpoint, api + '/oauth/token');
    assert.equal(oauth.authorization_endpoint, cloud + '/oauth/authorize');
    assert.deepEqual(oauth.code_challenge_methods_supported, ['S256']);
    assert.deepEqual(resource.authorization_servers, [api]);
    assert.deepEqual(resource.scopes_supported, studioScopes);
    assert.equal(resource.resource, api + '/mcp');
    assert.equal(spec.servers[0].url, api + '/v1');
    const ops = Object.values(spec.paths).flatMap(Object.values);
    for (const { tool } of appTools) {
        const op = ops.find((o) => o.operationId === tool.name);
        assert.ok(op, tool.name);
        assert.deepEqual(op.requestBody.content['application/json'].schema, tool.inputSchema);
    }
    assert.ok(!ops.some((o) => ['prepare_release', 'approve_release'].includes(o.operationId)));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const stage = process.argv[2];
    await checkStudio(stage);
    console.log(stage, 'OAuth discovery, PKCE and', appTools.length, 'Studio contracts OK');
}
