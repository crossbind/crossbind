import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import upath from 'upath';
import { pathToFileURL } from 'node:url';
import { beforeEach, afterEach, expect, test } from 'vitest';
import { makeRoot, writeFiles } from './libraryTree.js';

const cli = upath.resolve(import.meta.dirname, '../src/cli.js');
const page = pathToFileURL(upath.resolve(import.meta.dirname, '../src/integration/page.js')).href;
let root;
beforeEach(() => {
    root = makeRoot();
    writeFiles(root, {
        'package.json': { name: 'demo', type: 'module', version: '1.0.0' },
        'make.js': `import fs from 'node:fs';
import page from '${page}';
const dir = page.into('dist');
fs.writeFileSync(dir + '/index.html', 'hello');
page.written(dir);`,
    });
});
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

function run(command, env = {}) {
    const result = spawnSync(process.execPath, [cli, command], {
        cwd: root, encoding: 'utf8', timeout: 45000,
        env: { ...process.env, CROSSBIND_PLATFORM: '', CROSSBIND_BUILD_NUMBER: '', HOME: root, USERPROFILE: root, ...env },
    });
    expect(result.status, result.stderr + result.stdout).toBe(0);
}

const fixture = `import fs from 'node:fs';
const ext = (name, fields) => ({ name, root: import.meta.dirname, contract: 13, ...fields });
const note = text => fs.appendFileSync('.crossbind/events', text + '\\n');
const market = ext('market', { publisher: {
    takes: { any: { form: 'bundle' } },
    upload({ files }) { note('received ' + fs.readFileSync(files[0].file, 'utf8')); },
} });
`;
const events = () => fs.readFileSync(root + '/.crossbind/events', 'utf8').trim().split('\n');

test.each(['file', 'project'])('a shell caches its %s input without platform tools or an image', input => {
    writeFiles(root, { 'game.txt': 'one', 'crossbind.config.mjs': fixture + `
const platform = ext('desk', { platform: {
    machines: { small: { os: 'desk', cpu: 'test' } },
    image: 'example.invalid/tools@sha256:' + '0'.repeat(64),
    toolchain() { throw new Error('unneeded compiler'); },
} });
const shell = ext('shell', { outputs: { shell: {
    runsOn: ({ platform }) => platform === 'desk',
    forms: { any: ['bundle'] }, product: { facts: () => ({}) },
    inputs: ({ project }) => [project.root + '${input === 'file' ? '/game.txt' : ''}'],
    build({ toolchain, product, run, project }) {
        note('built');
        if (toolchain) throw new Error('unneeded toolchain');
        run([process.execPath, '-e', 'require("fs").writeFileSync("file", process.argv[1])', product.name + ':' + fs.readFileSync(project.root + '/game.txt', 'utf8')]);
        return { file: { form: 'bundle', name: 'demo.txt' } };
    },
} } });
export default { platforms: ['desk'], output: 'shell', extensions: [platform, shell, market], stores: ['market'], outDir: 'release' };` });
    run('build');
    run('build');
    expect(events()).toEqual(['built']);
    expect(fs.readFileSync(root + '/release/demo.txt', 'utf8')).toBe('demo:one');
    writeFiles(root, { 'game.txt': 'two' });
    run('build');
    expect(events()).toEqual(['built', 'built']);
    expect(fs.readFileSync(root + '/release/demo.txt', 'utf8')).toBe('demo:two');
    // The publisher requests a different form. Reuse that build on a second upload.
    run('upload');
    run('upload');
    expect(events().slice(2)).toEqual(['built', 'received demo:two', 'received demo:two']);
}, 15000);

test.runIf(process.platform === 'darwin')('native product and page builds link once per machine and pass their files to assembly and upload', () => {
    writeFiles(root, {
        'package.json': { name: 'demo', type: 'module', version: '1.0.0', dependencies: { numbers: '1.0.0' } },
        'node_modules/numbers/package.json': { name: 'numbers', type: 'module', version: '1.0.0', keywords: ['crossbind-extension'] },
        'node_modules/numbers/index.js': `export default () => ({
            name: 'numbers', contract: 13, root: import.meta.dirname, library: { prebuilt: false }
        });`,
        'node_modules/numbers/src/native/numbers.cpp': 'int fromLibrary() { return 7; }',
        'src/native/value.cpp': 'int fromLibrary(); int value() { return fromLibrary(); }',
        'entry.cpp': '#include <cstdio>\nint value(); int main() { std::printf("%d", value()); }\n',
        'crossbind.config.mjs': fixture + `
import numbers from 'numbers';
const isPage = Boolean(process.env.ONLY_PAGE);
const shell = ext('shell', { outputs: { shell: {
    runsOn: ({ platform }) => platform === 'macos',
    forms: { any: ['bundle'] },
    ...(isPage ? { page: true } : { product: { facts: () => ({}) } }),
    inputs: ({ project }) => [project.root + '/entry.cpp'],
    build({ arch, toolchain, link, work, root, run, env, data, adapters, number }) {
        if (!toolchain || !link.some(arg => arg.includes('libnumbers.a')) || !env || !data || !adapters) throw new Error('missing native inputs');
        note('link ' + arch);
        run([toolchain.buildEnv.CXX, ...toolchain.compileFlags, root + '/entry.cpp', ...link, ...toolchain.linkFlags, '-o', work + '/tool']);
        return { tool: { name: 'demo-' + arch, form: 'binary' } };
    },
    assemble({ targets, page, work }) {
        const arches = targets.map(target => {
            if (!target.files.tool || !fs.existsSync(target.work + '/tool')) throw new Error('missing target file');
            return target.arch;
        });
        const text = arches.sort().join(',') + (page ? fs.readFileSync(page + '/index.html', 'utf8') : '');
        fs.writeFileSync(work + '/all', text);
        return { all: { name: 'demo.js', form: 'bundle' } };
    },
} } });
export default { platforms: ['macos'], output: 'shell', extensions: [numbers(), shell, market], outDir: 'release',
    ...(isPage ? { page: [process.execPath, 'make.js'] } : { stores: ['market'] }) };`,
    });
    const binary = root + '/release/demo-' + process.arch;
    const linked = () => events().filter(e => e.startsWith('link')).sort();
    const checkProgram = value => {
        const result = spawnSync(binary, [], { encoding: 'utf8' });
        expect(result).toMatchObject({ status: 0, signal: null, stdout: value });
    };
    run('build');
    checkProgram('7');
    run('build');
    expect(linked()).toEqual(['link arm64', 'link x64']);
    writeFiles(root, { 'node_modules/numbers/src/native/numbers.cpp': 'int fromLibrary() { return 8; }' });
    run('build');
    expect(linked()).toHaveLength(4);
    checkProgram('8');
    run('upload');
    expect(events().at(-1)).toBe('received arm64,x64');
    run('build', { ONLY_PAGE: '1' });
    expect(fs.readFileSync(root + '/release/demo.js', 'utf8')).toBe('arm64,x64hello');
}, 90000);
