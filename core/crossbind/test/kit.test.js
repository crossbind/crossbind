import { expect, test } from 'vitest';
import * as kit from 'crossbind/kit';
import { UNBOUND_MESSAGE } from 'crossbind/runtime/adapters/unboundMessage.js';
import { UNBOUND_MESSAGE as original } from '../src/assets/js-runtime/adapters/unboundMessage.js';

test('the kit exposes only the shared file helpers', () => {
    expect(Object.keys(kit).sort()).toEqual(['cacheDir', 'download', 'findFiles', 'withLock', 'withLockSync', 'writeIfChanged']);
    for (const helper of Object.values(kit)) expect(typeof helper).toBe('function');
});

test('the runtime subpath serves the adapter used by the app host', () => {
    expect(UNBOUND_MESSAGE).toBe(original);
});
