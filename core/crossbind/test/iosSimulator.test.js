import './hostFixture.js';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

// The Simulator's tools, stood in for: the devices it lists, and the answers of the app's launches in turn.
const holder = { state: 'Shutdown', launches: [] };
const calls = [];
const answer = (status, stdout = '', stderr = '') => ({ status, stdout, stderr });
function toolAnswer(program, args) {
    if (args[1] === 'list') {
        const device = { udid: 'NEW', name: 'iPhone 18 Pro', state: holder.state };
        return answer(0, JSON.stringify({ devices: { 'com.apple.CoreSimulator.SimRuntime.iOS-27-0': [device] } }));
    }
    if (program === 'plutil') return answer(0, 'dev.demo\n');
    if (args[1] === 'launch') {
        const status = holder.launches.shift() ?? 0;
        return status === 0 ? answer(0, 'dev.demo: 123\n') : answer(status, '', 'Simulator device failed to launch dev.demo.\nNo such process\n');
    }
    return answer(0);
}
vi.mock('node:child_process', () => ({
    spawnSync: vi.fn((program, args) => {
        calls.push([program, ...args].join(' '));
        return toolAnswer(program, args);
    }),
    spawn: vi.fn((program, args) => {
        calls.push(`spawn ${[program, ...args].join(' ')}`);
        return { pid: 1 };
    }),
}));
vi.mock('../src/actions/run.js', () => ({ EXEC_MAX_BUFFER: 1024 }));
vi.mock('../src/state/index.js', () => ({ default: { config: { general: { name: 'demo' }, paths: { build: '/build' } }, targets: [] } }));
vi.mock('../src/utils/logger.js', () => ({ default: { info: vi.fn() } }));

const { default: openInSimulator } = await import('../../../extensions/app/src/actions/iosSimulator.js');
const { spawn } = await import('node:child_process');

const URL = { CROSSBIND_APP_URL: 'http://localhost:5173/' };
const launches = () => calls.filter((call) => call.includes('simctl launch'));
const CONSOLE_LAUNCH = 'spawn xcrun simctl launch --console-pty --terminate-running-process NEW dev.demo';

beforeEach(() => {
    calls.length = 0;
    holder.launches = [];
    // The waits between launches pass at once.
    vi.spyOn(Atomics, 'wait').mockReturnValue('timed-out');
});

afterEach(() => {
    vi.restoreAllMocks();
});

describe('an app opened in the Simulator', () => {
    test('opens with its console at once on a Simulator that runs already', () => {
        holder.state = 'Booted';

        const { device } = openInSimulator('/build/demo.app', { env: URL });

        expect(device).toBe('NEW');
        expect(calls).not.toContain('xcrun simctl boot NEW');
        expect(launches()).toEqual([CONSOLE_LAUNCH]);
        expect(spawn).toHaveBeenLastCalledWith('xcrun', expect.any(Array), expect.objectContaining({
            env: expect.objectContaining({ SIMCTL_CHILD_CROSSBIND_APP_URL: 'http://localhost:5173/' }),
        }));
    });

    test('on a Simulator it has just booted, launches until the Simulator takes the app, then opens it with its console', () => {
        holder.state = 'Shutdown';
        holder.launches = [3, 0];

        openInSimulator('/build/demo.app', { env: URL });

        expect(calls.slice(0, 3)).toEqual(['xcrun simctl list devices available --json', 'xcrun simctl boot NEW', 'xcrun simctl bootstatus NEW -b']);
        expect(launches()).toEqual(['xcrun simctl launch NEW dev.demo', 'xcrun simctl launch NEW dev.demo', CONSOLE_LAUNCH]);
    });

    test('stops, with the Simulator\'s answer, where a Simulator it has just booted takes no launch', () => {
        holder.state = 'Shutdown';
        holder.launches = [3, 3, 3, 3, 3];

        expect(() => openInSimulator('/build/demo.app', { env: URL }))
            .toThrow('crossbind: the Simulator did not launch dev.demo: Simulator device failed to launch dev.demo.\nNo such process');
        expect(launches()).toHaveLength(5);
    });
});
