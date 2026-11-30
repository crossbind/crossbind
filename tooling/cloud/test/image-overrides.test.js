import { test } from 'node:test';
import assert from 'node:assert/strict';
import { imageOverrides } from '../scripts/image-overrides.mjs';

test('a deploy refuses a tool image of this machine, as it refuses a platform image', () => {
    const env = { CROSSBIND_IMAGE_WEB: 'web:dev', CROSSBIND_TOOL_RUST_WEB: 'rust-web:dev', PATH: '/usr/bin' };
    assert.deepEqual(imageOverrides(env), ['CROSSBIND_IMAGE_WEB', 'CROSSBIND_TOOL_RUST_WEB']);
});

test('a deploy takes a registry mirror, which serves the digests crossbind pins', () => {
    const env = { CROSSBIND_REGISTRY_MIRROR: 'mirror.example.dev/crossbind', CROSSBIND_CLOUD_URL: 'https://api-staging.crossbind.dev' };
    assert.deepEqual(imageOverrides(env), []);
});
