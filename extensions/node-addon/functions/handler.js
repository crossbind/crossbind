import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, realpathSync, statSync } from 'node:fs';
import { isBuiltin } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const native = '\0crossbind:function-bindings';

function inside(root, file, source) {
    const relative = path.relative(root, file);
    if (path.isAbsolute(relative) || relative === '..' || relative.startsWith('..' + path.sep)) {
        throw new Error('Handler file outside the project or its package: ' + source);
    }
    if (relative.split(path.sep).includes('node_modules')) throw new Error('Unsupported package import: ' + source);
}

function packageName(source) {
    return source.split('/').slice(0, source.startsWith('@') ? 2 : 1).join('/');
}

// Resolve only dependencies declared by the importing package.
function installed(owner, source) {
    const parts = source.split('/');
    const name = packageName(source);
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
        if (existsSync(path.join(dirOfPackage, 'package.json'))) return dirOfPackage;
        if (dir === path.dirname(dir)) throw new Error('Install the handler dependency ' + name);
    }
}

// A pnpm link may point at the store, so check files against the resolved package directory.
export function dependency(owner, source) {
    return realpathSync(installed(owner, source));
}

// Exports can map an extensionless specifier to any file. Node resolves those
// URLs even when the ESM loader will refuse their format or import attributes.
function checkModule(source, file, json, bindings) {
    if (!file.endsWith('.json')) {
        if (!/\.[cm]?js$/.test(file)) throw new Error('Unsupported runtime module ' + source + ' (' + file + ')');
        if (json) throw new Error('Remove the JSON import attribute from ' + source);
        return;
    }
    if (!json) throw new Error("Import " + source + " with { type: 'json' }.");
    if (Object.hasOwn(bindings, source) && bindings[source].some(key => key !== 'default' && key !== '*')) {
        throw new Error('JSON module ' + source + ' has only a default export.');
    }
    const data = readFileSync(file, 'utf8');
    try {
        JSON.parse(data.replace(/^\uFEFF/, ''));
    } catch {
        throw new Error('Invalid JSON module ' + source);
    }
}

function checkEntries(root, requests, runtimePackages, arches, bindings) {
    if (!requests.size) return;
    // Use Node's ESM conditions and exports maps without executing dependencies. The
    // child gives import.meta.resolve the project's location, even for linked packages.
    const resolve = [
        "import { readFileSync } from 'node:fs';",
        "const sources = JSON.parse(readFileSync(0, 'utf8'));",
        'process.stdout.write(JSON.stringify(sources.map(source => {',
        '    try { return { url: import.meta.resolve(source) }; }',
        '    catch (error) { return { code: error.code }; }',
        '})));',
    ].join('\n');
    const sources = [...requests.keys()];
    const entries = JSON.parse(execFileSync(process.execPath, ['--preserve-symlinks', '--input-type=module', '--eval', resolve], {
        cwd: root, env: {}, input: JSON.stringify(sources), encoding: 'utf8', timeout: 15000,
    }));
    for (const [index, source] of sources.entries()) {
        const { folder, json } = requests.get(source);
        const { url, code } = entries[index];
        if (!url) throw new Error('Cannot resolve runtime package import ' + source + ': ' + code);
        const file = fileURLToPath(url);
        inside(folder, file, source);
        if (!statSync(file, { throwIfNoEntry: false })?.isFile()) throw new Error('Missing runtime package entry ' + file);
        inside(realpathSync(folder), realpathSync(file), source);
        const entry = path.relative(folder, file).split(path.sep).join('/');
        const list = runtimePackages[packageName(source)];
        for (const arch of arches) {
            if (entry === 'package.json') continue;
            if (!Array.isArray(list) || !list.some(item => typeof item === 'string' && item.replaceAll('{arch}', arch) === entry)) {
                throw new Error('Include ' + entry + ' in runtimePackages for ' + source + ' on ' + arch);
            }
        }
        checkModule(source, file, json, bindings);
    }
}

export async function handlerSource(project, handler, entry, runtimePackages = {}, arches = ['x64', 'arm64'], prebuilt) {
    if (typeof handler !== 'string' || path.isAbsolute(handler) || !handler.endsWith('.mjs')) {
        throw new Error('Expected a project-relative .mjs handler.');
    }
    const root = realpathSync(project.root);
    const loader = JSON.stringify('./' + project.name + '.native.cjs');
    const owners = new Map();
    const runtime = new Set(Object.keys(runtimePackages));
    const requests = new Map();

    // Keep the package's own module context for require(), data and .node files.
    // Never replace a nested dependency with another version from the project.
    function external(source, owner, attributes) {
        if (Object.keys(attributes).some(key => key !== 'type' || attributes.type !== 'json')) {
            throw new Error('Unsupported import attributes for ' + source);
        }
        const json = attributes.type === 'json';
        const previous = requests.get(source);
        if (previous && previous.json !== json) throw new Error('Inconsistent import attributes for ' + source);
        const folder = previous?.folder ?? installed(root, source);
        if (owner && dependency(owner, source) !== realpathSync(folder)) {
            throw new Error('Conflicting runtime package versions for ' + source);
        }
        requests.set(source, { folder, json });
        return { id: source, external: true };
    }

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
        // Prebuilt projects may ship only a loader and binary, with no headers or Rust sources.
        if (source === 'crossbind/native') {
            if (owner || prebuilt === undefined) throw new Error('Use crossbind/native only in a prebuilt function’s own sources.');
            return native;
        }
        if (runtime.has(packageName(source))) return external(source, owner, options.attributes);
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

    // Discovering the function extension must not load the host's native Rollup binary.
    const { default: commonjs } = await import('@rollup/plugin-commonjs');
    const { nodeResolve } = await import('@rollup/plugin-node-resolve');
    const { rollup } = await import('rollup');
    const build = await rollup({
        input: handler,
        onwarn(warning, warn) {
            // An unresolved import would otherwise become an external in a package with no node_modules.
            if (warning.code === 'UNRESOLVED_IMPORT' || warning.code === 'INVALID_IMPORT_ATTRIBUTE') throw new Error(warning.message);
            warn(warning);
        },
        plugins: [{
            name: 'crossbind-function',
            resolveId,
            resolveDynamicImport(source, importer, { attributes }) {
                if (typeof source === 'string') {
                    if (runtime.has(packageName(source))) return external(source, owners.get(importer), attributes);
                    return this.resolve(source, importer);
                }
                if (!runtime.size || owners.has(importer)) {
                    throw new Error('Handler dynamic imports require a string literal or configured runtimePackages.');
                }
                for (const name of runtime) external(name, undefined, attributes);
                return null;
            },
            renderDynamicImport({ targetModuleId }) {
                if (targetModuleId !== null) return null;
                // Never pass an unchecked request value to Node's file, URL or builtin module resolver.
                return {
                    left: `(async (name, options) => {
    if (!${JSON.stringify([...runtime])}.includes(name)) throw new TypeError('Unknown function runtime package.');
    return import(name, options);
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
        if (chunk.imports.some(id => !isBuiltin(id) && !requests.has(id))) throw new Error('Unbundled dependency in ' + handler);
        checkEntries(root, requests, runtimePackages, arches, chunk.importedBindings);
        return chunk.code;
    } finally {
        await build.close();
    }
}
