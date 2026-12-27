/* global WorkerGlobalScope */
import * as Comlink from 'comlink';

const STATIC_PATHS = {
    opfs: '/opfs',
    memfs: '/memfs',
};

const isWorkerScope = typeof WorkerGlobalScope !== 'undefined'
    && typeof self !== 'undefined'
    && self instanceof WorkerGlobalScope;

const isBrowserSupportOPFS = typeof navigator !== 'undefined'
    && navigator.storage
    && navigator.storage.getDirectory;

// Presence of the API does not guarantee a working backend: Playwright's WebKit
// rejects getDirectory() with UnknownError, and storage-restricted contexts
// reject too. false only after the onModuleReady preflight actually failed.
let isOpfsFunctional = true;

// In a module without threads only C++ can wait for OPFS (JSPI), so what the page asks of files there goes through the
// browser's own handles.
let isOpfsAsync = false;
const usesHandles = (path) => isOpfsAsync && `${path}/`.startsWith(`${STATIC_PATHS.opfs}/`);

async function opfsFolder(path, create = false) {
    let folder = await navigator.storage.getDirectory();
    for (const name of path.split('/').slice(2).filter(Boolean)) folder = await folder.getDirectoryHandle(name, { create });
    return folder;
}

async function opfsFile(path, create = false) {
    const at = path.lastIndexOf('/');
    return (await opfsFolder(path.slice(0, at), create)).getFileHandle(path.slice(at + 1), { create });
}

async function listOpfs(path) {
    const files = [];
    for await (const [name, handle] of (await opfsFolder(path)).entries()) {
        const fullPath = `${path}/${name}`;
        if (handle.kind === 'directory') files.push(...await listOpfs(fullPath));
        else files.push({ path: fullPath, size: (await handle.getFile()).size });
    }
    return files;
}

async function openToWrite(FS, path) {
    if (!usesHandles(path)) {
        const stream = FS.open(path, 'w');
        return { write: (bytes, at) => FS.write(stream, bytes, 0, bytes.length, at), close: () => FS.close(stream) };
    }
    const handle = await (await opfsFile(path, true)).createSyncAccessHandle();
    handle.truncate(0);
    return { write: (bytes, at) => handle.write(bytes, { at }), close: () => handle.close() };
}

async function removeFile(FS, path) {
    const at = path.lastIndexOf('/');
    if (usesHandles(path)) await (await opfsFolder(path.slice(0, at))).removeEntry(path.slice(at + 1));
    else FS.unlink(path);
}

