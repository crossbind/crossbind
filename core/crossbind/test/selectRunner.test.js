import { expect, test } from 'vitest';
import { runnerName, runnerOfProject } from '../src/run/runner.js';

test('a nonempty runner environment variable wins over the machine setting', () => {
    const config = { system: { RUNNER: 'docker-exec' } };
    expect(runnerName({}, {})).toBe('docker');
    expect(runnerName(config, {})).toBe('docker-exec');
    expect(runnerName(config, { CROSSBIND_RUNNER: '' })).toBe('docker-exec');
    expect(runnerName(config, { CROSSBIND_RUNNER: 'local' })).toBe('local');
});

test('a project can supply a runner and an unknown runner stops the step', () => {
    const extension = { name: 'compute', runner: () => [] };
    const env = { CROSSBIND_RUNNER: 'compute' };
    expect(runnerOfProject({ extensions: [extension] }, env)).toBe(extension);
    expect(() => runnerOfProject({}, env)).toThrow('runner compute is invalid');
});
