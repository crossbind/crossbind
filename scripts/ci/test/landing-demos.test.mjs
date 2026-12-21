import assert from 'node:assert/strict';
import test from 'node:test';
import { prepareLandingDemos } from '../landing-demos.mjs';

test('a warm deploy assembles the manifest and skips both Chromium and capture', async () => {
    const pending = await prepareLandingDemos(
        {},
        {
            build: ({ only, reuseOnly }) => {
                assert.equal(only, undefined);
                assert.equal(reuseOnly, true);
            },
            plan: ({ only }) => {
                assert.equal(only, undefined);
                return { pending: 0, kept: 96 };
            },
            installBrowser: () => assert.fail('unexpected browser install'),
        },
    );
    assert.equal(pending, 0);
});

test('a shard checks pictures after rebuilding and installs Chromium at most once', async () => {
    const shard = { demos: ['lib-zstd', 'sample-class'], apps: ['zstd-delta'] };
    for (const rebuild of [true, false]) {
        for (const pending of [0, 2]) {
            const calls = [];
            const count = await prepareLandingDemos(shard, {
                build: ({ only, reuseOnly }) => {
                    assert.deepEqual(only, shard.demos);
                    calls.push(reuseOnly ? 'check' : 'build');
                    if (reuseOnly && rebuild) throw new Error('stale demo');
                },
                plan: (options) => {
                    assert.deepEqual(options, { only: shard.apps, reuse: true });
                    calls.push('plan');
                    return { pending, kept: 2 - pending };
                },
                installBrowser: () => calls.push('install'),
            });
            assert.equal(count, pending);
            if (rebuild) assert.deepEqual(calls, ['check', 'install', 'build', 'plan']);
            else assert.deepEqual(calls, pending ? ['check', 'plan', 'install'] : ['check', 'plan']);
        }
    }
});

test('a failed rebuild stops before checking pictures', async () => {
    const prepare = prepareLandingDemos(
        {},
        {
            build: ({ reuseOnly }) => {
                throw new Error(reuseOnly ? 'stale demo' : 'smoke test failed');
            },
            plan: () => assert.fail('unexpected preview check'),
            installBrowser: () => {},
        },
    );
    await assert.rejects(prepare, /smoke test failed/);
});
