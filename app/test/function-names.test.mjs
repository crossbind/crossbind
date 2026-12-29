import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import config from '../crossbind.config.js';
import { functionNames } from '../e2e/stand-in.mjs';

test('the preview sweep reads the host, app extensions and every operation of a buffer job', t => {
    const root = mkdtempSync(join(tmpdir(), 'crossbind-sweep-'));
    t.after(() => rmSync(root, { recursive: true, force: true }));
    const fixture = { extensions: [...config.extensions({ platform: 'android' }), { root }] };
    mkdirSync(join(root, '.crossbind'));
    writeFileSync(join(root, '.crossbind', 'fixture.cpp'), 'registry.function(name + ".open", handler);');
    const file = join(root, 'extension.cpp');
    writeFileSync(file, 'crossbind::registerBufferJob(registry, "example.echo", work);');
    const names = functionNames(fixture);
    assert.ok(names.includes('app.paths'));
    assert.ok(names.includes('clipboard.writeText'));
    assert.ok(names.includes('openxr.start'));
    assert.ok(names.includes('openxr.render'));
    assert.deepEqual(names.filter(name => name.startsWith('example.echo.')),
        ['available', 'batch', 'copy', 'dispose', 'move', 'open', 'run'].map(op => 'example.echo.' + op));
    writeFileSync(file, 'registerBufferJob(registry, prefix + ".echo", work);');
    assert.throws(() => functionNames(fixture), /registers a buffer job named/);
    writeFileSync(file, 'registry.function(name + ".open", handler);');
    assert.throws(() => functionNames(fixture), /registers a function named/);
});
