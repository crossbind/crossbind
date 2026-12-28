import { existsSync, readFileSync, realpathSync, statSync } from 'node:fs';
import { isBuiltin } from 'node:module';
import path from 'node:path';
import commonjs from '@rollup/plugin-commonjs';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import { rollup } from 'rollup';

const native = '\0crossbind:function-bindings';

function inside(root, file, source) {
    const relative = path.relative(root, file);
    if (path.isAbsolute(relative) || relative === '..' || relative.startsWith('..' + path.sep)) {
        throw new Error('Handler file outside the project or its package: ' + source);
    }
    if (relative.split(path.sep).includes('node_modules')) throw new Error('Unsupported package import: ' + source);
}

// Resolve only dependencies declared by the importing package. A pnpm link may point at
// the store, so validate the actual files against the resolved package directory.
export function dependency(owner, source) {
    const parts = source.split('/');
    const name = parts.slice(0, source.startsWith('@') ? 2 : 1).join('/');
    if (!/^(?:@[\w.-]+\/)?[\w.-]+$/.test(name) || parts.some(part => !part || part === '.' || part === '..' || /[\\%?#:]/.test(part))) {
        throw new Error('Unsupported handler import: ' + source);
    }
    const file = path.join(owner, 'package.json');
    const manifest = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
    if (!['dependencies', 'optionalDependencies', 'peerDependencies'].some(key => Object.hasOwn(manifest[key] ?? {}, name))) {
        throw new Error('Unsupported handler import. Declare a runtime dependency on ' + name);
    }
    for (let dir = owner; ; dir = path.dirname(dir)) {
        const dirOfPackage = path.join(dir, 'node_modules', name);
        if (existsSync(path.join(dirOfPackage, 'package.json'))) return realpathSync(dirOfPackage);
        if (dir === path.dirname(dir)) throw new Error('Install the handler dependency ' + name);
    }
}

export async function handlerSource(project, handler, entry, runtimePackages = {}) {
    if (typeof handler !== 'string' || path.isAbsolute(handler) || !handler.endsWith('.mjs')) {
        throw new Error('Expected a project-relative .mjs handler.');
    }
    const root = realpathSync(project.root);
    const loader = JSON.stringify('./' + project.name + '.native.cjs');
    const owners = new Map();
    const runtime = new Set(Object.keys(runtimePackages));

    function local(base, source) {
        const candidate = path.resolve(base, source);
        inside(root, candidate, source);
        const file = realpathSync(candidate);
        inside(root, file, source);
        if (!statSync(file).isFile()) throw new Error('Expected a local handler source file: ' + source);
        return file;
    }

    function resolveId(source, importer, options) {
        if (!importer) return local(root, source);
        if (isBuiltin(source)) return { id: source, external: true };
        // node-resolve calls back with the file it selected for this specifier.
        const { resolved, importee } = options.custom?.['node-resolve'] ?? {};
        if (resolved) source = importee;
        const owner = owners.get(importer);
        // Keep a selected package's own module context for runtime require(), data and .node files.
        // Do not silently replace a nested dependency with another version from the project.
        if (runtime.has(source)) {
            const folder = dependency(root, source);
            if (owner && dependency(owner, source) !== folder) {
                throw new Error('Conflicting runtime package versions for ' + source);
            }
            return { id: source, external: true };
        }
        const relative = source.startsWith('./') || source.startsWith('../');
        if (!owner && relative) {
            const file = local(path.dirname(importer), source);
            if (/\.(?:h|hpp|rs)$/.test(file)) return native;
            if (/\.m?js$/.test(file)) return file;
            throw new Error('Unsupported handler import: ' + source);
        }
        const folder = relative ? owner : dependency(owner ?? root, source);
        if (relative) inside(folder, path.resolve(path.dirname(importer), source), source);
        if (!resolved) return null;
        if (resolved.external || !/\.[cm]?js$/.test(resolved.id)) {
            throw new Error('Expected an installed JavaScript module for ' + source);
        }
        const file = realpathSync(resolved.id);
        inside(folder, file, source);
        owners.set(file, folder);
        return { ...resolved, id: file };
    }

    const build = await rollup({
        input: handler,
        onwarn(warning, warn) {
            // An unresolved import would otherwise become an external in a package with no node_modules.
            if (warning.code === 'UNRESOLVED_IMPORT') throw new Error(warning.message);
            warn(warning);
        },
        plugins: [{
            name: 'crossbind-function',
            resolveId,
            resolveDynamicImport(source, importer) {
                if (typeof source === 'string') return this.resolve(source, importer);
                if (!runtime.size || owners.has(importer)) {
                    throw new Error('Handler dynamic imports require a string literal or configured runtimePackages.');
                }
                return null;
            },
            renderDynamicImport({ targetModuleId }) {
                if (targetModuleId !== null) return null;
                // Never pass an unchecked request value to Node's file, URL or builtin module resolver.
                return {
                    left: `(async name => {
    if (!${JSON.stringify([...runtime])}.includes(name)) throw new TypeError('Unknown function runtime package.');
    return import(name);
})(`,
                    right: ')',
                };
            },
            load(id) {
                if (id !== native) return null;
                // All native declarations share one loader and one initialization per function instance.
                return {
                    syntheticNamedExports: 'bindings',
                    code: `import { createRequire } from 'node:module';
const initNative = createRequire(import.meta.url)(${loader});
export const bindings = await initNative();`,
                };
            },
        },
        nodeResolve({ rootDir: root, exportConditions: ['node'], extensions: ['.js', '.mjs', '.cjs'] }),
        commonjs({ ignoreTryCatch: false })],
    });
    try {
        const { output: [chunk] } = await build.generate({ format: 'es', inlineDynamicImports: true });
        if (!chunk.exports.includes(entry)) throw new Error(`Expected ${handler} to export ${entry}.`);
        if (chunk.imports.some(id => !isBuiltin(id) && !runtime.has(id))) throw new Error('Unbundled dependency in ' + handler);
        return chunk.code;
    } finally {
        await build.close();
    }
}
