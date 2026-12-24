import { describe, test, expect } from 'vitest';
import fsBrowser from '../src/runtime/adapters/fs-browser.js';

// A file system with room for a few bytes, which deletes no file that is open, as the browser's own storage.
function makeModule(room) {
    const files = new Map();
    const open = new Set();
    const FS = {
        mkdirTree() {},
        open(path) {
            files.set(path, []);
            open.add(path);
            return path;
        },
        write(path, bytes, from, length, offset) {
            if (offset + length > room) throw new Error('FS error');
            files.get(path).push(...bytes.subarray(from, from + length));
        },
        close: path => open.delete(path),
        unlink(path) {
            if (open.has(path)) throw new Error('the file is open');
            files.delete(path);
        },
    };
    const m = { FS };
    fsBrowser.extendModule(m, { paths: {}, fs: { opfs: false } });
    return { m, files, open };
}

const fileOf = (name, ...chunks) => ({
    name,
    stream: () => new ReadableStream({
        start(controller) {
            for (const chunk of chunks) controller.enqueue(Uint8Array.from(chunk));
            controller.close();
        },
    }),
});

describe('fs-browser autoMountFiles', () => {
    test('writes each file whole and closes it', async () => {
        const { m, files, open } = makeModule(10);

        const paths = await m.autoMountFiles([fileOf('a.bin', [1, 2], [3]), fileOf('b.bin', [4])], '/memfs/in');

        expect(paths).toEqual(['/memfs/in/a.bin', '/memfs/in/b.bin']);
        expect([...files]).toEqual([['/memfs/in/a.bin', [1, 2, 3]], ['/memfs/in/b.bin', [4]]]);
        expect(open.size).toBe(0);
    });

    test('leaves nothing behind when there is no room for a file', async () => {
        const { m, files, open } = makeModule(3);

        const mounted = m.autoMountFiles([fileOf('small.bin', [1]), fileOf('large.bin', [1, 2], [3, 4])], '/memfs/in');

        await expect(mounted).rejects.toThrow('FS error');
        expect(files.size + open.size).toBe(0);
    });

    test('leaves nothing behind when a file can no longer be read', async () => {
        const { m, files, open } = makeModule(10);
        const gone = {
            name: 'gone.bin',
            stream: () => new ReadableStream({ pull: controller => controller.error(new Error('not readable')) }),
        };

        await expect(m.autoMountFiles([gone], '/memfs/in')).rejects.toThrow('not readable');
        expect(files.size + open.size).toBe(0);
    });
});
