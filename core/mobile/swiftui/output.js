import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { basename, dirname, isAbsolute, join } from 'node:path';
import { checkInputs } from './inputs.js';
import { buildApp } from './app.js';
import { rustTarget, rustToolchain, rustVendor } from './archive.js';
import { platforms, runsOn, selectedSDKs, toolchain } from './platform.js';

function optionsFor({ root = process.cwd(), name, id, cpp, header, headers = [], swift, resources = [], rust, deployment }) {
    if (typeof root !== 'string' || !isAbsolute(root)) throw new Error('Supply an absolute SwiftUI project root.');
    if (typeof name !== 'string' || !/^[a-z][a-z0-9_-]*$/i.test(name)) throw new Error('Expected a SwiftUI app name.');
    if (typeof id !== 'string' || !/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(id)) throw new Error('Expected a bundle identifier such as org.example.App.');
    if (deployment !== undefined && (typeof deployment !== 'string' || !/^[1-9]\d*\.(?:0|[1-9]\d*)$/.test(deployment))) {
        throw new Error('Expected a deployment version such as 26.0.');
    }
    if (typeof cpp !== 'string' || !/\.(cpp|cc|cxx)$/.test(cpp) || typeof header !== 'string' || !header.endsWith('.h')) {
        throw new Error('Supply a C++ source and a .h bridging header.');
    }
    if (!Array.isArray(swift) || !swift.length || swift.some(file => typeof file !== 'string' || !file.endsWith('.swift'))) {
        throw new Error('List at least one .swift source file.');
    }
    if (![headers, resources].every(files => Array.isArray(files) && files.every(file => typeof file === 'string'))) {
        throw new Error('List individual SwiftUI headers and resources.');
    }
    if (rust !== undefined && (typeof rust !== 'string' || !rust)) throw new Error('Supply a Rust crate directory.');
    // Xcode flattens resources into the bundle and Swift uses each basename for its object.
    const reserved = [name, 'Info.plist', 'PkgInfo', 'embedded.mobileprovision', '_CodeSignature'];
    for (const files of [swift, [...reserved, ...resources]]) {
        const names = files.map(file => basename(file).toLowerCase());
        if (new Set(names).size !== names.length) throw new Error('Duplicate or reserved SwiftUI filename.');
    }
    return {
        root, name, id, cpp, header, headers: [...headers], swift: [...swift], resources: [...resources],
        ...(rust && { rust }), ...(deployment && { deployment }),
    };
}

// Return the same explicit paths for the build cache and the staged project. Check
// the crate's parents before walking it and keep Cargo's target directory out.
function sources({ root, swift, cpp, header, headers, resources, rust }) {
    const files = [...swift, cpp, header, ...headers, ...resources];
    try {
        if (rust) {
            files.push(rust + '/Cargo.toml', rust + '/Cargo.lock');
            checkInputs(root, files);
            const crate = join(root, rust);
            for (const file of fs.globSync('**/*.rs', { cwd: crate, exclude: ['target/**', 'node_modules/**'] }).sort()) {
                files.push(rust + '/' + file);
            }
        }
        checkInputs(root, files);
    } catch (cause) {
        throw new Error('Missing or unsafe SwiftUI input. ' + cause.message, { cause });
    }
    return files;
}

function tools(rust) {
    const commands = [
        [['xcodebuild', '-version'], 'Select Xcode with DEVELOPER_DIR.'],
        [['xcodegen', '--version'], 'Install XcodeGen on PATH.'],
    ];
    if (rust) {
        const fix = 'Install Rust ' + rustToolchain + ' with rust-src using rustup.';
        commands.push([['rustup', 'run', rustToolchain, 'rustc', '-vV'], fix],
            [['rustup', 'run', rustToolchain, 'cargo', '-V'], fix]);
    }
    return commands;
}

function version(read, [args, fix]) {
    try {
        const text = read(args).trim();
        if (text) return text;
    } catch (cause) {
        throw new Error('Cannot run ' + args.join(' ') + '. ' + fix, { cause });
    }
    throw new Error('No version reported by ' + args.join(' ') + '. ' + fix);
}

function doctor(options, { config = {}, platforms: selected }) {
    if (config.output && ![config.output].flat().includes('swiftui')) return [];
    const names = [config.platforms ?? selected ?? Object.keys(platforms)].flat().filter(name => Object.hasOwn(platforms, name));
    if (!names.length) return [];
    const lines = [];
    const check = inspect => {
        try {
            lines.push({ ok: inspect() });
        } catch (error) {
            lines.push({ fail: error.message });
        }
    };
    check(() => sources(options).length + ' SwiftUI inputs found.');
    if (process.platform !== 'darwin') return [...lines, { fail: 'SwiftUI requires a macOS host with Xcode.' }];
    const read = ([file, ...args]) => execFileSync(file, args, { encoding: 'utf8', stdio: 'pipe', timeout: 10000 });
    for (const tool of tools(options.rust)) check(() => tool[0][0] + ' ' + version(read, tool).split('\n')[0]);
    check(() => {
        for (const program of ['swiftc', 'libtool', 'nm', 'lipo', 'otool']) read(['xcrun', '--find', program]);
        return 'Xcode tools found.';
    });
    if (options.rust) check(() => {
        const rustc = key => read(['rustup', 'run', rustToolchain, 'rustc', '--print', key]).trim();
        rustVendor(rustc('sysroot'));
        const targets = rustc('target-list').split('\n');
        for (const platform of names) {
            for (const [, sdk] of selectedSDKs(platform, config)) {
                const target = rustTarget({ sdk, arch: 'arm64' });
                if (!targets.includes(target)) throw new Error('Rust ' + rustToolchain + ' lacks ' + target + '.');
            }
        }
        return 'Rust targets and rust-src available.';
    });
    return lines;
}

// One output can serve multiple Apple platform descriptors in the same project.
export function swiftui(settings = {}) {
    const options = optionsFor(settings);
    const output = {
        runsOn,
        // The simulator's ad hoc linker signature is not a distribution identity.
        product: { facts: () => ({ isSigned: false }) },
        forms: Object.fromEntries(Object.keys(platforms).map(name => [name, ['unsigned-apple-app', 'apple-simulator-app', 'apple-archive']])),
        inputs(context) {
            const files = sources(options).map(file => join(options.root, file));
            const { work, machine, run } = context;
            const versions = [machine, toolchain(context),
                ...tools(options.rust).map(tool => version(args => run(args, { isRead: true }), tool))];
            const stamp = join(work, 'tools.json');
            fs.mkdirSync(work, { recursive: true });
            fs.rmSync(stamp, { force: true });
            fs.writeFileSync(stamp, JSON.stringify(versions), { flag: 'wx' });
            return [...files, stamp];
        },
        build({ work, machine, platform, arch }) {
            const { bundle, archive } = buildApp(work, machine.sdk, options, sources(options));
            const product = (file, form) => ({ name: [platform, arch, basename(file)].join('/'), arch, form });
            const form = arch === 'simulator' ? 'apple-simulator-app' : 'unsigned-apple-app';
            return { [bundle]: product(bundle, form), [archive]: product(archive, 'apple-archive') };
        },
    };
    return {
        name: 'swiftui', contract: 13, root: dirname(import.meta.dirname), options,
        doctor: context => doctor(options, context), outputs: { swiftui: output },
    };
}
