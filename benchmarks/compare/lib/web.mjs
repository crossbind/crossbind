import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { cargoEnv, crateVersions } from './cargo.mjs';
import { inTurns, output, run } from './exec.mjs';
import { create, folderOf, gzipOf, install, remove, runIn, versionsOf } from './project.mjs';
import { GREET_H, GREET_RS, SAMPLES, helper } from './samples.mjs';
import { serve } from './serve.mjs';
import { CRATES, VERSIONS } from './versions.mjs';

// The web pages: one page that calls a C++ or a Rust function, built with Vite, through crossbind and through each other
// tool. Emscripten runs in the toolchain image crossbind itself uses, so that both take one compiler.
const page = (script) => `<!doctype html>\n<html lang="en">\n<head><meta charset="utf-8"><title>greet</title></head>\n<body><script type="module" src="${script}"></script></body>\n</html>\n`;
const CALLS = helper('calls.js');
const IMAGE_FILE = 'node_modules/crossbind/src/assets/toolchain-digests.json';

const vite = (work) => runIn(work, 'vite', ['build']);
// By default crossbind's module runs in a worker, where each call is a message; `?page` starts it on the page's own thread.
const crossbindPage = ({ language, native, sample }) => ({
    packages: ['crossbind', `@crossbind/extension-${language}`, 'vite'],
    files: {
        'crossbind.config.js': `import language from '@crossbind/extension-${language}';

export default {
    output: 'browser',
    platforms: ['wasm'],
    extensions: [language()],
};
`,
        'vite.config.js': "import crossbind from 'crossbind';\n\nexport default { plugins: [crossbind()] };\n",
        'index.html': page('/src/main.js'),
        'src/main.js': `import { timeAsyncCalls, timeCalls } from './calls.js';
${sample.replace('initNative()', "initNative(location.search === '?page' ? { useWorker: false } : {})")}
window.calls = location.search === '?page' ? timeCalls(greet) : timeAsyncCalls(greet);
`,
        'src/calls.js': CALLS,
        ...native,
    },
    build: vite,
    outputs: ['dist', '.crossbind'],
    query: '?page',
});
// The page of a tool whose build leaves a module to import: the sample, then its timing.
const pageOf = (sample) => ({ 'index.html': page('/main.js'), 'main.js': `import { timeCalls } from './calls.js';\n${sample}\nwindow.calls = timeCalls(greet);\n`, 'calls.js': CALLS });

const TOOLS = {
    crossbind: crossbindPage({ language: 'cpp', native: { 'src/native/greet.h': GREET_H }, sample: SAMPLES.CROSSBIND.cpp }),
    'crossbind-rust': crossbindPage({ language: 'rust', native: { 'src/native/greet.rs': GREET_RS }, sample: SAMPLES.CROSSBIND.rust }),
    emscripten: {
        packages: ['vite'],
        files: {
            'greet.h': GREET_H,
            'bindings.cpp': SAMPLES.EMSCRIPTEN['bindings.cpp'],
            ...pageOf(SAMPLES.EMSCRIPTEN['main.js']),
        },
        async build(work, { image, tools, cache }) {
            const compiled = await run('docker', ['run', '--rm', '-v', `${work}:/work`, '-v', `${tools}:/tools:ro`, '-v', `${cache}:/cache`, '-e', 'EM_CACHE=/cache', '-w', '/work', image,
                'sh', '-c', `PATH=/tools/node_modules/.bin:$PATH\n${SAMPLES.EMSCRIPTEN.shell}`], { cwd: work });
            return { ms: compiled.ms + (await vite(work)).ms };
        },
        outputs: ['dist', 'greet.js', 'greet.wasm', 'greet.d.ts'],
        query: '',
    },
    // wasm-pack finds the project's own `wasm-opt` and the installed `wasm-bindgen`, so it downloads neither.
    'wasm-bindgen': {
        packages: ['vite', 'binaryen'],
        files: {
            'Cargo.toml': `[package]\nname = "greet"\nversion = "0.1.0"\nedition = "2024"\n\n${SAMPLES.WASM_BINDGEN['Cargo.toml'].replace('"0.2"', `"=${CRATES['wasm-bindgen']}"`)}`,
            'src/lib.rs': SAMPLES.WASM_BINDGEN['lib.rs'],
            ...pageOf(SAMPLES.WASM_BINDGEN['main.js']),
        },
        async build(work) {
            const env = { ...cargoEnv(work), PATH: `${path.join(work, 'node_modules/.bin')}:${process.env.PATH}` };
            const [command, ...args] = SAMPLES.WASM_BINDGEN.shell.trim().split(' ');
            const compiled = await run(command, [...args, '--mode', 'no-install'], { cwd: work, env });
            return { ms: compiled.ms + (await vite(work)).ms };
        },
        outputs: ['dist', 'pkg', 'target'],
        query: '',
    },
};
const NAMES = Object.keys(TOOLS);
const work = (name) => path.join(folderOf('web', name), 'greet');

