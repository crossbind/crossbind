import { spawnSync } from 'node:child_process';
import { expect, test, vi } from 'vitest';
import { start } from '../../../extensions/wasi-cli/start.mjs';

vi.mock('node:child_process', () => ({ spawnSync: vi.fn(() => ({ status: 0 })) }));

test('Wasmtime inherits selected values by name without printing them on its command line', () => {
    const previous = process.exitCode;
    vi.stubEnv('DEMO_KEY', 'only-in-the-environment');
    vi.stubEnv('OTHER_KEY', 'private');
    try {
        start({ name: 'example', command: 'demo', data: [], env: { DEMO_PATH: '_CROSSBIND_DATA_PATH_/files' }, passEnv: ['DEMO_KEY'] });
        const [command, args, { env }] = spawnSync.mock.calls[0];
        expect(command).toBe('wasmtime');
        expect(args.filter((arg, i) => args[i - 1] === '--env')).toEqual(['DEMO_KEY', 'DEMO_PATH']);
        expect(args.join(' ')).not.toContain('only-in-the-environment');
        expect(env).toMatchObject({ DEMO_KEY: 'only-in-the-environment', DEMO_PATH: '/data/files' });
        expect(process.exitCode).toBe(0);
    } finally {
        vi.unstubAllEnvs();
        process.exitCode = previous;
    }
});
