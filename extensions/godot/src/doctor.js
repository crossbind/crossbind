import { execFileSync } from 'node:child_process';
import { bundleId, hideSigning } from './android.js';
import { checkBundleTemplate, toolsFor } from './androidTools.js';
import { editorFor, findGodot } from './editor.js';
import { desktopArch } from './facts.js';
import { HOST } from './folder.js';
import { presetFor, projectOf } from './project.js';

// A project can still export an APK for testing with an older release template.
function bundleTemplate(project, preset, tools) {
    const settings = { GODOT: process.env.CROSSBIND_GODOT || findGodot() };
    if (!settings.GODOT) return { warn: 'Set CROSSBIND_GODOT to check the API 36 release template for Google Play.' };
    const run = ([command, ...args]) => execFileSync(command, args, {
        encoding: 'utf8', stdio: 'pipe', timeout: 10000, windowsHide: true, env: { ...process.env, ...hideSigning },
    });
    try {
        const { template } = editorFor({ settings, run, platform: 'android', buildType: 'release', arch: 'arm64', project, preset });
        return { ok: `Android release template targets API ${checkBundleTemplate(run, tools, template)}.` };
    } catch (error) {
        return { warn: error.message };
    }
}

// Inspect only requested exports. A project can build the editor addon without a mobile SDK.
export function checkGodot({ project: { root }, config, platforms }, { presets, androidBundle, addonOnly }) {
    const project = projectOf(root);
    const lines = [{ ok: `project.godot for Godot ${project.godot ?? '4'}` }];
    if (addonOnly) return lines;
    for (const name of [config.platforms ?? platforms ?? []].flat()) {
        const platform = name === 'host' ? HOST : name;
        const desktop = platform === 'linux' || platform === 'windows';
        if (desktop && config.output && ![config.output].flat().includes('godot')) continue;
        if (!desktop && platform !== 'ios' && !(platform === 'android' && androidBundle)) continue;
        // Without CLI overrides, a desktop export builds the release for x64 unless arch selects another CPU.
        const arch = desktop && typeof config.arch === 'function'
            ? config.arch({ platform, output: 'godot', threading: 'mt', buildType: 'release' }) : config.arch;
        const archs = [arch ?? 'x64'].flat();
        let preset;
        try {
            preset = presetFor(root, platform, presets, archs);
        } catch (error) {
            lines.push({ warn: error.message });
            continue;
        }
        if (desktop) {
            try {
                desktopArch({ preset, platform, archs });
            } catch (error) {
                lines.push({ fail: error.message });
            }
        } else if (platform === 'ios') {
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
                if ([config.buildType ?? 'release'].flat().includes('release')) lines.push(bundleTemplate(project, preset, tools));
                if (!tools.bundletool) lines.push({ warn: 'Set BUNDLETOOL_CLASSPATH to produce an Android App Bundle.' });
            } catch (error) {
                lines.push({ fail: error.message });
            }
        }
    }
    return lines;
}
