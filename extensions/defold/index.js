import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { basename, isAbsolute, join } from 'node:path';
import { appleCompilerEnvironment, checkFiles, copyPage } from 'crossbind/kit';

const cppFile = /\.(?:cpp|cc|cxx)$/;
// Use Apple's archiver even when GNU binutils precedes the system tools on PATH.
const ar = '/usr/bin/ar';

function members(files, pattern, kind) {
    if (!Array.isArray(files) || !files.every(file => typeof file === 'string' && pattern.test(file))) {
        throw new Error('Supply a list of Defold ' + kind + '.');
    }
    // Defold compiles the bridge under src/ and exposes headers under include/.
    const names = files.map(file => basename(file).toLowerCase());
    if (new Set(names).size !== names.length) throw new Error('Duplicate filename in Defold ' + kind + '.');
    return Object.freeze([...files]);
}

function checkBridge(root, { manifest, sources }) {
    const text = fs.readFileSync(join(root, manifest), 'utf8');
    const names = [...text.matchAll(/^name:[ \t]*(["']?)([A-Za-z_]\w*)\1[ \t]*(?:#.*)?$/gm)];
    if (names.length !== 1) throw new Error('Expected a single Defold extension name in ' + manifest);
    const symbol = names[0][2];
    const declaration = new RegExp('\\bDM_DECLARE_EXTENSION\\s*\\(\\s*' + symbol + '\\s*,');
    if (!sources.some(file => declaration.test(fs.readFileSync(join(root, file), 'utf8')))) {
        throw new Error('Expected DM_DECLARE_EXTENSION for ' + symbol + ' in the Defold bridge.');
    }
}

// These archives are made outside CMake. Include only the compilers used by this project.
function compilers({ work, machine, run }, { cpp, rust }) {
    if (process.platform !== 'darwin' || process.arch !== 'arm64') throw new Error('Defold needs a macOS arm64 builder.');
    const version = (...argv) => run(argv, { isRead: true }).trim();
    const tools = [machine, appleCompilerEnvironment(machine), version('xcrun', '--sdk', 'macosx', '--show-sdk-version')];
    if (cpp) tools.push(version('c++', '--version'));
    if (rust) tools.push(version('rustc', '--version', '--verbose'));
    const stamp = join(work, 'compilers.json');
    fs.rmSync(stamp, { force: true });
    fs.writeFileSync(stamp, JSON.stringify(tools), { flag: 'wx' });
    return stamp;
}

function build({ work, machine, run }, options, files) {
    const { root, name, manifest, sources, headers, library, cpp, rust } = options;
    using scratch = fs.mkdtempDisposableSync(join(work, 'defold-'));
    const inputs = join(scratch.path, 'inputs');
    // Preserve relative includes in the private source tree, but ship only the bridge and headers.
    copyPage(root, inputs, files);
    checkBridge(inputs, options);
    const artifacts = {};
    for (const [language, producer] of Object.entries({ cpp, rust })) {
        if (!producer) continue;
        const source = join(inputs, producer);
        const folder = language + '/' + name;
        const directory = join(scratch.path, folder);
        for (const dir of ['include', 'src', 'lib/arm64-osx']) fs.mkdirSync(join(directory, dir), { recursive: true });
        const copy = (file, to) => fs.copyFileSync(join(inputs, file), join(directory, to), fs.constants.COPYFILE_EXCL);
        copy(manifest, 'ext.manifest');
        for (const file of sources) copy(file, 'src/' + basename(file));
        for (const file of headers) copy(file, 'include/' + basename(file));
        const lib = join(directory, 'lib/arm64-osx/lib' + library + '.a');
        // __FILE__ and file!() can otherwise expose the random build directory in the archive.
        const prefix = scratch.path + '=.';
        if (language === 'cpp') {
            const object = join(scratch.path, 'producer.o');
            run(['c++', '-arch', 'arm64', '-mmacosx-version-min=' + machine.version, '-std=c++17', '-O2',
                '-ffile-prefix-map=' + prefix, '-I' + join(directory, 'include'), '-c', source, '-o', object]);
            run([ar, 'rcs', lib, object], { env: { ZERO_AR_DATE: '1' } });
        } else {
            run(['rustc', '--target=aarch64-apple-darwin', '--edition=2024', '--crate-type=staticlib',
                '--remap-path-prefix', prefix, '-O', source, '-o', lib], { env: { MACOSX_DEPLOYMENT_TARGET: machine.version } });
        }
        run(['lipo', lib, '-verify_arch', 'arm64']);
        // Declare the product, but publish the editable extension by file. Crossbind can
        // then retire a removed producer's files while preserving local additions.
        artifacts[folder] = { form: 'defold-extension' };
        for (const entry of fs.readdirSync(directory)) artifacts[folder + '/' + entry] = folder + '/' + entry;
    }
    // Keep the preceding pair intact until every selected archive has passed verification.
    for (const language of ['cpp', 'rust']) {
        fs.rmSync(join(work, language), { recursive: true, force: true });
        if (options[language]) fs.renameSync(join(scratch.path, language), join(work, language));
    }
    return artifacts;
}

function configure({
    root = process.cwd(), name, manifest = 'ext.manifest', sources, headers = [], library = name, cpp, rust,
}) {
    if (typeof root !== 'string' || !isAbsolute(root)) throw new Error('Supply an absolute Defold project root.');
    for (const value of [name, library]) {
        if (typeof value !== 'string' || !/^[A-Za-z_][\w-]*$/.test(value)) throw new Error('Invalid Defold extension or library name.');
    }
    if (typeof manifest !== 'string' || !manifest) throw new Error('Supply a Defold manifest file.');
    if (cpp === undefined && rust === undefined) throw new Error('Supply a cpp or rust producer for Defold.');
    if (cpp !== undefined && (typeof cpp !== 'string' || !cppFile.test(cpp))) throw new Error('Expected a C++ producer file.');
    if (rust !== undefined && (typeof rust !== 'string' || !rust.endsWith('.rs'))) throw new Error('Expected a Rust producer file.');
    const options = {
        root, name, manifest, library, ...(cpp && { cpp }), ...(rust && { rust }),
        sources: members(sources, cppFile, 'C++ bridge sources'),
        headers: members(headers, /\.(?:h|hh|hpp|hxx)$/, 'headers'),
    };
    if (!options.sources.length) throw new Error('Supply at least one C++ bridge for Defold.');
    return Object.freeze(options);
}

export default function defold(settings) {
    const options = settings === undefined ? undefined : configure(settings);
    function files() {
        if (!options) throw new Error('Supply the Defold extension settings.');
        const { manifest, sources, headers, cpp, rust } = options;
        return [manifest, ...sources, ...headers, ...[cpp, rust].filter(Boolean)];
    }
    function inputs() {
        const paths = files();
        checkFiles(options.root, paths);
        return paths.map(file => join(options.root, file));
    }
    const output = {
        native: false,
        runsOn: ({ platform, arch, buildType }) => platform === 'macos' && arch === 'arm64' && buildType === 'release',
        product: { facts: () => ({}) },
        forms: { macos: ['defold-extension'] },
        inputs(context) {
            const paths = inputs();
            return [compilers(context, options), ...paths];
        },
        build: context => build(context, options, files()),
    };
    return {
        name: 'defold', contract: 13, root: import.meta.dirname, options, outputs: { defold: output },
        doctor({ config }) {
            if (config.output && ![config.output].flat().includes('defold')) return [];
            try {
                inputs();
                checkBridge(options.root, options);
                if (process.platform !== 'darwin' || process.arch !== 'arm64') throw new Error('Defold needs a macOS arm64 builder.');
                const tools = ['xcrun', 'lipo'];
                if (options.cpp) tools.push('c++', ar);
                if (options.rust) tools.push('rustc');
                const missing = tools.filter(tool => spawnSync('which', [tool], { stdio: 'ignore', timeout: 5000 }).status !== 0);
                if (missing.length) throw new Error('Missing Defold packaging tools: ' + missing.join(', '));
                return [{ ok: 'Defold bridge, producers and macOS tools found.' }];
            } catch (error) {
                return [{ fail: error.message }];
            }
        },
    };
}
