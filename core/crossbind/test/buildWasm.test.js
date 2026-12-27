import fs from 'node:fs';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { descriptorOf, makeRoot, writeFiles, writePort } from './libraryTree.js';
import { useConfig } from '../src/config/project.js';
import loadConfig from '../src/config/loadConfig.js';
import { buildOutput } from '../src/build/output.js';
import run from '../src/actions/run.js';
import copyNotices from '../src/actions/imageNotices.js';

vi.mock('../src/actions/buildDependencies.js', () => ({ default: vi.fn() }));
vi.mock('../src/actions/buildLib.js', () => ({ default: vi.fn() }));
vi.mock('../src/actions/createLib.js', () => ({ default: vi.fn() }));
vi.mock('../src/actions/imageNotices.js', () => ({ default: vi.fn() }));
vi.mock('../src/actions/run.js', () => ({
    cxxPreprocessorFor: vi.fn(),
    default: vi.fn((_config, program, args, prefix, target, { workdir }) => {
        const file = args[args.indexOf('-o') + 1];
        if (args.includes('-c')) fs.writeFileSync(file, program);
        else {
            fs.writeFileSync(workdir + '/' + file, 'export default function Module() {}');
            fs.writeFileSync(workdir + '/' + file.replace(/\.js$/, '.wasm'), 'wasm');
        }
    }),
}));

const link = vi.hoisted(() => ({ stack: null }));
vi.mock('../src/utils/languageInputs.js', async original => {
    const api = await original();
    return { ...api, languageLink: (...args) => ({ ...api.languageLink(...args), stack: link.stack }) };
});

let root;
beforeEach(() => {
    root = makeRoot();
    vi.stubEnv('CROSSBIND_RUNNER', 'docker');
    writeFiles(root, { 'package.json': { name: 'demo', type: 'module' } });
    link.stack = null;
});
afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
    fs.rmSync(root, { recursive: true, force: true });
});

async function build(output, { buildType = 'release', runtime = 'st', flags = [], mode = 'default', ...settings } = {}) {
    const source = { platforms: ['wasm'], output, env: { MODE: mode }, linkFlags: ['-sCUSTOM_FLAG=1', ...flags], ...settings };
    const config = await loadConfig(root, undefined, { platform: 'wasm', source });
    useConfig(config);
    const params = { platform: ['wasm'], runtime: [runtime], arch: ['wasm32'], buildType: [buildType], output: [output] };
    await buildOutput(config, new Map(), params, { pageBridges: [] });
    return run.mock.calls.map(call => call.slice(1)).filter(([, args]) => args.includes('-lembind')).at(-1);
}

test.each([['browser', 'web,webview,worker'], ['edge', 'web'], ['node', 'node']])('the %s output links with its environment, filesystem and config flags', async (output, environment) => {
    const [program, args, prefix, target] = await build(output);
    expect(program).toBe('em++');
    expect(prefix).toBeNull();
    expect(target.output).toBe(output);
    expect(args).toEqual(expect.arrayContaining(['-lembind', '-msimd128', '-O3', '-fwasm-exceptions', '-sEXPORT_EXCEPTION_HANDLING_HELPERS',
        '-sMODULARIZE=1', '-sENVIRONMENT=' + environment, '-sFORCE_FILESYSTEM=1', '-sEXPORTED_RUNTIME_METHODS=["FS", "ENV", "getExceptionMessage"]']));
    expect(args.indexOf('-O3')).toBeLessThan(args.indexOf('-sCUSTOM_FLAG=1'));
    expect(args[args.indexOf('-o') + 1]).toBe('demo-wasm-wasm32-st-release.' + output + '.js');
    expect(args.some(arg => arg.includes('WASM_BIGINT'))).toBe(false);
    expect(args.filter(arg => arg.includes('--wrap'))).toEqual(output === 'node'
        ? expect.arrayContaining(['-Wl,--wrap=__wasi_fd_sync', '-Wl,--wrap=__syscall_fdatasync']) : []);
    expect(args.some(arg => arg.includes('STACK_'))).toBe(false);
});

test('a link with -sJSPI has what calls that wait need with threads and without, and tells the adapters, and refuses a loader it does not know', async () => {
    const commands = () => run.mock.calls.map(([, , args]) => args);
    const linked = () => commands().filter(args => args.includes('-lembind')).at(-1);
    const adapter = () => commands().filter(args => args.some(arg => arg.endsWith('/browser.cpp'))).at(-1);
    const PARTS = ['/wasm/calls.cpp', '--wrap=pthread_getspecific', '--wrap=pthread_cond_wait', '--wrap=emscripten_futex_wait'];
    const partsOf = args => PARTS.filter(part => args.some(arg => arg.endsWith(part)));

    await expect(build('browser', { flags: ['-sJSPI'] })).rejects.toThrow('take -sJSPI out of linkFlags');
    expect(partsOf(linked())).toEqual(PARTS.slice(0, 3));
    expect(adapter()).toContain('-DCROSSBIND_JSPI');

    await expect(build('browser', { flags: ['-sJSPI'], runtime: 'mt' })).rejects.toThrow('take -sJSPI out of linkFlags');
    expect(linked()).toContain('-pthread');
    expect(partsOf(linked())).toEqual([PARTS[0], PARTS[1], PARTS[3]]);

    await build('browser');
    expect(partsOf(linked())).toEqual([]);
    expect(adapter()).not.toContain('-DCROSSBIND_JSPI');
});

test('a language can request a stack, the config can change its size, and debug checks overflow', async () => {
    link.stack = '1MB';
    const [, debug] = await build('browser', { buildType: 'debug' });
    expect(debug).toEqual(expect.arrayContaining(['-sSTACK_SIZE=1MB', '-sSTACK_OVERFLOW_CHECK=1']));
    const [, release] = await build('browser', { flags: ['-sSTACK_SIZE=4MB'] });
    expect(release.filter(arg => arg.includes('STACK_'))).toEqual(['-sSTACK_SIZE=4MB']);
});

test('a link without one of its libraries leaves the calls into it to run time, unless the config refuses', async () => {
    const extensions = [await descriptorOf(writePort(root, 'zlib')), { name: 'toy', contract: 13, root }];
    const flag = '-sERROR_ON_UNDEFINED_SYMBOLS=';
    const flagsWithout = async (without, flags) => (await build('browser', { extensions, without, flags }))[1].filter(arg => arg.startsWith(flag));
    expect(await flagsWithout(['zlib'])).toEqual([flag + 0]);
    expect(await flagsWithout(['zlib'], [flag + 1])).toEqual([flag + 0, flag + 1]);
    expect(await flagsWithout(['toy'])).toEqual([]);
});

test('a cached page checks its notices again and relinks only for an environment change', async () => {
    await build('browser');
    await build('browser');
    expect(copyNotices).toHaveBeenCalledTimes(2);
    const links = () => run.mock.calls.map(call => call.slice(1)).filter(([, args]) => args.includes('-lembind'));
    expect(links()).toHaveLength(1);
    await build('browser', { mode: 'changed' });
    expect(links()).toHaveLength(2);
});
