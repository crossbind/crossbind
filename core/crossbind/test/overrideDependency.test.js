import { describe, test, expect } from 'vitest';
import { resolveExcludedNames } from '../src/utils/overrideDependency.js';

describe('resolveExcludedNames', () => {
    test('collects keys marked { exclude: true }', () => {
        expect(resolveExcludedNames({ z: { exclude: true }, proj: { exclude: true } })).toEqual(['z', 'proj']);
    });

    test('ignores rebuild / replace / recipe entries and bare booleans', () => {
        expect(resolveExcludedNames({
            z: { rebuild: true }, gdal: { replace: {} }, curl: { nativeVersion: '1' }, x: false, y: true,
        })).toEqual([]);
    });

    test('handles a missing map', () => {
        expect(resolveExcludedNames(null)).toEqual([]);
        expect(resolveExcludedNames(undefined)).toEqual([]);
    });
});
