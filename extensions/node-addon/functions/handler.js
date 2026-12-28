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
function installed(owner, source, allowMissingOptional = false) {
    const name = packageName(source);
    // "string_decoder/" asks Node for the npm package, even when there is a builtin.
    const parts = (source === name + '/' ? name : source).split('/');
    if (!/^(?:@[\w.-]+\/)?[\w.-]+$/.test(name) || parts.some(part => !part || part === '.' || part === '..' || /[\\%?#:]/.test(part))) {
        throw new Error('Unsupported handler import: ' + source);
    }
    const file = path.join(owner, 'package.json');
    const manifest = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
    const optional = Object.hasOwn(manifest.optionalDependencies ?? {}, name) || manifest.peerDependenciesMeta?.[name]?.optional === true;
    if (!optional && !['dependencies', 'peerDependencies'].some(key => Object.hasOwn(manifest[key] ?? {}, name))) {
        throw new Error('Unsupported handler import. Declare a runtime dependency on ' + name);
    }
    for (let dir = owner; ; dir = path.dirname(dir)) {
        const dirOfPackage = path.join(dir, 'node_modules', name);
        if (existsSync(path.join(dirOfPackage, 'package.json'))) return dirOfPackage;
        if (dir === path.dirname(dir)) {
            if (optional && allowMissingOptional) return;
            throw new Error('Install the handler dependency ' + name);
        }
    }
}

function guarded(node) {
    for (let child = node; child.parent; child = child.parent) {
        if (child.parent.type === 'TryStatement' && child === child.parent.block && child.parent.handler) return true;
        if (child.parent.type.includes('Function')) break;
    }
    return false;
}

// In the deployed ES module typeof an unbound CommonJS file global is
// "undefined". Accept a read only on a branch that the same check rules out.
function guardedFileGlobal(node) {
    for (let child = node; child.parent; child = child.parent) {
        const parent = child.parent;
        const logical = parent.type === 'LogicalExpression' && child === parent.right && parent.operator !== '??';
        const conditional = parent.type === 'IfStatement' || parent.type === 'ConditionalExpression';
        if (!logical && (!conditional || child === parent.test)) continue;
        const test = logical ? parent.left : parent.test;
        if (test.type !== 'BinaryExpression' || !['==', '===', '!=', '!=='].includes(test.operator)) continue;
        const [type, literal] = test.left.operator === 'typeof' ? [test.left, test.right] : [test.right, test.left];
        if (type.operator !== 'typeof' || type.argument.name !== node.name || typeof literal.value !== 'string') continue;
        const equal = literal.value === 'undefined';
        const result = test.operator.startsWith('!') ? !equal : equal;
        const whenTrue = logical ? parent.operator === '&&' : child === parent.consequent;
        if (result !== whenTrue) return true;
    }
    return false;
}

// Inspect the dependency before CommonJS converts require calls to imports.
// A missing optional package must throw at the call site, inside the package's catch.
async function checkDependency(plugin, code, owner, runtime) {
    if (!/\b(?:__dirname|__filename|require)\b/.test(code)) return;
    let changed = false;
    const { codeEditor } = await plugin.parseAndWalk(code, {
        Identifier(node, { scope }) {
            const { name, parent } = node;
            if ((name !== '__dirname' && name !== '__filename') || scope.contains(name)) return;
            if (!parent.computed && (parent.property === node || (parent.key === node && !parent.shorthand))) return;
            if (parent.type === 'UnaryExpression' && parent.operator === 'typeof') return;
            if (guardedFileGlobal(node)) return;
            const { name: pkg } = JSON.parse(readFileSync(path.join(owner, 'package.json'), 'utf8'));
            throw new Error(`Dependency ${pkg} uses ${name}. List its files in runtimePackages.`);
        },
        CallExpression(node, { scope, codeEditor }) {
            const { callee, arguments: args } = node;
            const direct = callee.name === 'require' && !scope.contains('require');
            const method = callee.object?.name === 'module' && !callee.computed && callee.property.name === 'require' && !scope.contains('module');
            if ((!direct && !method) || args.length !== 1 || !guarded(node)) return;
            const source = args[0].type === 'TemplateLiteral' && !args[0].expressions.length ? args[0].quasis[0].value.cooked : args[0].value;
            if (typeof source !== 'string' || source.startsWith('.') || source.startsWith('#') || isBuiltin(source) || runtime.has(packageName(source))) return;
            if (installed(owner, source, true)) return;
            // Replace only the callee. The original module specifier stays in its argument position.
            codeEditor.overwrite(callee.start, callee.end,
                "(name => { throw Object.assign(new Error('Cannot find module ' + name), { code: 'MODULE_NOT_FOUND' }); })");
            changed = true;
        },
    }, { allowReturnOutsideFunction: true, collectScopes: true, codeEditor: true });
    if (changed) return { code: codeEditor.toString(), map: null };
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
    jsonSource(file, source);
}

function jsonSource(file, source = file) {
    const data = readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
    try {
        JSON.parse(data);
        return data;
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
    const required = new Set();

    function jsonAttribute(source, attributes) {
        if (Object.keys(attributes).some(key => key !== 'type' || attributes.type !== 'json')) {
            throw new Error('Unsupported import attributes for ' + source);
        }
        return attributes.type === 'json';
    }

    // Keep the package's own module context for require(), data and .node files.
    // Never replace a nested dependency with another version from the project.
    function external(source, owner, attributes) {
        const json = jsonAttribute(source, attributes);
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

    async function resolveId(source, importer, options) {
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
        // Let node-resolve apply package.json "imports" conditions. An internal
        // alias must still resolve to a file inside its own package.
        const internal = owner && source.startsWith('#');
        const folder = relative || internal ? owner : dependency(owner ?? root, source);
        if (relative) inside(folder, path.resolve(path.dirname(importer), source), source);
        if (!resolved) {
            if (!jsonAttribute(source, options.attributes)) return null;
            // Rollup gives attributed imports a separate identity. Reuse the
            // same JSON module for ESM imports and CommonJS require calls.
            const module = await this.resolve(source, importer, { ...options, attributes: {}, skipSelf: false });
            if (!module?.id.endsWith('.json')) throw new Error('Expected a JSON module for ' + source);
            return module;
        }
        if (resolved.external || !/\.(?:[cm]?js|json)$/.test(resolved.id)) {
            throw new Error('Expected an installed JavaScript or JSON module for ' + source);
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
            transform(code, id) {
                const owner = owners.get(id);
                if (owner) return checkDependency(this, code, owner, runtime);
            },
            moduleParsed({ id, ast }) {
                if (owners.has(id) || id.startsWith('\0')) return;
                for (const node of ast.body) {
                    const source = node.source?.value;
                    if (source !== 'crossbind/native' && !/^\.{1,2}\/.*\.(?:h|hpp|rs)$/.test(source)) continue;
                    for (const specifier of node.specifiers ?? []) {
                        const key = specifier.imported ?? (specifier.type === 'ExportSpecifier' && specifier.local);
                        const name = key?.name ?? key?.value;
                        if (name && name !== 'initNative') required.add(name);
                    }
                }
            },
            resolveImportMeta(property, { moduleId }) {
                // All importers have been parsed by the time Rollup renders the virtual module.
                if (moduleId === native && property === 'requiredBindings') return JSON.stringify([...required].sort());
            },
            resolveDynamicImport(source, importer, { attributes }) {
                if (typeof source === 'string') {
                    if (runtime.has(packageName(source))) return external(source, owners.get(importer), attributes);
                    return this.resolve(source, importer, { attributes, skipSelf: false });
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
                if (owners.has(id) && id.endsWith('.json')) {
                    // JSON.parse preserves "__proto__" as an ordinary key.
                    return 'export default JSON.parse(' + JSON.stringify(jsonSource(id)) + ');';
                }
                if (id !== native) return null;
                // All native declarations share one loader and one initialization per function instance.
                return {
                    syntheticNamedExports: 'bindings',
                    code: `import { createRequire } from 'node:module';
const ready = Promise.resolve(createRequire(import.meta.url)(${loader})());
export function initNative() { return ready; }
export const bindings = await ready;
for (const name of import.meta.requiredBindings) {
    if (!(name in bindings)) throw new Error('Missing native binding ' + name);
}`,
                };
            },
        },
        nodeResolve({ rootDir: root, exportConditions: ['node'], extensions: ['.js', '.mjs', '.cjs', '.json'] }),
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
