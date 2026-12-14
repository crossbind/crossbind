import cpp from './crossbind.extension.js';

function folders(key, value) {
    const names = Array.isArray(value) ? value : [value];
    if (!names.length || names.some(name => typeof name !== 'string' || !name)) {
        throw new Error(`crossbind: cpp's ${key} needs a folder or a list of folders.`);
    }
    return names;
}

export default function extension(options = {}) {
    const { headerDir, moduleDir, ...rest } = options;
    if ('paths' in rest) throw new Error('crossbind: use headerDir and moduleDir in cpp().');
    const paths = {};
    if (headerDir !== undefined) paths.header = folders('headerDir', headerDir);
    if (moduleDir !== undefined) paths.module = folders('moduleDir', moduleDir);
    const translated = Object.keys(paths).length ? { ...rest, paths } : rest;
    return { ...cpp(Object.keys(translated).length ? translated : undefined), contract: 13 };
}
