import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assistantTools } from '../../tooling/cloud-contracts/mcp.js';
import { findGuidePage } from '../src/guide/nav.js';

const { blocks } = findGuidePage('/guide/mcp/');
const code = (file) => blocks.find((block) => block.type === 'code' && block.file === file).code;

test('the copyable URL and both editor configurations point to the MCP transport', () => {
    const url = code('URL');
    assert.equal(url, 'https://mcp.crossbind.dev/mcp');
    assert.deepEqual(JSON.parse(code('.cursor/mcp.json')), { mcpServers: { crossbind: { url } } });
    assert.deepEqual(JSON.parse(code('.vscode/mcp.json')), { servers: { crossbind: { type: 'http', url } } });
});

test('the guide groups every assistant tool under the permission that exposes it', () => {
    const { rows } = blocks.find((block) => block.type === 'table');
    const scopes = ['apps:read', 'apps:read', 'apps:read', 'apps:create', 'apps:write', 'apps:share', 'apps:build'];
    const listed = rows.flatMap(([, names], index) => names.split(', ').map((name) => [name, scopes[index]]));
    const expected = assistantTools.map(({ tool, scope }) => ['`' + tool.name + '`', scope]);
    assert.deepEqual(listed.sort(), expected.sort());
});
