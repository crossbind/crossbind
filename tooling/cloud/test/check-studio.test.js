import { test } from 'node:test';
import assert from 'node:assert/strict';
import { authorizationServer, protectedResource } from '../../cloud-contracts/access.js';
import { openApi } from '../../cloud-contracts/openapi.js';
import { checkStudio } from '../scripts/check-studio.mjs';

for (const [stage, suffix] of [['staging', '-staging'], ['production', '']]) {
    test('Studio probe checks the three public ' + stage + ' documents and detects missing tools', async () => {
        const api = 'https://api' + suffix + '.crossbind.dev';
        const cloud = 'https://cloud' + suffix + '.crossbind.dev';
        const documents = new Map([
            [api + '/.well-known/oauth-authorization-server', authorizationServer(api, cloud)],
            [api + '/.well-known/oauth-protected-resource/mcp', protectedResource(api, api + '/mcp')],
            [cloud + '/dashboard/openapi.json', openApi(api)],
        ]);
        const seen = [];
        const request = async (url, options) => {
            assert.equal(options.redirect, 'error');
            assert.equal(options.method ?? 'GET', 'GET');
            seen.push(url);
            return Response.json(documents.get(url));
        };
        await checkStudio(stage, request);
        assert.deepEqual(seen.sort(), [...documents.keys()].sort());
        documents.get(cloud + '/dashboard/openapi.json').paths = {};
        await assert.rejects(checkStudio(stage, request), { code: 'ERR_ASSERTION' });
    });
}

test('Studio probe needs an explicit environment before making requests', async () => {
    await assert.rejects(checkStudio(undefined, () => assert.fail('unexpected request')), /Choose staging or production/);
});
