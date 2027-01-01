import { test } from 'node:test';
import assert from 'node:assert/strict';
import { authMetadata, authorizationServer, protectedResource, registration, roles, scopes, studioScopes } from '../access.js';
import { DEVICE_CODE, POLL_WORDS, VERIFIER, deviceLabel, isTvApp } from '../account.js';
import { handoffView } from '../handoff.js';
import { appTools, PLAY_SCREEN, tools, versions } from '../mcp.js';
import { isPlainPath } from '../snapshots.js';
import { openApi } from '../openapi.js';

const api = 'https://api.example.com';
const cloud = 'https://cloud.example.com';

test('the existing MCP resource, OAuth discovery and registration agree', () => {
    const resource = protectedResource(api, api + '/mcp');
    const server = authorizationServer(api, cloud);
    const client = registration();
    assert.deepEqual(resource.authorization_servers, [server.issuer]);
    assert.equal(server.authorization_endpoint, cloud + '/oauth/authorize');
    assert.equal(server.token_endpoint, api + '/oauth/token');
    assert.deepEqual(server.grant_types_supported, client.grant_types);
    assert.deepEqual(server.scopes_supported, client.scope.split(' '));
    assert.deepEqual(resource.scopes_supported, studioScopes);
    assert.deepEqual(server.code_challenge_methods_supported, ['S256']);
});

test('MCP tools have unique names, closed input schemas and known scopes', () => {
    assert.ok(versions.includes('2025-11-25'));
    const all = [...tools, ...appTools];
    assert.equal(new Set(all.map(({ tool }) => tool.name)).size, all.length);
    for (const { tool, scope } of all) {
        const { properties, required, additionalProperties } = tool.inputSchema;
        assert.equal(additionalProperties, false, tool.name);
        assert.ok(required.every((name) => Object.hasOwn(properties, name)), tool.name);
        assert.ok(scope === null || (tool.securitySchemes ? studioScopes : scopes).includes(scope), tool.name);
    }
});

test('every tool has a title of its own, where new and old clients read it', () => {
    const all = [...tools, ...appTools].map(({ tool }) => tool);
    for (const { name, title, annotations } of all) {
        assert.match(title ?? '', /^[A-Z][A-Za-z ]{3,39}$/, name);
        assert.equal(annotations.title, title, name);
    }
    assert.equal(new Set(all.map(({ title }) => title)).size, all.length);
});

test('one tool shows the Google Play screen, and the one that starts an upload is for that screen alone', () => {
    const uiOf = Object.fromEntries(appTools.filter(({ tool }) => tool._meta).map(({ tool }) => [tool.name, tool._meta.ui]));
    assert.deepEqual(uiOf, { send_to_google_play: { resourceUri: PLAY_SCREEN }, start_google_play_upload: { visibility: ['app'] } });
    const { annotations } = appTools.find(({ tool }) => tool.name === 'send_to_google_play').tool;
    assert.deepEqual([annotations.readOnlyHint, annotations.openWorldHint], [true, false]);
});

test('OpenAPI exposes the same app inputs, roles and GitHub assertion exchange', () => {
    const { paths, components } = openApi(api);
    for (const { tool } of appTools) {
        const route = paths['/workspaces/{workspace}/studio/' + tool.name].post;
        assert.deepEqual(route.requestBody.content['application/json'].schema, tool.inputSchema);
    }
    assert.deepEqual(components.schemas.Workspace.properties.role.enum, ['owner', ...roles]);
    const exchange = paths['/oidc/{grant}'].post;
    assert.deepEqual(exchange.security, []);
    assert.deepEqual(exchange.requestBody.content['application/json'].schema.required, ['assertion']);
});

test('an invalid, expired or canceled handoff has no approval link', () => {
    const job = { id: 'a', state: 'pending' };
    const destination = { appId: 'dev.example.app' };
    assert.equal(handoffView(job, destination, true, cloud).approvalUrl, cloud + '/handoff/a');
    assert.equal(handoffView(job, destination, false, cloud).state, 'expired');
    assert.equal(handoffView(job, destination, false, cloud).approvalUrl, undefined);
    for (const state of ['canceled', 'expired']) {
        assert.equal(handoffView({ ...job, state }, destination, true, cloud).approvalUrl, undefined);
    }
});

test('device codes, number matching and app verifiers retain their existing formats', () => {
    assert.ok(POLL_WORDS.matching_required);
    assert.ok(DEVICE_CODE.test('a'.repeat(43)));
    assert.ok(!DEVICE_CODE.test('a'.repeat(42)));
    assert.ok(VERIFIER.test('~'.repeat(128)));
    assert.ok(!VERIFIER.test('~'.repeat(129)));
});

test('the archive accepts web assets and reserves the app session path', () => {
    assert.ok(isPlainPath('assets/main.js'));
    for (const path of ['__crossbind/session', '../index.html', '/main.js', 'assets/./image']) {
        assert.ok(!isPlainPath(path), path);
    }
});

test('device sign-in accepts only the fields of the CLI or the native app', () => {
    const cli = { client: 'cli', version: '2.0.0-beta.79' };
    const app = { client: 'app', version: '1.0.0', platform: 'ios', os: '27.1' };
    assert.equal(deviceLabel(cli), 'crossbind CLI 2.0.0-beta.79');
    assert.equal(deviceLabel(app), 'crossbind app 1.0.0 on iOS 27.1');
    assert.equal(deviceLabel({ ...cli, name: 'untrusted' }), null);
    assert.equal(deviceLabel({ ...app, platform: 'unknown' }), null);
    assert.equal(deviceLabel({ ...app, platform: 'androidtv', os: '12' }), 'crossbind app 1.0.0 on Android TV 12');
    assert.deepEqual([{ ...app, platform: 'androidtv' }, app, { ...cli, platform: 'androidtv' }, null].map(isTvApp), [true, false, false, false]);
});

test('managed OAuth unifies grants, and no tool opens an app to someone without an account', () => {
    const issuer = 'https://auth.crossbind.dev';
    const metadata = authMetadata(issuer);
    assert.equal(metadata.token_endpoint, issuer + '/oauth/token');
    assert.equal(metadata.device_authorization_endpoint, issuer + '/oauth/device_authorization');
    assert.ok(metadata.grant_types_supported.includes('urn:ietf:params:oauth:grant-type:jwt-bearer'));
    assert.deepEqual(metadata.scopes_supported, studioScopes);
    for (const { tool, scope } of appTools) {
        assert.ok(studioScopes.includes(scope));
        assert.deepEqual(tool.securitySchemes, [{ type: 'oauth2', scopes: [scope] }]);
        assert.ok(!['start_preview', 'stop_preview'].includes(tool.name));
    }
});
