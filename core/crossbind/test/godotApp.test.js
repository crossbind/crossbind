import fs from 'node:fs';
import upath from 'upath';
import { expect, test } from 'vitest';
import godot from '../../../extensions/godot/app.js';
import { ENGINE, ENGINE_MINOR } from '../../../extensions/godot/src/engine.js';
import { withPart } from '../../../extensions/app/src/utils/appExtensions.js';

const part = (options) => godot(options).gives['app:part'];

test('is an Android part with files of its own, whose games are of its engine', () => {
    const { app } = withPart(godot());

    expect(app.android.maven).toEqual([`org.godotengine:godot:${ENGINE}.stable`, 'org.godotengine:godot-openxr-vendors-meta:5.2.1-stable', 'androidx.fragment:fragment:1.8.6']);
    expect(part().options).toEqual({ vr: true, preview: false, engine: ENGINE_MINOR });
    expect(part({ vr: false, preview: true }).options).toEqual({ vr: false, preview: true, engine: ENGINE_MINOR });
});

test('starts with a project of its engine, which reads the game its Java writes', () => {
    const { root, gives } = godot();
    const read = (file) => fs.readFileSync(upath.join(root, file), 'utf8');
    const boot = (file) => read(upath.join(gives['app:part'].android.assets, file));

    expect(boot('project.godot')).toContain(`PackedStringArray("${ENGINE_MINOR}"`);
    expect(boot('project.godot')).toContain('config/project_settings_override="user://godot/game.cfg"');
    expect(boot('project.godot')).toContain('run/main_scene="res://crossbind_lab/start.tscn"');
    expect(boot('crossbind_lab/start.tscn')).toContain('res://crossbind_lab/start.gd');
    expect(boot('crossbind_lab/boot.gd')).toContain('"user://godot/game.pck"');
    const java = read('app/android/java/dev/crossbind/extension/godot/Games.java');
    for (const name of ['"godot"', '"game.pck"', '"game.cfg"', '"openxr_action_map.tres"']) expect(java).toContain(name);
    // What a Quest declares, and what another headset does.
    for (const name of ['"oculus.hardware.standalone_vr"', '"android.hardware.vr.headtracking"']) expect(java).toContain(name);
});

test('takes vr and preview alone, each true or false', () => {
    expect(() => godot({ headset: true })).toThrow('crossbind: unknown app godot() option headset: it takes vr and preview.');
    expect(() => godot({ vr: 'yes' })).toThrow('crossbind: godot() expects a boolean for vr.');
});
