import { createHash } from 'node:crypto';

export const creator = '3.8.7';
export const mac = 'native/engine/mac';
export const sha256 = data => createHash('sha256').update(data).digest('hex');
export const entryLimit = 1024 * 1024;

export function checkSize(file, size, total) {
    if (!size || size > entryLimit || total + size > 32 * entryLimit) {
        throw new Error('Expected nonempty Creator sources up to 1 MiB each and 32 MiB total: ' + file);
    }
    return total + size;
}

// Both sides supply the expected names. Archive metadata can never choose a destination.
export function layout(name, files) {
    if (typeof name !== 'string' || !/^[a-zA-Z][\w-]*$/.test(name)) throw new Error('Invalid Creator plugin name.');
    if (!Array.isArray(files)) throw new Error('List the Creator package destinations.');
    const seen = new Set();
    let script = false;
    let hook = false;
    let source = false;
    for (const file of files) {
        if (typeof file !== 'string' || !file.split('/').every(part => /^\w[\w.-]*$/.test(part) && !part.endsWith('.'))) {
            throw new Error('Unsafe Creator destination: ' + file);
        }
        const key = file.toLowerCase();
        if (seen.has(key)) throw new Error('Duplicate Creator destination: ' + file);
        seen.add(key);
        if (file.startsWith('assets/') && file.endsWith('.ts')) script = true;
        else if (/^native\/engine\/mac\/Pre[^/]+\.cmake$/.test(file)) hook = true;
        else if (file.startsWith(mac + '/') && file.slice(mac.length + 1).includes('/')) {
            if (/\.(?:c|cc|cpp|cxx|m|mm|rs)$/.test(file)) source = true;
            else if (!/\.(?:h|hh|hpp|hxx|inl)$/.test(file)) throw new Error('Invalid Creator source: ' + file);
        } else throw new Error('Invalid Creator destination: ' + file);
    }
    for (const file of seen) {
        for (let pos = file.indexOf('/'); pos !== -1; pos = file.indexOf('/', pos + 1)) {
            if (seen.has(file.slice(0, pos))) throw new Error('Conflicting Creator destination: ' + file);
        }
    }
    if (!script || !hook || !source) throw new Error('Include a TypeScript asset, a Pre*.cmake hook and a native source file.');
    return name + '.json';
}
