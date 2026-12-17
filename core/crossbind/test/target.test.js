import appOutput from '../../../extensions/app/index.js';
import { jobsFor } from '../src/config/targets.js';
import { describe, expect, test } from 'vitest';

const config = { target: {}, targets: jobsFor([appOutput()]).map(job => job.target) };

const { getBuildTargets } = await import('../src/actions/target.js');

describe('getBuildTargets', () => {
    test('finds the archives\' iOS targets alone when the lookup names no runtime environment', () => {
        const ios = getBuildTargets(config, { platform: ['ios'], arch: ['iphoneos', 'iphonesimulator'], runtime: ['mt'], buildType: ['release'] });
        expect(ios.map((target) => target.arch)).toEqual(['iphoneos', 'iphonesimulator']);
        expect(ios.every((target) => target.output === undefined)).toBe(true);
    });

    test('finds an iOS app\'s targets beside the archives\' when the lookup names the app', () => {
        const ios = getBuildTargets(config, { platform: ['ios'], arch: ['iphoneos'], runtime: ['mt'], buildType: ['release'], output: ['app'] });
        expect(ios.map((target) => target.output)).toEqual([undefined, 'app']);
    });
});

test('a page with its own glue selects both build types for the requested output', async () => {
    const { hostTargets } = await import('../src/integration/pageTargets.js');
    const targets = hostTargets(config, { platform: 'ios', arch: 'iphoneos', runtime: 'mt', output: 'app' });
    expect(targets.release).toMatchObject({ output: 'app', buildType: 'release', hostPage: true });
    expect(targets.debug).toMatchObject({ output: 'app', buildType: 'debug', hostPage: true });
    expect(config.targets.some(target => target.hostPage)).toBe(false);
});
