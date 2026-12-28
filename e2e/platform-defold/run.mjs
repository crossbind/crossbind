// JAVA_HOME=/path/to/jdk-25-or-newer node e2e/platform-defold/run.mjs
// Defold 1.14.2 for Apple silicon. Bob builds only the game's data, without a native build service.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, createReadStream, existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

if (process.platform !== 'darwin' || process.arch !== 'arm64') throw new Error('The Defold probe requires macOS arm64.');
const project = import.meta.dirname;
const cache = resolve(project, '../../.chatgpt/validation/defold');
const java = process.env.JAVA_HOME ? join(process.env.JAVA_HOME, 'bin/java') : 'java';
const run = (program, args, cwd) => execFileSync(program, args, { cwd, stdio: 'inherit', timeout: 90000 });
const read = file => readFileSync(file, 'utf8');
const version = spawnSync(java, ['--version'], { encoding: 'utf8', timeout: 10000 });
const major = Number(version.stdout?.match(/^(?:openjdk|java) (\d+)/m)?.[1] ?? 0);
if (version.status !== 0 || major < 25) {
    throw new Error('Set JAVA_HOME to a JDK 25 or newer for Bob.');
}
mkdirSync(cache, { recursive: true });
const work = mkdtempSync(join(cache, 'build-'));

// Build the two extension products through the same CLI a game developer would run.
const pkg = new URL(import.meta.resolve('crossbind/package.json'));
const cli = fileURLToPath(new URL(JSON.parse(read(pkg)).bin.crossbind, pkg));
run(process.execPath, [cli, 'build'], join(project, 'game'));
const output = join(project, 'game/dist');

// SDK and Bob stay in the local validation cache. Defold License 1.0, https://defold.com/license/
// Checksums from https://github.com/defold/defold/releases/tag/1.14.2
async function tool(name, digest) {
    const cached = join(cache, name);
    const file = existsSync(cached) ? cached : join(work, name);
    if (file !== cached) execFileSync('curl', [
        '--fail', '--location', '--proto', '=https', '--silent', '--show-error', '--max-time', '300', '--output', file,
        'https://github.com/defold/defold/releases/download/1.14.2/' + name,
    ], { stdio: 'inherit' });
    const hash = createHash('sha256');
    for await (const chunk of createReadStream(file)) hash.update(chunk);
    assert.equal(hash.digest('hex'), digest, 'Unexpected SHA-256 for ' + name);
    if (file !== cached) renameSync(file, cached);
    return cached;
}

const archive = await tool('defoldsdk.zip', '5fd30eef8580ced65e4acf4b3c42da712d1501d784ed3349a0763cc33e668658');
const bob = await tool('bob.jar', '360254ced485cd1ed35c56143acefc3954ee3753745e110699643c9fc9cdf7c9');
run('unzip', ['-q', archive, 'defoldsdk/sdk/include/*', 'defoldsdk/extender/*',
    'defoldsdk/lib/arm64-macos/*.a', 'defoldsdk/ext/lib/arm64-macos/*.a'], work);
const sdk = join(work, 'defoldsdk');

// Stage only the known game resources, with no extensions or dependency projects for Bob to upload.
const game = join(work, 'game');
mkdirSync(join(game, 'input'), { recursive: true });
for (const file of ['game.project', 'main.collection', 'probe.go', 'checks.script', 'input/game.input_binding']) {
    copyFileSync(join(project, 'game', file), join(game, file));
}
run(java, ['-Duser.home=' + work, '-Djava.io.tmpdir=' + work, '-jar', bob,
    '--build-server', 'http://127.0.0.1:1', '--variant', 'headless', '--platform', 'arm64-macos', 'build'], game);

// Read the pinned SDK's explicit lists, leaving out interactive graphics and remote services.
const config = read(join(sdk, 'extender/build.yml'));
const list = (text, key) => JSON.parse(text.match(new RegExp('\\b' + key + ':\\s*(\\[[^\\]]*\\])'))[1]);
const headless = read(join(sdk, 'extender/variants/headless.appmanifest'));
const osx = config.split('\n  osx:')[1].split('\n  arm64-osx:')[0];
const variant = headless.split('\n    osx:')[1].split('\n    linux:')[0];
const omit = key => new Set([...list(headless, key), ...list(variant, key)]);
const excludedLibs = omit('excludeLibs');
const excludedSymbols = omit('excludeSymbols');
const libraries = [...list(headless, 'libs'), ...list(osx, 'engineLibs')].filter(name =>
    !excludedLibs.has(name) && !['engine', 'graphics_metal', 'engine_service', 'debugger', 'profiler_remotery'].includes(name));
const symbols = [...list(config, 'symbols'), ...list(osx, 'symbols'), ...list(headless, 'symbols'), ...list(variant, 'symbols')]
    .filter(name => !excludedSymbols.has(name) && !['GraphicsAdapterMetal', 'LuaDebugger', 'ProfilerRemotery'].includes(name));
const manifest = read(join(output, 'cpp/crossbind/ext.manifest'));
symbols.push(manifest.match(/^name: "([A-Za-z_]\w*)"\s*$/)[1]);
writeFileSync(join(work, 'entry.cpp'), [
    ...symbols.map(name => `extern "C" void ${name}();`),
    'extern "C" void dmExportedSymbols() {',
    ...symbols.map(name => `    ${name}();`),
    '}',
    'extern int engine_main(int, char**);',
    'int main(int argc, char** argv) { return engine_main(argc, argv); }',
].join('\n'));

// Both producers expose the same C symbols. Link each as its own native extension and engine.
for (const language of ['cpp', 'rust']) {
    const extension = join(output, language, 'crossbind');
    const lib = join(extension, 'lib/arm64-osx/libprobe.a');
    assert.equal(read(join(extension, 'ext.manifest')), manifest);
    run('lipo', [lib, '-verify_arch', 'arm64'], work);
    const engine = join(work, 'headless-' + language);
    run('c++', ['-std=c++17', '-fno-exceptions', '-DDM_PLATFORM_OSX', '-DDM_PLATFORM_MACOS', '-DDM_HEADLESS',
        '-I' + join(sdk, 'sdk/include'), '-Iinclude', 'src/crossbind.cpp', lib, join(work, 'entry.cpp'),
        '-L' + join(sdk, 'lib/arm64-macos'), '-L' + join(sdk, 'ext/lib/arm64-macos'),
        ...libraries.map(name => '-l' + name), '-lengine_release', '-lengine_service_null', '-Wl,-dead_strip',
        ...list(osx, 'frameworks').flatMap(name => ['-framework', name]), '-o', engine], extension);
    const log = execFileSync(engine, [join(game, 'build/default/game.projectc')], {
        cwd: work, encoding: 'utf8', timeout: 15000, stdio: ['ignore', 'pipe', 'inherit'],
        env: { ...process.env, HOME: work, CFFIXED_USER_HOME: work },
    });
    assert.match(log, /PASS Defold Lua ABI/);
    console.log('PASS Defold 1.14.2 headless Lua', language, extension);
}
