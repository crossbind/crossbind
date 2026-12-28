import fs from 'node:fs';
import { join, resolve } from 'node:path';

const abi = resolve(import.meta.dirname, '../platform-abi');
const template = join(import.meta.dirname, 'extension');
const sources = {
    'ext.manifest': join(template, 'ext.manifest'),
    'src/crossbind.cpp': join(template, 'src/crossbind.cpp'),
    'include/probe.h': join(abi, 'host/probe.h'),
};
const producers = { cpp: join(abi, 'producer.cpp'), rust: join(abi, 'producer.rs') };

// These static archives use host tools outside the project's normal CMake build.
// A changed compiler, deployment target or SDK must invalidate the staged products.
function inputs({ work, machine, run }) {
    if (process.platform !== 'darwin' || process.arch !== 'arm64') throw new Error('Defold needs a macOS arm64 builder.');
    const version = (...argv) => run(argv, { isRead: true }).trim();
    const tools = [machine, version('c++', '--version'), version('rustc', '--version', '--verbose'), version('xcrun', '--show-sdk-version')];
    const stamp = join(work, 'compilers.json');
    fs.rmSync(stamp, { force: true });
    fs.writeFileSync(stamp, JSON.stringify(tools), { flag: 'wx' });
    return [stamp, import.meta.filename, ...Object.values(sources), ...Object.values(producers)];
}

// Each producer has the same C ABI. Select one of the two extension folders for a game.
function build({ work, machine, run }) {
    const artifacts = {};
    for (const [language, source] of Object.entries(producers)) {
        const directory = join(work, language, 'crossbind');
        fs.rmSync(join(work, language), { recursive: true, force: true });
        for (const dir of ['include', 'src', 'lib/arm64-osx']) fs.mkdirSync(join(directory, dir), { recursive: true });
        for (const [file, from] of Object.entries(sources)) fs.copyFileSync(from, join(directory, file));
        const lib = join(directory, 'lib/arm64-osx/libprobe.a');
        if (language === 'cpp') {
            run(['c++', '-arch', 'arm64', '-mmacosx-version-min=' + machine.version, '-std=c++17', '-O2', '-c', source, '-o', 'cpp/producer.o']);
            run(['ar', 'rcs', lib, 'cpp/producer.o']);
        } else {
            run(['rustc', '--target=aarch64-apple-darwin', '--edition=2024', '--crate-type=staticlib', '-O', source, '-o', lib],
                { env: { MACOSX_DEPLOYMENT_TARGET: machine.version } });
        }
        run(['lipo', lib, '-verify_arch', 'arm64']);
        artifacts[language + '/crossbind'] = { name: language + '/crossbind', form: 'defold-extension' };
    }
    return artifacts;
}

export default function defold(root) {
    return {
        name: 'defold', contract: 13, root,
        outputs: {
            defold: {
                runsOn: ({ platform, arch, buildType }) => platform === 'macos' && arch === 'arm64' && buildType === 'release',
                product: { facts: () => ({}) },
                forms: { macos: ['defold-extension'] },
                inputs, build,
            },
        },
    };
}
