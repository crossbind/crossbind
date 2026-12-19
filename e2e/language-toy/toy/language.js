import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { writeIfChanged } from 'crossbind/kit';
import { toyFunctions, toyToC } from './toyc.js';

const HEADER = 'crossbind_embind.h';
let services = null;

// The C of each .toy file a project imports, in a folder of its cache beside a copy of crossbind's flat ABI header,
// which it includes from there: every link compiles it where it finds that folder, in a container or on this machine.
const generatedDir = (config) => path.join(config.paths.cache, 'toy');
const generatedOf = (config, file) => {
    const key = crypto.createHash('sha1').update(file).digest('hex').slice(0, 8);
    return path.join(generatedDir(config), `${path.basename(file, '.toy')}-${key}.c`);
};
const generatedFiles = (config) => {
    const dir = generatedDir(config);
    return fs.existsSync(dir) ? fs.readdirSync(dir).filter((name) => name.endsWith('.c')).sort().map((name) => path.join(dir, name)) : [];
};

// The names a .toy file exports; its C is written as they are read, as a header's bridge is.
function surface(file, { config }) {
    const real = fs.realpathSync(file);
    const source = fs.readFileSync(real, 'utf8');
    writeIfChanged(path.join(generatedDir(config), HEADER), fs.readFileSync(path.join(services.embindAbi.include, HEADER)));
    writeIfChanged(generatedOf(config, real), toyToC(source, real, path.basename(real)));
    return toyFunctions(source, real).map(({ name }) => name);
}

// What a final link takes of toy: its C, which the link compiles with the target's own compiler. The flat ABI's
// adapter is crossbind's, added once to a link whose languages speak it.
function link(target, { config }) {
    const files = generatedFiles(config);
    if (files.length === 0) return { isPresent: false };
    return {
        isPresent: true, archives: [], whole: [], keep: [], wasmFlags: [], stack: null, sources: () => files, systemLibs: [],
    };
}

const toyFilesUnder = (root) => (fs.existsSync(root)
    ? fs.readdirSync(root, { withFileTypes: true, recursive: true })
        .filter((entry) => entry.isFile() && entry.name.endsWith('.toy'))
        .map((entry) => path.join(entry.parentPath, entry.name))
    : []);

// The role crossbind asks of a language, with what toy has: no packages, no import scheme and no tool of its own.
export default Object.freeze({
    name: 'toy',
    files: Object.freeze(['toy']),
    schemes: Object.freeze([]),
    // The flat binding ABI's version toyc writes for.
    abi: 1,
    connect: (given) => {
        services = given;
    },
    surface,
    link,
    inputs: ({ roots = [] } = {}) => roots.flatMap(toyFilesUnder),
});
