import { expect, test } from 'vitest';
import manifest from '../package.json' with { type: 'json' };
import * as kit from 'crossbind/kit';
import { UNBOUND_MESSAGE } from 'crossbind/runtime/adapters/unboundMessage.js';
import { UNBOUND_MESSAGE as original } from '../src/runtime/adapters/unboundMessage.js';

test('the kit exposes the shared file, page and recipe helpers', () => {
    expect(Object.keys(kit).sort()).toEqual([
        'cacheDir', 'checkFiles', 'cmake', 'configure', 'copyPage', 'copySource', 'download', 'embedWasm', 'findFiles',
        'iconIco', 'iconPng', 'joinPrograms', 'localPage', 'make', 'withLock', 'withLockSync', 'writeIfChanged',
    ]);
    for (const helper of Object.values(kit)) expect(typeof helper).toBe('function');
});

test('the runtime subpath serves the adapter used by the app host', () => {
    expect(UNBOUND_MESSAGE).toBe(original);
});

test('the image helper is available to production installs of crossbind/kit', () => {
    expect(manifest.dependencies.pngjs).toBeTruthy();
});