export default {
    extendModule(m, config) {
        // Hand the pthread spawn script to the glue via a crossbind-specific key. Using emscripten's
        // own mainScriptUrlOrBlob aborts emsdk 6 debug builds ("supplied but not included in
        // INCOMING_MODULE_JS_API") on single-thread targets; a custom key is not validated, and
        // The browser output rewrites the pthread bootstrap to read it (falling back to _scriptName).
        const pthreadScript = config.paths.worker || config.paths.js;
        if (pthreadScript) {
            m.crossbindMainScript = m.locateFile(pthreadScript);
        }

        m.getDefaultPath = () => STATIC_PATHS[(config.fs?.opfs !== false && isOpfsFunctional) ? 'opfs' : 'memfs'];

        m.getFinalPath = function getFinalPath(path) {
            let returnPath = path;
            if (!path.startsWith('/')) {
                throw new Error(`Path ${path} does not start with /`);
            }

            const opfsConfigured = config.fs?.opfs !== false;

            let backend;
            Object.entries(STATIC_PATHS).forEach(([key, value]) => {
                if (path.startsWith(value)) {
                    backend = key;
                }
            });
            if (!backend) {
                throw new Error(`Path ${path} does not start with any of the static paths: ${Object.values(STATIC_PATHS).join(', ')}`);
            }
            if (backend === 'opfs' && !opfsConfigured) {
                throw new Error(`Path ${path} starts with ${STATIC_PATHS.opfs} but OPFS is disabled. Enable fs.opfs in config to mount under ${STATIC_PATHS.opfs}/.`);
            }
            if (backend === 'opfs' && !isWorkerScope) {
                throw new Error(`Path ${path} starts with ${STATIC_PATHS.opfs} but OPFS is only available inside a Worker scope. Enable useWorker or mount under ${STATIC_PATHS.memfs}/ instead. Falling back to ${STATIC_PATHS.memfs}/.`);
            }
            if (backend === 'opfs' && (!isBrowserSupportOPFS || !isOpfsFunctional)) {
                console.error(`Path ${path} starts with ${STATIC_PATHS.opfs} but OPFS is not usable in this browser. Falling back to ${STATIC_PATHS.memfs}/.`);
                returnPath = returnPath.replace(STATIC_PATHS.opfs, STATIC_PATHS.memfs);
            }

            return returnPath;
        };

        m.getRandomPath = function getRandomPath(startPath = m.getDefaultPath()) {
            const appName = config.general?.name;
            const rand = Math.floor(Math.random() * 1000000);
            const path = m.getFinalPath(`${startPath}/${appName}/automounted/${rand}`);
            if (usesHandles(path)) return opfsFolder(path, true).then(() => path);
            m.FS.mkdirTree(path);
            return path;
        };

        m.autoMountFiles = async function autoMountFiles(files, parentPath = null) {
            if (files.length === 0) return [];

            const mountPath = parentPath ? m.getFinalPath(parentPath) : await m.getRandomPath();
            if (!usesHandles(mountPath)) m.FS.mkdirTree(mountPath);

            const paths = [];
            try {
                for (const f of files) {
                    const filePath = `${mountPath}/${f.name}`;
                    const file = await openToWrite(m.FS, filePath);
                    paths.push(filePath);
                    try {
                        const reader = f.stream().getReader();
                        let offset = 0;

                        while (true) {
                            const { done, value } = await reader.read();
                            if (done) break;
                            file.write(value, offset);
                            offset += value.length;
                        }
                    } finally {
                        // OPFS deletes no file that is open.
                        file.close();
                    }
                }
            } catch (e) {
                // The caller gets no path to delete, and OPFS keeps a file across visits.
                for (const path of paths) await removeFile(m.FS, path);
                throw e;
            }
            return paths;
        };

        m.getFileBytes = function getFileBytes(path) {
            if (!path) return new Uint8Array();
            if (usesHandles(path)) return opfsFile(path).then((handle) => handle.getFile()).then((file) => file.arrayBuffer()).then((bytes) => new Uint8Array(bytes));
            return m.FS.readFile(path, { encoding: 'binary' });
        };

        m.getFileList = function getFileList(path = m.getDefaultPath()) {
            if (usesHandles(path)) return listOpfs(path);
            const lists = [];
            for (const name of m.FS.readdir(path)) {
                if (name === '.' || name === '..') continue;
                const fullPath = path === '/' ? `/${name}` : `${path}/${name}`;
                const stat = m.FS.stat(fullPath);
                const type = stat.mode & 0o170000;
                if (type === 0o040000) {
                    lists.push(m.getFileList(fullPath));
                } else if (type === 0o100000) {
                    lists.push([{ path: fullPath, size: stat.size }]);
                }
            }
            return lists.some((list) => list instanceof Promise) ? Promise.all(lists).then((all) => all.flat()) : lists.flat();
        };

        m._createVector = function _createVector(className, array = []) {
            const vector = m.toVector(className, array);
            return Comlink.proxy(vector);
        };
    },

    async onModuleReady(m, config) {
        const appName = config.general?.name;
        try {
            m.FS.mkdirTree(`${STATIC_PATHS.memfs}/${appName}/automounted`);
        } catch (e) {
            console.error(e);
        }

        const init = m.crossbind_init_opfs ?? m.crossbind_init_opfs_async;
        if (isWorkerScope && config.fs?.opfs === true && !init) {
            throw new Error("crossbind: fs.opfs needs a module with threads (threading: 'mt') or one linked with -sJSPI (linkFlags: ['-sJSPI']).");
        }
        if (!(isWorkerScope && isBrowserSupportOPFS && config.fs?.opfs !== false && init)) return;

        const needsJspi = init === m.crossbind_init_opfs_async;
        if (needsJspi && !('Suspending' in WebAssembly)) {
            isOpfsFunctional = false;
            console.error(`OPFS without threads needs JSPI, which this browser does not have. Falling back to ${STATIC_PATHS.memfs}/.`);
            return;
        }

        // crossbind_init_opfs() blocks until the OPFS root opens; if the backend is
        // broken, that rejection is swallowed inside the WASMFS proxy pthread and
        // init deadlocks with no signal. Probe the root here first instead.
        try {
            await navigator.storage.getDirectory();
        } catch (error) {
            isOpfsFunctional = false;
            console.error(`OPFS is present but not functional in this environment (${error}). Falling back to ${STATIC_PATHS.memfs}/.`);
            return;
        }

        await init();
        isOpfsAsync = needsJspi;
        if (appName) {
            const appDir = `${STATIC_PATHS.opfs}/${appName}/automounted`;
            try {
                if (isOpfsAsync) await opfsFolder(appDir, true);
                else m.FS.mkdirTree(appDir);
            } catch (e) {
                console.error(e);
            }
        }
    },
};

export { STATIC_PATHS, isWorkerScope, isBrowserSupportOPFS };