async function setUp(name) {
    create(work(name), TOOLS[name].files, { type: 'module' });
    await install(work(name), { devPackages: TOOLS[name].packages });
}

// The toolchain image, TypeScript for its `--emit-tsd`, and the folder Emscripten keeps its own libraries in.
async function emscriptenIn(project) {
    const { registry, images } = JSON.parse(fs.readFileSync(path.join(project, IMAGE_FILE), 'utf8'));
    const image = `${registry}/web@${images.web.index}`;
    await run('docker', ['pull', '--quiet', image]);
    const arch = output('docker', ['image', 'inspect', '--format', '{{.Architecture}}', image]);
    const tools = folderOf('web', 'tools');
    const cache = path.join(tools, 'cache');
    fs.mkdirSync(cache, { recursive: true });
    await run('npm', ['install', '--prefix', tools, '--os=linux', `--cpu=${arch}`, '--libc=glibc', '--no-audit', '--no-fund', `typescript@${VERSIONS.typescript}`], { cwd: tools });
    const [version] = (await run('docker', ['run', '--rm', image, 'emcc', '--version'])).stdout.match(/\d+\.\d+\.\d+/);
    return { image, tools, cache, version };
}

export default async function measure({ rounds, builds, ready, log }) {
    await Promise.all(NAMES.map(setUp));
    const emscripten = await emscriptenIn(work('crossbind'));
    const build = async (name) => {
        remove(work(name), TOOLS[name].outputs);
        return (await TOOLS[name].build(work(name), emscripten)).ms;
    };
    // The first builds also fill the tools' caches.
    for (const name of NAMES) log(`${name}: first build in ${await build(name)} ms`);

    await ready();
    const built = await inTurns(NAMES, builds, build);
    const browser = await chromium.launch();
    const open = async (name, query) => {
        const server = await serve(path.join(work(name), 'dist'));
        const context = await browser.newContext();
        try {
            const tab = await context.newPage();
            await tab.goto(`${server.url}${query}`);
            return await tab.waitForFunction(() => 'calls' in window).then(() => tab.evaluate(() => window.calls));
        } finally {
            await context.close();
            server.close();
        }
    };
    try {
        await ready();
        const called = await inTurns(NAMES, rounds, (name) => open(name, TOOLS[name].query));
        const inWorker = await inTurns(NAMES.filter((name) => TOOLS[name].query), rounds, (name) => open(name, ''));
        return {
            versions: {
                ...versionsOf(work('crossbind'), ['crossbind', 'vite']), ...versionsOf(work('crossbind-rust'), ['@crossbind/extension-rust']),
                emscripten: emscripten.version, ...crateVersions(work('wasm-bindgen'), '.', ['wasm-bindgen']), chromium: browser.version(),
            },
            runs: Object.fromEntries(NAMES.map((name) => [name, {
                bundleSize: gzipOf(work(name), 'dist/**/*.{js,wasm}'),
                calls: called[name].flat(),
                ...(inWorker[name] && { workerCalls: inWorker[name].flat() }),
                build: built[name],
            }])),
        };
    } finally {
        await browser.close();
    }
}
