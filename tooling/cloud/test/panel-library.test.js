import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ACCESS, accessOf, forAssistant, repositoryOf, workflowOf } from '../panel/src/library.js';
import { scopes } from '../worker/grants.js';

test('a key gives one of three kinds of access, each a list of the scopes the server knows', () => {
    assert.deepEqual(ACCESS.map(({ id }) => id), ['read', 'build', 'share']);
    for (const { scopes: listed } of ACCESS) assert.ok(listed.every((scope) => scopes.includes(scope)), listed.join());
    assert.equal(accessOf(['builds:read', 'usage:read', 'artifacts:read', 'snapshots:read']), 'read', 'in any order');
    assert.equal(accessOf(ACCESS[2].scopes), 'share');
    assert.equal(accessOf(['builds:write']), null, 'a key made another way is listed by its scopes');
});

test('a repository is read from its address as people copy it, and the workflow from its file and branch', () => {
    for (const typed of ['org/tools', ' https://github.com/org/tools ', 'github.com/org/tools.git', 'https://github.com/org/tools/tree/main', 'git@github.com:org/tools.git']) {
        assert.equal(repositoryOf(typed), 'org/tools', typed);
    }
    for (const typed of ['', 'tools', 'https://gitlab.com/org/tools', 'org/to ols']) assert.equal(repositoryOf(typed), null, typed);
    assert.equal(workflowOf('org/tools', '.github/workflows/build.yml', 'main'), 'org/tools/.github/workflows/build.yml@refs/heads/main');
    assert.equal(workflowOf('org/tools', 'ci.yaml', 'release/2.x'), 'org/tools/.github/workflows/ci.yaml@refs/heads/release/2.x');
});

test('what is copied for an assistant names the build and leads with its first error', () => {
    const log = '\u001b[1mcompiling\u001b[0m\nnative/geo.cpp:3:5: error: unknown type name\nint x;\n';
    const text = forAssistant({ name: 'geometry', build: { id: 'b1', at: Date.UTC(2026, 11, 15, 10, 42) }, log });
    const [first, ...rest] = text.split('\n');
    assert.match(first, /geometry/);
    assert.match(first, /b1/);
    assert.match(first, /2026-12-15 10:42 UTC/);
    assert.ok(rest.join('\n').indexOf('native/geo.cpp:3:5: error') < rest.join('\n').indexOf('compiling'), 'the error before the whole log');
    assert.ok(!text.includes('\u001b'), 'no terminal colours');
    const long = Array.from({ length: 1000 }, (_, i) => `line ${i}`).join('\n');
    const kept = forAssistant({ name: 'geometry', build: { id: 'b1', at: 0 }, log: long });
    assert.ok(kept.includes('line 999') && !kept.includes('line 100\n'), 'a long log keeps its end');
});
