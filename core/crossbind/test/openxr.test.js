import upath from 'upath';
import { expect, test } from 'vitest';
import { checkChannels } from '../src/config/extension.js';
import { outputsOf } from '../src/config/outputs.js';
import { presetFor, projectOf } from '../../../extensions/godot/src/project.js';
import sample from '../../../extensions/godot/test/xr/crossbind.config.js';

test('the Godot XR fixture connects its OpenXR extension to the selected export presets', () => {
    checkChannels(sample.extensions);
    const [output] = outputsOf(sample.extensions).get('godot');
    const [contribution] = output.given['godot:export'];
    expect(contribution.name).toBe('openxr');
    const root = upath.resolve(import.meta.dirname, '../../../extensions/godot/test/xr');
    const project = projectOf(root);
    for (const platform of ['android', 'windows', 'linux']) {
        const preset = presetFor(root, platform);
        const options = contribution.value({ platform, preset, project, config: project.config });
        expect(options).toEqual(platform === 'android' ? { 'xr_features/xr_mode': 1 } : {});
    }
});
