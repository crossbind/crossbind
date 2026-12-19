import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

if (process.platform !== 'darwin') throw Error('Build the macOS app first on a Mac');
const root = resolve(import.meta.dirname, '../..');
const build = resolve(import.meta.dirname, '.crossbind/build');
const abi = 'darwin-' + process.arch + '-mt-release';
const app = resolve(build, 'App-Release', abi);
const objects = resolve(app, 'CMakeFiles/app.dir') + root;
const cache = readFileSync(resolve(app, 'CMakeCache.txt'), 'utf8');
const hermes = cache.match(/^CROSSBIND_HERMES:[^=]+=(.+)$/m)?.[1];
if (!hermes) throw Error('Missing Hermes in the app build');
const framework = resolve(hermes, 'Library/Frameworks/macosx');
const out = resolve(import.meta.dirname, 'dist/direct');
const lib = 'libcrossbind-binding-bench.a';
mkdirSync(out, { recursive: true });
const compile = (tool, flags) => execFileSync(tool, flags, { cwd: import.meta.dirname, stdio: 'inherit' });
const profiles = ['layers', 'lifetime', 'gc', 'pairs', 'fields', 'callbacks', 'pressure']
    .filter(name => process.argv.includes('--' + name));
if (profiles.length > 1) throw Error('Choose one Hermes profile');
const [profile = 'direct'] = profiles;
const layers = profile === 'layers';
const bundleProfile = ['pairs', 'fields', 'callbacks', 'pressure'].includes(profile);
const script = bundleProfile ? 'hermes-' + profile : profile;
let source = 'src/' + script + '.js';
if (bundleProfile) {
    // Use exactly the same binding helpers and measurement loop as Node.
    const { build: bundle } = await import('vite');
    source = resolve(out, script + '.js');
    await bundle({
        configFile: false, root: import.meta.dirname, logLevel: 'error',
        build: {
            lib: { entry: 'src/' + script + '.mjs', formats: ['iife'], name: 'Benchmark', fileName: () => script + '.js' },
            outDir: out, emptyOutDir: false, target: 'es2017', minify: false,
        },
    });
}
const bytecode = resolve(out, script + '.hbc');
compile(resolve(hermes, 'bin/hermesc'), ['-O', '-Xes6-block-scoping', '-emit-binary',
    '-out', bytecode, source]);
compile('clang++', [
    '-std=c++20', '-O3', '-DNDEBUG', '-I' + hermes + '/include', '-I' + root + '/core/embind-jsi/cpp/src',
    '-I' + root + '/extensions/app/third_party/jsi/include', 'direct.cpp',
    objects + '/core/embind-jsi/cpp/src/emscripten/bind.cpp.o',
    objects + '/extensions/app/third_party/jsi/jsi.cpp.o',
    '-Xlinker', '-force_load', '-Xlinker', resolve(build, 'AppBridge-Release', abi, lib),
    resolve(build, 'Source-Release', abi, lib),
    '-F' + framework, '-Xlinker', '-rpath', '-Xlinker', framework, '-framework', 'hermesvm', '-o', out + '/direct',
]);
const args = [app + '/host.hbc', bytecode, out];
if (layers) args.push('--layers');
if (profile === 'pressure' || profile === 'gc') args.push('--' + profile);
execFileSync(out + '/direct', args, { stdio: 'inherit', timeout: 30000 });
