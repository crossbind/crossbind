import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const SOURCE_EXTENSIONS = new Set(['.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs', '.mts', '.cts', '.vue', '.svelte', '.html', '.astro', '.mdx']);
// Skip root outputs, while allowing source folders named e.g. src/build or src/android.
const ROOT_OUTPUTS = new Set(['dist', 'build', 'ios', 'android', 'Pods', 'target']);
const IMPORT = /\b(?:from|import\s*\(?|require\s*\()\s*(['"])([^'"\n]+)\1/g;
// A comment marker inside a literal, or after a backslash as in a regex literal, is text. A comment, and an import or
// export of types alone, load no module, as a framework's config naming its type does.
const LITERAL_OR_COMMENT = /"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`|(?<!\\)\/\*[\s\S]*?\*\/|(?<!\\)\/\/[^\n]*/g;
const TYPES_ONLY = /\b(?:import|export)\s+type\s+(?:\{[^}]*\}|\*(?:\s+as\s+[\w$]+)?|[\w$]+)\s*from\s*(['"])[^'"\n]+\1/g;
const loadingText = (text) => text.replace(LITERAL_OR_COMMENT, (match) => (match.startsWith('/') ? ' ' : match)).replace(TYPES_ONLY, ' ');
const importsOf = (text) => [...loadingText(text).matchAll(IMPORT)].map(([, , specifier]) => specifier);
const packageName = (specifier) => specifier.startsWith('@') ? specifier.split('/').slice(0, 2).join('/') : specifier.split('/')[0];

function sourceFile(file) {
    const candidates = [file, ...[...SOURCE_EXTENSIONS].map((ext) => `${file}${ext}`), ...[...SOURCE_EXTENSIONS].map((ext) => path.join(file, `index${ext}`))];
    return candidates.find((candidate) => {
        if (!SOURCE_EXTENSIONS.has(path.extname(candidate))) return false;
        try { return fs.statSync(candidate, { throwIfNoEntry: false })?.isFile(); } catch { return false; }
    });
}

// require.resolve selects CommonJS conditions. Also read runtime export branches: a bundler may
// choose an import/browser entry whose header imports are absent from the CommonJS entry.
function dependencySources(specifier, importer) {
    const name = packageName(specifier);
    const subpath = specifier.slice(name.length);
    for (let dir = path.dirname(importer); ; dir = path.dirname(dir)) {
        const root = path.join(dir, 'node_modules', name);
        const manifest = path.join(root, 'package.json');
        if (fs.existsSync(manifest)) {
            try {
                const pkg = JSON.parse(fs.readFileSync(manifest, 'utf8'));
                let entry = pkg.exports;
                let wildcard;
                if (entry && typeof entry === 'object' && !Array.isArray(entry) && Object.keys(entry).some((key) => key.startsWith('.'))) {
                    const key = `.${subpath}`;
                    entry = entry[key];
                    if (entry === undefined) {
                        for (const pattern of Object.keys(pkg.exports).filter((key) => key.includes('*')).sort((a, b) => b.length - a.length)) {
                            const [before, after] = pattern.split('*');
                            if (key.startsWith(before) && key.endsWith(after) && key.length >= before.length + after.length) {
                                wildcard = key.slice(before.length, key.length - after.length);
                                entry = pkg.exports[pattern];
                                break;
                            }
                        }
                    }
                } else if (subpath) entry = undefined;
                const targets = (value) => typeof value === 'string' ? [value]
                    : Array.isArray(value) ? value.flatMap(targets)
                    : value && typeof value === 'object' ? Object.entries(value).filter(([condition]) => condition !== 'types').flatMap(([, branch]) => targets(branch)) : [];
                const entries = pkg.exports ? targets(entry)
                    : subpath ? [`.${subpath}`] : [pkg.module, typeof pkg.browser === 'string' ? pkg.browser : null, pkg.main ?? 'index.js'];
                return entries.filter(Boolean).flatMap((target) => {
                    const file = path.resolve(root, wildcard === undefined ? target : target.replaceAll('*', wildcard));
                    if (path.relative(root, file).startsWith('..')) return [];
                    return sourceFile(file) ?? [];
                });
            } catch { return []; }
        }
        if (path.dirname(dir) === dir) return [];
    }
}

// A crossbind config or an extension's descriptor is no app source: what it imports is extensions' code.
const EXTENSION_CODE = /^crossbind\.(?:config\.[cm]?[jt]s|extension\.js)$/;

// Own sources and the dependency modules they reach. Follow imports rather than walking every installed package.
export default function appSourceFiles(projectDir, output) {
    const files = [];
    const walk = (dir) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            if (entry.name.startsWith('.') || entry.name === 'node_modules' || (dir === projectDir && ROOT_OUTPUTS.has(entry.name))) continue;
            const full = path.join(dir, entry.name);
            if (output && path.resolve(full) === path.resolve(output)) continue;
            if (entry.isDirectory()) walk(full);
            else if (dir === projectDir && EXTENSION_CODE.test(entry.name)) continue;
            else if (entry.isFile() && SOURCE_EXTENSIONS.has(path.extname(entry.name))) files.push(full);
        }
    };
    if (projectDir && fs.existsSync(projectDir)) walk(projectDir);
    let dependencies = {};
    try {
        const pkg = JSON.parse(fs.readFileSync(path.join(projectDir, 'package.json'), 'utf8'));
        dependencies = { ...pkg.dependencies, ...pkg.optionalDependencies, ...pkg.peerDependencies };
    } catch { /* A source-only project has no package manifest. */ }
    const ownFiles = new Set(files);
    const visited = new Set(files.map((file) => fs.realpathSync(file)));
    for (let i = 0; i < files.length; i += 1) {
        const importer = files[i];
        const require = createRequire(importer);
        for (const specifier of importsOf(fs.readFileSync(importer, 'utf8'))) {
            const relative = specifier.startsWith('.');
            if (!relative && ownFiles.has(importer) && !Object.hasOwn(dependencies, packageName(specifier))) continue;
            const resolvedFiles = relative ? [] : dependencySources(specifier, importer);
            try { resolvedFiles.push(require.resolve(specifier)); } catch {
                if (relative) resolvedFiles.push(sourceFile(path.resolve(path.dirname(importer), specifier)));
            }
            for (const resolved of resolvedFiles) {
                if (!resolved || !SOURCE_EXTENSIONS.has(path.extname(resolved)) || EXTENSION_CODE.test(path.basename(resolved)) || !fs.existsSync(resolved)) continue;
                const real = fs.realpathSync(resolved);
                if (visited.has(real)) continue;
                visited.add(real);
                files.push(resolved);
            }
        }
    }
    return files;
}

// What those sources import, each once, for a tool with no resolver crossbind can hook, which names each import ahead.
export function appSourceImports(projectDir, output) {
    return [...new Set(appSourceFiles(projectDir, output).flatMap((file) => importsOf(fs.readFileSync(file, 'utf8'))))];
}

// The project's own folders below its root, which a watcher of its sources watches with all they hold, beside the files
// at the root: not what it installs, its hidden folders or what builds write there.
export function appSourceDirs(projectDir) {
    return fs.readdirSync(projectDir, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules' && !ROOT_OUTPUTS.has(entry.name))
        .map((entry) => path.join(projectDir, entry.name));
}

// Whether a changed file is one of those sources.
export function isAppSource(projectDir, file) {
    const relative = path.relative(projectDir, file);
    if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) return false;
    const parts = relative.split(path.sep);
    return SOURCE_EXTENSIONS.has(path.extname(file))
        && parts.every((part) => !part.startsWith('.'))
        && !ROOT_OUTPUTS.has(parts[0]);
}
