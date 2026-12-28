import fs from 'node:fs';
import upath from 'upath';
import { afterEach, expect, test, vi } from 'vitest';
import { checkChannels } from '../src/config/extension.js';
import { outputsOf } from '../src/config/outputs.js';
import { presetFor, projectOf } from '../../../extensions/godot/src/project.js';
import { makeRoot, writeFiles } from './libraryTree.js';

const root = upath.resolve(import.meta.dirname, '../../../examples/godot-openxr');
afterEach(() => vi.unstubAllEnvs());

async function pulseExport(device) {
    vi.stubEnv('PULSE_DEVICE', device);
    vi.resetModules();
    const { default: sample } = await import('../../../examples/godot-openxr/crossbind.config.js');
    checkChannels(sample.extensions);
    const [output] = outputsOf(sample.extensions).get('godot');
    const [contribution] = output.given['godot:export'];
    expect(contribution.name).toBe('openxr');
    return contribution.value;
}

test('the Godot XR example exports for desktop and generic Android without a vendor plugin', async () => {
    const optionsOf = await pulseExport();
    const project = projectOf(root);
    for (const [platform, arch] of [['android', 'arm64'], ['windows', 'x64'], ['linux', 'x64'], ['linux', 'arm64']]) {
        const preset = presetFor(root, platform, {}, [arch]);
        if (platform === 'linux') expect([preset.name, preset.options['binary_format/architecture']]).toEqual(arch === 'x64' ? ['Linux x64', 'x86_64'] : ['Steam Frame', 'arm64']);
        const options = optionsOf({ platform, preset, project, config: project.config });
        expect(options).toEqual(platform === 'android' ? { 'xr_features/xr_mode': 1 } : {});
    }
});

test.each([['quest', 'meta'], ['pico', 'pico'], ['androidxr', 'androidxr']])('Pulse selects only the %s vendor for its Android export', async (device, vendor) => {
    const optionsOf = await pulseExport(device);
    const project = { ...projectOf(root), root: makeRoot() };
    try {
        const context = { platform: 'android', preset: presetFor(root, 'android'), project, config: project.config };
        expect(() => optionsOf(context)).toThrow(/OpenXR Vendors/);
        writeFiles(project.root, { 'addons/godotopenxrvendors/plugin.gdextension': '' });
        expect(optionsOf(context)).toEqual({
            'xr_features/xr_mode': 1,
            [`xr_features/enable_${vendor}_plugin`]: true,
            ...(vendor === 'androidxr' ? { 'gradle_build/min_sdk': '34' } : { [`${vendor}_xr_features/hand_tracking`]: 1 }),
            ...(vendor === 'meta' && { 'gradle_build/target_sdk': '34', 'package/exclude_from_recents': true, 'meta_xr_features/passthrough': 1 }),
        });
    } finally {
        fs.rmSync(project.root, { recursive: true, force: true });
    }
});
