#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { identifierOf, isFamily } from './lib/ports.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TEMPLATE_ROOT = path.join(ROOT, 'extensions', 'zlib');
const SKIP_DIRECTORIES = new Set(['.crossbind', 'dist', 'node_modules']);
const BINARY_FILE = /\.(?:a|dylib|gif|jpg|png|so|tgz|wasm|xcframework|zip)$/i;

function validateName(name) {
    if (!/^[a-z][a-z0-9-]*$/.test(name ?? '')) {
        throw new Error('port name must match [a-z][a-z0-9-]*');
    }
}

export function parseArguments(args) {
    const parsed = {
        name: null,
        lib: null,
        license: 'MIT',
        force: false,
    };

    for (let index = 0; index < args.length; index += 1) {
        const argument = args[index];
        if (argument === '--') continue;
        if (argument === '--force') {
            parsed.force = true;
            continue;
        }
        if (argument === '--lib' || argument === '--license') {
            const value = args[index + 1];
            if (!value || value.startsWith('--')) throw new Error(`${argument} requires a value`);
            if (argument === '--lib') parsed.lib = value;
            else parsed.license = value;
            index += 1;
            continue;
        }
        if (argument.startsWith('--')) throw new Error(`unknown option: ${argument}`);
        if (parsed.name) throw new Error(`unexpected argument: ${argument}`);
        parsed.name = argument;
    }

    parsed.lib ??= parsed.name;
    return parsed;
}

function rewritePackage(content, { name, license }) {
    const pkg = JSON.parse(content);
    if (pkg.name) pkg.name = pkg.name.replace('extension-zlib', `extension-${name}`);
    if ('version' in pkg) pkg.version = '0.1.0';
    if ('nativeVersion' in pkg) pkg.nativeVersion = 'TODO';
    if (pkg.crossbind?.category) pkg.crossbind.category = 'TODO';
    if (pkg.license) pkg.license = license;
    if (pkg.description) pkg.description = pkg.description.replaceAll('zlib', name).replaceAll('Zlib', name);
    if (pkg.homepage) pkg.homepage = pkg.homepage.replace('/extensions/zlib', `/extensions/${name}`);
    if (Array.isArray(pkg.keywords)) {
        pkg.keywords = [...new Set(pkg.keywords.filter((keyword) => !['zlib', 'libz'].includes(keyword)).concat(name))];
    }
    for (const group of ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']) {
        if (!pkg[group]) continue;
        for (const dependency of Object.keys(pkg[group])) {
            if (!dependency.startsWith('@crossbind/extension-zlib')) continue;
            const renamed = dependency.replace('extension-zlib', `extension-${name}`);
            pkg[group][renamed] = pkg[group][dependency];
            delete pkg[group][dependency];
        }
    }
    if (pkg.crossbind?.upstream?.license) {
        pkg.crossbind.upstream.license = {
            declared: license,
            selected: null,
            files: ['LICENSE'],
            copyright: null,
        };
    }
    return `${JSON.stringify(pkg, null, 4)}\n`;
}

function rewriteText(content, { name, lib }) {
    return content
        .replaceAll('extension-zlib', `extension-${name}`)
        .replaceAll('extensions/zlib', `extensions/${name}`)
        .replaceAll('libz.a', `lib${lib}.a`)
        .replaceAll('libz.so', `lib${lib}.so`)
        .replaceAll('z.xcframework', `${lib}.xcframework`)
        .replaceAll("'z'", `'${lib}'`)
        .replaceAll('"z"', `"${lib}"`)
        .replaceAll('zlib', name)
        .replaceAll('Zlib', name);
}

function rewriteDescriptor(content, options) {
    return rewriteText(content, options).replace(`function ${options.name}(`, `function ${identifierOf(options.name)}(`);
}

function placeholderBuild(template, options) {
    const start = template.slice(0, template.indexOf('\n', template.indexOf('        libName:')) + 1);
    return rewriteText(start, options) + `        recipe: {
            // TODO: pin ${options.name}'s source archive and SHA-256 before building.
            source: () => { throw new Error('Set the upstream URL for ${options.name}'); },
            sha256: 'TODO',
            build: cmake,
        },
    },
});
`;
}

function placeholderLicense({ name, license }) {
    return `TODO: replace this file with the complete upstream ${name} license text (${license}).\n`;
}

// A family's standalone Node-API packages come from its own public headers (scaffold-node-packages.mjs), not from zlib's.
const isNodePackage = (source, entry, options) => source === options.templateRoot && /^standalone-napi(-|$)/.test(entry.name);

function copyTemplate(source, destination, options) {
    fs.mkdirSync(destination, { recursive: true });
    for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
        if (entry.isDirectory() && (SKIP_DIRECTORIES.has(entry.name) || entry.name.endsWith('.xcframework') || isNodePackage(source, entry, options))) continue;
        const sourcePath = path.join(source, entry.name);
        const destinationName = entry.name.replaceAll('extension-zlib', `extension-${options.name}`);
        const destinationPath = path.join(destination, destinationName);
        if (entry.isDirectory()) {
            copyTemplate(sourcePath, destinationPath, options);
        } else if (entry.isFile() && BINARY_FILE.test(entry.name)) {
            fs.copyFileSync(sourcePath, destinationPath);
        } else if (entry.isFile()) {
            const content = fs.readFileSync(sourcePath, 'utf8');
            const relative = path.relative(options.templateRoot, sourcePath);
            const rewritten = entry.name === 'package.json'
                ? rewritePackage(content, options)
                : entry.name === 'crossbind.extension.js'
                    ? rewriteDescriptor(content, options)
                    : entry.name === 'LICENSE'
                        ? placeholderLicense(options)
                        : relative === path.join('base', 'index.js')
                            ? placeholderBuild(content, options)
                            : rewriteText(content, options);
            fs.writeFileSync(destinationPath, rewritten);
        }
    }
}

export function scaffoldPort({
    name,
    lib = name,
    license = 'MIT',
    force = false,
    root = ROOT,
    templateRoot = TEMPLATE_ROOT,
}) {
    validateName(name);
    if (!/^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(lib)) throw new Error('library name contains unsupported characters');
    const destination = path.join(root, 'extensions', name);
    if (fs.existsSync(destination) && !isFamily(root, name)) {
        throw new Error(`extensions/${name} is one of crossbind's other extensions, not a library family: pick another name`);
    }
    if (fs.existsSync(destination) && !force) throw new Error(`extensions/${name} already exists; pass --force to replace it`);
    if (force) fs.rmSync(destination, { recursive: true, force: true });
    copyTemplate(templateRoot, destination, { name, lib, license, templateRoot });
    return destination;
}

function main(args) {
    const options = parseArguments(args);
    const destination = scaffoldPort(options);
    process.stdout.write([
        `Scaffolded @crossbind/extension-${options.name} at ${path.relative(ROOT, destination)}.`,
        'Next: update every target recipe, upstream metadata and license, then build each claimed target.',
    ].join('\n') + '\n');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    try {
        main(process.argv.slice(2));
    } catch (error) {
        process.stderr.write(`scaffold-port: ${error.message}\n`);
        process.exitCode = 1;
    }
}
