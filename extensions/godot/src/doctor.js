import { bundleId } from './android.js';
import { toolsFor } from './androidTools.js';
import { presetFor, projectOf } from './project.js';

// Inspect only requested exports. A project can build the editor addon without a mobile SDK.
export function checkGodot({ project: { root }, config, platforms }, { presets, androidBundle, addonOnly }) {
    const project = projectOf(root);
    const lines = [{ ok: `project.godot for Godot ${project.godot ?? '4'}` }];
    if (addonOnly) return lines;
    for (const platform of [config.platforms ?? platforms ?? []].flat()) {
        if (platform !== 'ios' && !(platform === 'android' && androidBundle)) continue;
        let preset;
        try {
            preset = presetFor(root, platform, presets);
        } catch (error) {
            lines.push({ warn: error.message });
            continue;
        }
        if (platform === 'ios') {
            if (process.platform !== 'darwin') lines.push({ warn: 'iOS export needs a Mac with Xcode and the iOS SDK.' });
            if (!preset.options['application/export_project_only']) {
                lines.push({ fail: `Set application/export_project_only=true in ${preset.name} for unsigned iOS builds.` });
            }
            if (!preset.options['application/bundle_identifier']) {
                lines.push({ fail: `Set application/bundle_identifier in ${preset.name}.` });
            }
        } else {
            try {
                for (const profile of [config.buildType ?? 'release'].flat()) bundleId(preset, profile);
            } catch (error) {
                lines.push({ fail: error.message });
            }
            try {
                const tools = toolsFor(false);
                lines.push({ ok: `Android SDK Build Tools at ${tools.aapt}` });
                lines.push({ ok: `Godot Android archive tools use ${tools.python} on the host.` });
                if (!tools.bundletool) lines.push({ warn: 'Set BUNDLETOOL_CLASSPATH to produce an Android App Bundle.' });
            } catch (error) {
                lines.push({ fail: error.message });
            }
        }
    }
    return lines;
}
