// Inspect the core as source (including src/build, which a normal lint ignores).
// Keep the shipped names in the workspace, not in a second catalog.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { Linter } from 'eslint';

const names = new Set([
    ...fs.readdirSync('extensions', { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => entry.name),
    'darwin', 'win32', 'arm64-v8a', 'x86_64', 'iphoneos', 'iphonesimulator', 'wasm32', 'wasm64',
    'bun', 'rspack', 'rolldown',
]);
const literal = node => node?.type === 'Literal' ? node.value : undefined;
const named = node => names.has(literal(node));
const key = node => node?.name ?? literal(node);
const member = node => node?.type === 'ChainExpression' ? member(node.expression)
    : node?.type === 'MemberExpression' && key(node.property);

function rules(context) {
    const file = context.filename.replaceAll('\\', '/');
    const report = node => context.report({ node, message: 'Ask the provider for this capability instead of selecting it by name.' });
    const host = node => node?.name === 'host' || (member(node) === 'platform' && node.object?.name === 'process');
    const selection = node => ['platform', 'output', 'extension', 'tool', 'runner', 'arch', 'runtimeEnv'].includes(key(node) || member(node));
    return {
        BinaryExpression(node) {
            if (!['===', '==', '!==', '!='].includes(node.operator)) return;
            const other = named(node.left) ? node.right : named(node.right) ? node.left : null;
            if (!other || host(other)) return;
            // The OS of an OCI image is independent of the program being compiled.
            if (member(other) === 'os' && member((other.expression ?? other).object) === 'platform' && file.endsWith('/ociArtifact.js')) return;
            if (other.name === 'platform' && /\b(?:hostPlatform|keychain|addExtension)\.js$/.test(file)) return;
            report(node);
        },
        SwitchCase(node) {
            if (named(node.test) && !host(node.parent.discriminant)) report(node);
        },
        ArrayExpression(node) {
            const parent = node.parent;
            if (member(parent) === 'includes') {
                const arg = parent.parent.arguments?.[0];
                if (host(arg) || (file.endsWith('/keychain.js') && arg?.name === 'platform')) return;
                if (node.elements.some(named) && (selection(arg) || node.elements.every(named))) report(node);
            } else if (node.elements.length && node.elements.every(named)) report(node);
        },
        ObjectExpression(node) {
            if (file.endsWith('/keychain.js') && node.parent.id?.name === 'KEYCHAINS') return;
            if (file.endsWith('/openUrl.js') && node.parent.id?.name === 'OPENERS') return;
            const keys = node.properties.filter(item => names.has(key(item.key)));
            if (keys.length >= 2 || (keys.length && node.properties.length === 1 && selection(node.parent.key))) report(node);
        },
        Property(node) {
            if (selection(node.key) && named(node.value)) report(node);
        },
        CallExpression(node) {
            if (['get', 'has'].includes(member(node.callee)) && named(node.arguments[0])) report(node);
        },
        Literal(node) {
            if (typeof node.value === 'string' && /^@crossbind\/extension-[a-z]/.test(node.value)) report(node);
        },
    };
}

function imports(context) {
    function check(node) {
        if (!node) return;
        const path = literal(node) ?? node.quasis?.[0].value.cooked;
        if (typeof path === 'string' && /(?:^|\/)crossbind\/src\//.test(path)) {
            context.report({ node, message: 'Import a public crossbind entry point.' });
        }
    }
    return {
        ImportDeclaration: node => check(node.source),
        ExportNamedDeclaration: node => check(node.source),
        ExportAllDeclaration: node => check(node.source),
        ImportExpression: node => check(node.source),
        CallExpression(node) {
            if (node.callee.name === 'require' || member(node.callee) === 'resolve' || member(node.callee) === 'require') check(node.arguments[0]);
        },
    };
}

const linter = new Linter();
const config = rule => ({
    linterOptions: { reportUnusedDisableDirectives: false },
    files: ['**/*.js', '**/*.mjs', '**/*.cjs'],
    plugins: { boundary: { rules: { providers: { create: rule } } } },
    rules: { 'boundary/providers': 'error' },
});
export function boundaryIssues(file, source) {
    const core = file.startsWith('core/crossbind/');
    if (core && !file.startsWith('core/crossbind/src/')) return [];
    if (!core && !source.includes('crossbind/src/')) return [];
    if (!/\.[cm]?js$/.test(file)) {
        return /\b(?:from|import|require)\s*\(?\s*['"][.\/\w-]*crossbind\/src\//.test(source) ? [file + ': private import'] : [];
    }
    return linter.verify(source, config(core ? rules : imports), { filename: file })
        .map(({ message, line }) => `${file}:${line}: ${message}`);
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
    const files = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
    const problems = [];
    for (const file of files.split('\0')) {
        if (!/\.[cm]?[jt]sx?$/.test(file) || !fs.lstatSync(file, { throwIfNoEntry: false })?.isFile()) continue;
        problems.push(...boundaryIssues(file, fs.readFileSync(file, 'utf8')));
    }
    if (problems.length) {
        console.error(problems.join('\n'));
        process.exitCode = 1;
    }
}
