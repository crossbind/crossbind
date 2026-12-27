import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

// The browser's own storage, as its handles show it.
class Stored {
    kind = 'file';

    bytes = [];

    async getFile() {
        const { bytes } = this;
        return { size: bytes.length, arrayBuffer: async () => Uint8Array.from(bytes).buffer };
    }

    async createSyncAccessHandle() {
        if (this.isOpen) throw new Error('the file is open');
        this.isOpen = true;
        return {
            truncate: (size) => { this.bytes.length = size; },
            write: (bytes, { at }) => {
                if (at + bytes.length > 4) throw new Error('no room');
                bytes.forEach((byte, i) => { this.bytes[at + i] = byte; });
            },
            close: () => { this.isOpen = false; },
        };
    }
}

class Folder {
    kind = 'directory';

    children = new Map();

    async getHandle(name, Class, create) {
        if (!this.children.has(name)) {
            if (!create) throw new Error(`no ${name}`);
            this.children.set(name, new Class());
        }
        return this.children.get(name);
    }

    getDirectoryHandle = (name, { create = false } = {}) => this.getHandle(name, Folder, create);

    getFileHandle = (name, { create = false } = {}) => this.getHandle(name, Stored, create);

    async removeEntry(name) {
        if (this.children.get(name).isOpen) throw new Error('the file is open');
        this.children.delete(name);
    }

    async* entries() {
        yield* this.children.entries();
    }
}

let root;
let errors;
const namesIn = (path) => path.split('/').filter(Boolean).reduce((folder, name) => folder.children.get(name), root);

// Emscripten's FS with a /memfs of one file, and an /opfs it lists but cannot read.
const FS = {
    mkdirTree(path) { if (path.startsWith('/opfs')) throw new Error('FS cannot wait'); },
    readdir: (path) => ({ '/': ['.', '..', 'memfs', 'opfs'], '/memfs': ['.', '..', 'a.txt'] })[path],
    stat: (path) => ({ mode: path.endsWith('.txt') ? 0o100000 : 0o040000, size: 7 }),
};

async function start(functions, { opfs, hasJspi = true, isWorker = true } = {}) {
    vi.resetModules();
    vi.stubGlobal('self', {});
    if (isWorker) vi.stubGlobal('WorkerGlobalScope', Object);
    vi.stubGlobal('navigator', { storage: { getDirectory: async () => root } });
    vi.stubGlobal('WebAssembly', hasJspi ? { Suspending: class {} } : {});
    const { default: fsBrowser } = await import('../src/runtime/adapters/fs-browser.js');
    const config = { paths: {}, general: { name: 'app' }, fs: { opfs } };
    const m = { FS, ...functions };
    fsBrowser.extendModule(m, config);
    await fsBrowser.onModuleReady(m, config);
    return m;
}

beforeEach(() => {
    root = new Folder();
    errors = vi.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

const file = (name, ...chunks) => ({
    name,
    stream: () => new ReadableStream({
        start(controller) {
            for (const chunk of chunks) controller.enqueue(Uint8Array.from(chunk));
            controller.close();
        },
    }),
});

describe('OPFS in a module without threads that is linked with -sJSPI', () => {
    const init = () => ({ crossbind_init_opfs_async: vi.fn(async () => {}) });

    test('is ready when the module is, with the app\'s folder', async () => {
        const functions = init();
        const m = await start(functions, { opfs: true });

        expect(functions.crossbind_init_opfs_async).toHaveBeenCalledOnce();
        expect(m.getDefaultPath()).toBe('/opfs');
        expect(namesIn('/app/automounted')).toBeInstanceOf(Folder);
    });

    test('takes the page\'s files, lists them and gives them back', async () => {
        const m = await start(init(), { opfs: true });

        const paths = await m.autoMountFiles([file('a.bin', [1, 2], [3]), file('b.bin', [4])], '/opfs/in/deep');

        expect(paths).toEqual(['/opfs/in/deep/a.bin', '/opfs/in/deep/b.bin']);
        expect(await m.getFileBytes(paths[0])).toEqual(Uint8Array.of(1, 2, 3));
        expect(await m.getFileList()).toEqual([{ path: paths[0], size: 3 }, { path: paths[1], size: 1 }]);
        expect(await m.getFileList('/opfs/in')).toHaveLength(2);
    });

    test('leaves nothing behind when there is no room for a file', async () => {
        const m = await start(init(), { opfs: true });

        await expect(m.autoMountFiles([file('small.bin', [1]), file('large.bin', [1, 2], [3, 4, 5])], '/opfs/in')).rejects.toThrow('no room');

        expect(namesIn('/in').children.size).toBe(0);
    });

    test('a random folder is there for C++ to write in', async () => {
        const m = await start(init(), { opfs: true });

        const path = await m.getRandomPath();

        expect(path).toMatch(/^\/opfs\/app\/automounted\/\d+$/);
        expect(namesIn(path.slice('/opfs'.length))).toBeInstanceOf(Folder);
        expect(await m.autoMountFiles([file('a.bin', [1])])).toHaveLength(1);
    });

    test('is listed with the rest from the root', async () => {
        const m = await start(init(), { opfs: true });
        await m.autoMountFiles([file('b.bin', [4])], '/opfs/in');

        expect(await m.getFileList('/')).toEqual([{ path: '/memfs/a.txt', size: 7 }, { path: '/opfs/in/b.bin', size: 1 }]);
        expect(m.getFileList('/memfs')).toEqual([{ path: '/memfs/a.txt', size: 7 }]);
    });

    test('is memory in a browser without JSPI, which the console says', async () => {
        const functions = init();
        const m = await start(functions, { opfs: true, hasJspi: false });

        expect(functions.crossbind_init_opfs_async).not.toHaveBeenCalled();
        expect(m.getDefaultPath()).toBe('/memfs');
        expect(errors.mock.calls.join()).toMatch(/JSPI.*\/memfs/);
    });

    test('is off unless the app asks for it', async () => {
        const functions = init();
        const m = await start(functions, { opfs: false });

        expect(functions.crossbind_init_opfs_async).not.toHaveBeenCalled();
        expect(m.getDefaultPath()).toBe('/memfs');
    });
});

describe('OPFS in a module', () => {
    test('that cannot wait for it fails the start and names both ways to have it', async () => {
        await expect(start({}, { opfs: true })).rejects.toThrow(/threading: 'mt'.*-sJSPI/);
    });

    test('that runs on the page is not asked for', async () => {
        await expect(start({}, { opfs: true, isWorker: false })).resolves.toBeDefined();
    });

    test('with threads goes through its FS', async () => {
        const made = vi.spyOn(FS, 'mkdirTree').mockImplementation(() => {});
        const crossbindInitOpfs = vi.fn();
        const m = await start({ crossbind_init_opfs: crossbindInitOpfs }, { opfs: true, hasJspi: false });

        expect(crossbindInitOpfs).toHaveBeenCalledOnce();
        expect(made).toHaveBeenCalledWith('/opfs/app/automounted');
        expect(m.getRandomPath()).toMatch(/^\/opfs\/app\/automounted\/\d+$/);
    });
});
