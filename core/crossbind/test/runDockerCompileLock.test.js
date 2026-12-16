import mockRunners from './mockRunners.js';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

vi.mock('node:child_process', () => ({ execFileSync: vi.fn(), spawnSync: vi.fn() }));

const holder = { config: {} };
vi.mock('../src/state/index.js', () => ({
    default: {
        get config() {
            return holder.config;
        },
    },
}));

const target = { platform: 'wasm', arch: 'wasm32', path: 'wasm-wasm32-st-release' };
let work;
let home;

// The lock's holder, read at the moment each command runs: the PID inside it, or null when no lock is held.
async function importRun() {
    vi.resetModules();
    await mockRunners();
    const { execFileSync, spawnSync } = await import('node:child_process');
    const lock = path.join(home, '.crossbind', 'docker-compile.lock');
    const holders = [];
    let wrapper;
    execFileSync.mockReset();
    execFileSync.mockImplementation((cmd, args) => {
        if (cmd === 'docker' && ['image', 'ps'].includes(args?.[0]) || args?.[1] === '-d') return '';
        if (cmd === process.execPath) {
            wrapper = [cmd, ...args];
            return '';
        }
        holders.push(fs.existsSync(lock) ? fs.readFileSync(lock, 'utf8').split('\n')[0] : null);
        return '';
    });
    const run = (await import('../src/actions/run.js')).default;
    async function compile(...args) {
        run(...args);
        expect(wrapper[1].replaceAll('\\', '/')).toMatch(/\/docker\/compile\.js$/);
        const argv = process.argv;
        spawnSync.mockImplementation((file, words) => {
            expect(file).toBe('docker');
            expect(words).toEqual(wrapper.slice(2));
            holders.push(fs.readFileSync(lock, 'utf8').split('\n')[0]);
            return { status: 0 };
        });
        try {
            process.argv = wrapper;
            await import('../../../extensions/docker/compile.js');
        } finally {
            process.argv = argv;
        }
    }
    return { run, compile, holders, lock };
}

beforeEach(() => {
    work = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-compile-lock-'));
    home = path.join(work, 'home');
    vi.stubEnv('HOME', home);
    vi.stubEnv('USERPROFILE', home);
    holder.config = {
        paths: { base: work, build: path.join(work, 'build') },
        system: { RUNNER: 'docker' },
    };
});

afterEach(() => {
    vi.unstubAllEnvs();
    fs.rmSync(work, { recursive: true, force: true });
});

describe('run: compile steps of parallel builds take turns in Docker', () => {
    test('an exclusive step holds the compile lock while its container runs, then frees it', async () => {
        const { compile, holders, lock } = await importRun();

        await compile(null, ['make', '-j15', 'install'], 'Source-Release', target, { exclusive: true });

        expect(holders).toEqual([String(process.pid)]);
        expect(fs.existsSync(lock)).toBe(false);
    });

    test('every other step runs without it', async () => {
        const { run, holders } = await importRun();

        run(null, ['cmake', '/src'], 'Source-Release', target);

        expect(holders).toEqual([null]);
    });

    test('a step of a long-lived build container takes turns too', async () => {
        holder.config.system.RUNNER = 'docker-exec';
        const { compile, holders } = await importRun();

        await compile(null, ['make', '-j15', 'install'], 'Source-Release', target, { exclusive: true });

        expect(holders).toEqual([String(process.pid)]);
    });

    test('a build on the host leaves Docker\'s turns alone', async () => {
        holder.config.system.RUNNER = 'local';
        const { run, holders } = await importRun();

        run('make', ['-j15', 'install'], 'Source-Release', target, { exclusive: true });

        expect(holders).toEqual([null]);
    });
});
