import { describe, test, expect } from 'vitest';
import replaceBasePathForDocker from '../src/utils/replaceBasePathForDocker.js';

const BASE = '/Users/dev/project';

describe('replaceBasePathForDocker', () => {
    test('replaces every occurrence of the base path in a string', () => {
        expect(replaceBasePathForDocker(`${BASE}/a:${BASE}/b`, BASE))
            .toBe('/tmp/crossbind/live/a:/tmp/crossbind/live/b');
    });

    test('does not rewrite a path if no base was supplied', () => {
        expect(replaceBasePathForDocker('/tmp/undefined/dir')).toBe('/tmp/undefined/dir');
    });

    test('maps arrays recursively', () => {
        expect(replaceBasePathForDocker(['-v', `${BASE}/x`, 7], BASE))
            .toEqual(['-v', '/tmp/crossbind/live/x', 7]);
    });

    test('maps object values recursively without mutating the input', () => {
        const input = { cwd: `${BASE}/build`, nested: { out: `${BASE}/dist` } };

        const result = replaceBasePathForDocker(input, BASE);

        expect(result).toEqual({ cwd: '/tmp/crossbind/live/build', nested: { out: '/tmp/crossbind/live/dist' } });
        expect(input.cwd).toBe(`${BASE}/build`);
    });

    test('passes through null and non-string primitives', () => {
        expect(replaceBasePathForDocker(null, BASE)).toBeNull();
        expect(replaceBasePathForDocker(42, BASE)).toBe(42);
        expect(replaceBasePathForDocker(undefined, BASE)).toBeUndefined();
    });

    // node:path writes a Windows path with backslashes, upath with forward slashes; the include root of embind-jsi reached
    // CMake in the container as C:\\Users\\...\\core\\embind-jsi/cpp/src.
    test('maps a Windows path written with either separator, and turns the rest of it to forward slashes', () => {
        const base = 'C:/Users/dev/project';

        expect(replaceBasePathForDocker('-DROOT=C:\\Users\\dev\\project\\core\\embind-jsi/cpp/src', base))
            .toBe('-DROOT=/tmp/crossbind/live/core/embind-jsi/cpp/src');
        expect(replaceBasePathForDocker('C:\\Users\\dev\\project\\a;c:/Users/dev/project/b', base))
            .toBe('/tmp/crossbind/live/a;/tmp/crossbind/live/b');
    });

    test('keeps separate Windows include flags separate even when a directory has spaces', () => {
        expect(replaceBasePathForDocker('-IC:\\src\\my folder\\lib -Ic:/src/include', 'C:\\src'))
            .toBe('-I/tmp/crossbind/live/my folder/lib -I/tmp/crossbind/live/include');
    });

    test('leaves a backslash in a POSIX path as it is', () => {
        expect(replaceBasePathForDocker(`${BASE}/a\\b`, BASE)).toBe('/tmp/crossbind/live/a\\b');
    });
});
