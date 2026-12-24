import path from 'node:path';
import { cargoEnv, crateVersions } from './cargo.mjs';
import { inTurns, run } from './exec.mjs';
import { bin, create, folderOf, install, only, ownHome, remove, runIn, scaffold, sizeOf, versionsOf, write } from './project.mjs';
import { GREET_H, GREET_RS, SAMPLES, helper } from './samples.mjs';
import { pinned } from './versions.mjs';

// The Node.js addons: one C++ and one Rust function, in the project each tool's own template makes. node-addon-api has none,
// so its project holds the files its documentation asks for.
const NAME = 'greet';
const HOST = `${process.platform}-${process.arch}`;
const timed = (sample) => `import { timeCalls } from './calls.mjs';\n${sample}\nconsole.log(JSON.stringify(await timeCalls(greet)));\n`;
const timedCommonJs = (sample) => `const { timeCalls } = require('./calls.mjs');\n${sample}\ntimeCalls(greet).then((times) => console.log(JSON.stringify(times)));\n`;

const crossbindAddon = ({ language, native, sample }) => ({
    setUp: async (work) => {
        await scaffold(work, [pinned('create-crossbind')], [NAME, 'Backend', 'Node.js', 'Node-API']);
        remove(work, ['src/native/*']);
        write(work, {
            'crossbind.config.mjs': `import language from '@crossbind/extension-${language}';

export default {
    name: '${NAME}',
    output: 'node-addon',
    platforms: ['host'],
    extensions: [language()],
};
`,
            'src/main.mjs': timed(sample),
            'src/calls.mjs': helper('calls.js'),
            ...native,
        });
        await install(work, { devPackages: ['crossbind', '@crossbind/core-embind-napi', `@crossbind/extension-${language}`] });
    },
    build: (work) => run(bin(work, 'crossbind'), ['build', '-a', process.arch], { cwd: work, env: ownHome(work) }),
    outputs: ['.crossbind', 'dist'],
    addon: `dist/**/*.${HOST}.node`,
    // The build finds the program's import of the native file, and writes the hooks that serve it.
    start: ['--import', './dist/node/napi.register.mjs', 'src/main.mjs'],
    versions: (work) => versionsOf(work, ['crossbind', `@crossbind/extension-${language}`]),
});

const TOOLS = {
    crossbind: crossbindAddon({ language: 'cpp', native: { 'src/native/greet.h': GREET_H }, sample: SAMPLES.CROSSBIND.nodeCpp }),
    'crossbind-rust': crossbindAddon({ language: 'rust', native: { 'src/native/greet.rs': GREET_RS }, sample: SAMPLES.CROSSBIND.nodeRust }),
    'napi-rs': {
        async setUp(work) {
            await scaffold(work, ['-p', pinned('@napi-rs/cli'), 'napi', 'new', NAME, '--no-interactive'], []);
            write(work, { 'src/lib.rs': SAMPLES.NAPI_RS['lib.rs'], 'main.mjs': timed(SAMPLES.NAPI_RS['main.mjs']), 'calls.mjs': helper('calls.js') });
            await install(work);
        },
        build: (work) => run('npm', ['run', 'build'], { cwd: work, env: cargoEnv(work) }),
        outputs: ['target', '*.node'],
        addon: `*.${HOST}.node`,
        start: ['main.mjs'],
        versions: (work) => ({ ...versionsOf(work, ['@napi-rs/cli']), ...crateVersions(work, '.', ['napi', 'napi-derive']) }),
    },
    'node-addon-api': {
        async setUp(work) {
            create(work, { ...SAMPLES.NODE_ADDON_API, 'greet.h': GREET_H, 'main.js': timedCommonJs(SAMPLES.NODE_ADDON_API['main.js']), 'calls.mjs': helper('calls.js') });
            await install(work, { packages: ['node-addon-api'], devPackages: ['node-gyp'], isBuilt: false });
        },
        build: (work) => runIn(work, 'node-gyp', ['rebuild']),
        outputs: ['build'],
        addon: 'build/Release/*.node',
        start: ['main.js'],
        versions: (work) => versionsOf(work, ['node-addon-api', 'node-gyp']),
    },
};
const NAMES = Object.keys(TOOLS);
const work = (name) => path.join(folderOf('node', name), NAME);

export default async function measure({ rounds, builds, ready, log }) {
    const build = async (name) => {
        remove(work(name), TOOLS[name].outputs);
        return (await TOOLS[name].build(work(name))).ms;
    };
    // The first build of each also downloads the crates it needs.
    await Promise.all(NAMES.map(async (name) => {
        await TOOLS[name].setUp(work(name));
        log(`${name}: first build in ${await build(name)} ms`);
    }));

    await ready();
    const built = await inTurns(NAMES, builds, build);
    await ready();
    const called = await inTurns(NAMES, rounds, async (name) => {
        const { stdout } = await run(process.execPath, TOOLS[name].start, { cwd: work(name) });
        return JSON.parse(stdout.trim().split('\n').at(-1));
    });
    return {
        versions: Object.assign({ node: process.versions.node }, ...NAMES.map((name) => TOOLS[name].versions(work(name)))),
        runs: Object.fromEntries(NAMES.map((name) => [name, { addonSize: sizeOf(only(work(name), TOOLS[name].addon)), calls: called[name].flat(), build: built[name] }])),
    };
}
