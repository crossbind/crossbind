import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

// scripts/lib/command.mjs loads cross-spawn on Windows alone, so a runner elsewhere sees only here that it is the one the
// helper calls: cross-spawn 7, a function with sync and _parse, which cross-spawn 8 no longer exports.
test('the command helper loads the cross-spawn it calls', () => {
    const crossSpawn = createRequire(new URL('../../lib/command.mjs', import.meta.url))('cross-spawn');
    assert.equal(typeof crossSpawn, 'function');
    assert.equal(typeof crossSpawn.sync, 'function');
    assert.equal(typeof crossSpawn._parse, 'function');
});
