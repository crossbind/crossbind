import upath from 'upath';
import { inWords } from './extensionGraph.js';
import logger from './logger.js';

// What the graph declares to an extension, as conan({ zlib: '1.3.2' }) declares zlib to conan, one declaration a
// package: equal ones are one; others the extension's combine settles, seeing each with its declarer and whether that
// is the root; an extension without one takes the root's, and stops where the root declares none.

const shown = (spec) => (typeof spec === 'string' ? spec : JSON.stringify(spec));
const isSame = (a, b) => JSON.stringify(a) === JSON.stringify(b);

function settled(descriptor, pkg, declarations) {
    if (declarations.every(({ spec }) => isSame(spec, declarations[0].spec))) return declarations[0].spec;
    const { name, combine } = descriptor;
    const listed = inWords(declarations.map(({ spec, via }) => `${shown(spec)} (${via})`));
    const way = `Declare ${pkg} in crossbind.config.js's ${name}({ … }) with what to build.`;
    let spec;
    if (combine) {
        try {
            spec = combine(pkg, declarations);
        } catch (error) {
            throw new Error(`crossbind: ${name}: ${pkg}: ${listed}: ${error.message.replace(/\.$/, '')}. ${way}`, { cause: error });
        }
    } else {
        spec = declarations.find(({ isRoot }) => isRoot)?.spec;
        if (spec === undefined) throw new Error(`crossbind: ${name}: ${pkg}: ${listed}, which ${name} does not combine. ${way}`);
    }
    logger.info(`crossbind: ${name}: ${pkg}: ${listed}; ${shown(spec)} used.`);
    return spec;
}

export default function combineDeclarations(nodes, resolved) {
    return Object.fromEntries(resolved.flatMap((descriptor) => {
        const declaring = nodes.filter((node) => node.descriptor.name === descriptor.name && node.descriptor.packages);
        if (declaring.length === 0) return [];
        const byPackage = new Map();
        declaring.forEach(({ descriptor: { packages }, via, isRoot }) => Object.entries(packages).forEach(([pkg, spec]) => {
            byPackage.set(pkg, [...(byPackage.get(pkg) ?? []), { spec, via, isRoot }]);
        }));
        const packages = Object.fromEntries([...byPackage].map(([pkg, declarations]) => [pkg, settled(descriptor, pkg, declarations)]));
        return [[descriptor.name, packages]];
    }));
}

// What the graph's calls give each extension that is no library, by the one that declares it, as cpp({ publicHeaders })
// in gdal's descriptor gives cpp gdal's own settings: its name, whether it is the root, and its folder, which a path it
// gives is relative to.
export function declaredOptions(nodes) {
    const byName = new Map();
    nodes.filter(({ descriptor }) => !descriptor.library && descriptor.options !== undefined).forEach(({
        descriptor, via, isRoot, fromDir,
    }) => byName.set(descriptor.name, [...(byName.get(descriptor.name) ?? []), { via, isRoot, dir: upath.normalize(fromDir), options: descriptor.options }]));
    return Object.fromEntries(byName);
}
