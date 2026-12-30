// crossbind godot preview: the game as a web build whose page hands it to the engine the crossbind app carries (../app.js).
import fs from 'node:fs';
import path from 'node:path';
import { OWN_ADB, programFor } from './editor.js';
import { ENGINE_MINOR } from './engine.js';
import { importProject } from './imported.js';
import { extensionsOf, filesOf, ignoreFolders, presetFor, projectOf } from './project.js';

// The app carries this plugin's native code itself.
const VENDORS = 'addons/godotopenxrvendors/';
const ACTIONS = 'openxr_action_map.tres';
// The app takes a game a part at a time, as its Java has no room for a large one whole.
const PART_BYTES = 8 * 2 ** 20;
// The engine starts with a scene of its own, as the game's is not there before its pack is: ../app/boot/crossbind_lab/start.gd.
const startWith = (scene) => `
[application]

run/main_scene="res://crossbind_lab/start.tscn"

[crossbind]

main_scene="${scene}"
`;
// Each file of the project that Godot gave an id, by that id: a scene and a resource hold it in their first line, an
// imported file in its .import, and a script in its .uid. The engine knows an id only once it has the game's files, which
// is after it reads the settings.
const ID = { uid: /^(uid:\/\/\w+)/, import: /^uid="(uid:\/\/\w+)"/m, tscn: /^\[gd_scene [^\n]*\buid="(uid:\/\/\w+)"/, tres: /^\[gd_resource [^\n]*\buid="(uid:\/\/\w+)"/ };
function pathsById(project) {
    return new Map(filesOf(project).flatMap((file) => {
        const id = ID[path.extname(file).slice(1)]?.exec(fs.readFileSync(path.join(project.root, file), 'utf8'));
        return id ? [[id[1], `res://${file.replace(/\.(uid|import)$/, '')}`]] : [];
    }));
}
const escaped = (text) => text.replace(/[&<>]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[char]);

function pageOf(name, game) {
    const page = fs.readFileSync(new URL('./preview.html', import.meta.url), 'utf8');
    // Replacers, as the values may hold what a replacement string reads as a pattern.
    return page.replaceAll('%NAME%', () => escaped(name)).replace('%GAME%', () => JSON.stringify(game));
}

export default function preview({ project: { name, root }, outDir, settings, run, log }, { presets }) {
    const out = path.resolve(root, outDir);
    fs.mkdirSync(out, { recursive: true });
    ignoreFolders(root, [path.join(root, 'node_modules'), out]);
    const project = projectOf(root);
    const { program, version } = programFor({ settings, run, project });
    if (version.minor !== ENGINE_MINOR) {
        throw new Error(`crossbind: a preview opens in the Godot ${ENGINE_MINOR} the crossbind app carries, and this project is for Godot ${version.minor}: run it with crossbind godot dev.`);
    }
    const scene = project.config.application?.['run/main_scene'];
    if (!scene) throw new Error("crossbind: the project names no main scene: set one in Godot's Project > Project Settings > Run.");
    const files = filesOf(project);
    const native = extensionsOf(files).map((file) => file.slice('res://'.length)).filter((file) => !file.startsWith(VENDORS));
    if (native.length) throw new Error(`crossbind: a preview carries no native code, and the game has ${native.join(', ')}: run it with crossbind godot dev.`);
    const preset = presetFor(root, 'android', presets);

    const folder = path.join(out, 'preview');
    fs.rmSync(folder, { recursive: true, force: true });
    fs.mkdirSync(folder);
    importProject({ program, run, project, files });
    const pack = path.join(folder, 'game.pck');
    run([program, '--headless', '--path', root, '--export-pack', preset.name, pack], { env: OWN_ADB });
    if (!fs.existsSync(pack)) throw new Error(`crossbind: Godot exported no ${pack}: its output above says why.`);

    const bytes = fs.readFileSync(pack);
    const parts = Math.ceil(bytes.length / PART_BYTES);
    for (let part = 0; part < parts; part += 1) {
        fs.writeFileSync(`${pack}.${part}`, bytes.subarray(part * PART_BYTES, (part + 1) * PART_BYTES));
    }
    fs.rmSync(pack);

    // The engine reads the settings and the controllers' actions before it opens the pack.
    const hasActions = fs.existsSync(path.join(root, ACTIONS));
    if (hasActions) fs.copyFileSync(path.join(root, ACTIONS), path.join(folder, ACTIONS));
    const paths = pathsById(project);
    const asked = (fs.readFileSync(path.join(root, 'project.godot'), 'utf8') + startWith(scene))
        .replace(/"(\*?)(uid:\/\/\w+)"/g, (given, star, id) => (paths.has(id) ? `"${star}${paths.get(id)}"` : given));
    fs.writeFileSync(path.join(folder, 'game.cfg'), asked + (hasActions ? `\n[xr]\n\nopenxr/default_action_map="user://godot/${ACTIONS}"\n` : ''));
    fs.writeFileSync(path.join(folder, 'index.html'), pageOf(project.name ?? name, { engine: ENGINE_MINOR, parts, hasActions }));
    fs.writeFileSync(path.join(folder, 'crossbind-lab.json'), JSON.stringify({ version: 1, presentation: 'vr' }));
    log(`godot: ${path.relative(root, folder)} is ready, ${(bytes.length / 2 ** 20).toFixed(1)} MB. Share it with crossbind cloud upload ${path.relative(process.cwd(), folder)}, and open it in the crossbind app on a headset.`);
}
