import { expect, test } from 'vitest';
import { selectJobs } from '../src/config/jobs.js';
import { outputFor, outputsOf } from '../src/config/outputs.js';

const board = {
    name: 'board', contract: 13, root: import.meta.dirname,
    platform: {
        host: 'macos', toolchain() {},
        machines: {
            controller: { cpu: 'armv7', os: 'freertos' },
            workstation: { cpu: 'aarch64', os: 'linux' },
        },
    },
};

test.each(['node-addon', 'executable'])('%s selects only the desktop machine of an outside platform', output => {
    const config = { extensions: [board], platforms: ['board'], output };
    expect(selectJobs(config).map(job => job.arch)).toEqual(['workstation']);
    expect(() => selectJobs(config, { arch: 'controller' })).toThrow(/controller/);
    expect(selectJobs({ ...config, output: undefined, arch: 'controller' }, {}, { library: true }))
        .toMatchObject([{ arch: 'controller', output: undefined }]);
});

test.each(['aix', 'cygwin', 'darwin', 'freebsd', 'haiku', 'netbsd', 'openbsd', 'sunos', 'win32'])(
    'a third-party %s platform keeps both native outputs',
    os => {
        const machines = { native: { cpu: 'custom', os } };
        const extensions = [{ ...board, platform: { ...board.platform, machines } }];
        const output = ['node-addon', 'executable'];
        expect(selectJobs({ extensions, platforms: ['board'], output }).map(job => job.output)).toEqual(output);
    },
);

test('an embedded executable can have a dedicated provider alongside the desktop one', () => {
    const firmware = {
        name: 'firmware', contract: 13, root: import.meta.dirname,
        outputs: { executable: { runsOn: ({ machine }) => machine.os === 'freertos', build() {} } },
    };
    const extensions = [board, firmware];
    const jobs = selectJobs({ extensions, platforms: ['board'], output: 'executable' });
    const outputs = outputsOf(extensions);
    expect(jobs.map(job => [job.arch, outputFor(outputs, job).extension.name])).toEqual([
        ['controller', 'firmware'], ['workstation', 'executable'],
    ]);
});
