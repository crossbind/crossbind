import { vi } from 'vitest';

// Package discovery uses Node's require, outside Vitest. Load the runners through Vitest
// so their Docker and server queries use the same child_process mock as the calling step.
export default async function mockRunners() {
    const { runners } = await import('../src/run/runner.js');
    const { execFileSync } = await import('node:child_process');
    if (!vi.isMockFunction(execFileSync)) throw new Error('Mock child_process before loading test runners');
    const { default: docker } = await import('@crossbind/extension-docker');
    runners.set('docker', docker());
    const { default: dockerExec } = await import('@crossbind/extension-docker-exec');
    const { default: remote } = await import('@crossbind/extension-remote');
    const { image } = await import('@crossbind/extension-wasm');
    runners.set('docker-exec', dockerExec());
    const server = remote();
    const runner = step => {
        execFileSync.mockReturnValueOnce(JSON.stringify({ role: 'web', image }));
        return server.runner(step);
    };
    runners.set('remote', { ...server, runner: Object.assign(runner, server.runner) });
}
