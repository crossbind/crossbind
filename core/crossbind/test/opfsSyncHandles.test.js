import { describe, expect, test } from 'vitest';
import { openSyncHandles } from '@crossbind/extension-wasm/glue/opfsSyncHandles.js';

// wasmfsOPFSCreateAsyncAccessHandle as emscripten 6.0.13 writes it into a release and a debug loader without threads.
const RELEASE = 'var wasmfsOPFSCreateAsyncAccessHandle=fileHandle=>new FileSystemAsyncAccessHandle(fileHandle);';
const DEBUG = [
    'var wasmfsOPFSCreateAsyncAccessHandle = (fileHandle) => {',
    '      return new FileSystemAsyncAccessHandle(fileHandle);',
    '    };',
].join('\n');

describe('openSyncHandles', () => {
    test.each([['release', RELEASE], ['debug', DEBUG]])('a %s loader opens the sync handle where the browser has one', async (_, loader) => {
        const { text, missed } = openSyncHandles(loader);
        const open = new Function(`class FileSystemAsyncAccessHandle { constructor(of) { this.of = of; } } ${text}; return wasmfsOPFSCreateAsyncAccessHandle;`)();
        const inPage = { name: 'a.txt' };

        expect(missed).toBe(false);
        expect(await open({ createSyncAccessHandle: async () => 'sync' })).toBe('sync');
        expect((await open(inPage)).of).toBe(inPage);
    });

    test('reports a loader that opens its handles another way, and ignores one without OPFS', () => {
        expect(openSyncHandles('class FileSystemAsyncAccessHandle{} openHandle(FileSystemAsyncAccessHandle)').missed).toBe(true);
        expect(openSyncHandles('var unrelated=1;')).toEqual({ text: 'var unrelated=1;', missed: false });
        expect(openSyncHandles("var missingLibrarySymbols = [\n  'FileSystemAsyncAccessHandle',\n];").missed).toBe(false);
    });
});
