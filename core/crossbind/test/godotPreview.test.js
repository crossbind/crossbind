import fs from 'node:fs';
import upath from 'upath';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { webBuildFiles } from '../../account/snapshotArchive.js';
import { makeRoot, writeFiles } from './libraryTree.js';
import godot from '../../../extensions/godot/index.js';

const suffix = process.platform === 'win32' ? '.exe' : '';
const PROJECT = `config_version=5

[application]

config/name="Cubes & <Balls>"
run/main_scene="res://main.tscn"
config/features=PackedStringArray("4.6")
`;

// What the engine's own first scene opens, by its path or its id, once it has the game's files.
const START = `
[application]

run/main_scene="res://crossbind_lab/start.tscn"

[crossbind]

main_scene="res://main.tscn"
`;

let root;
let project;
let version;
let ran;
const logged = [];
beforeEach(() => {
    root = makeRoot();
    project = upath.join(root, 'game');
    writeFiles(root, { [`godot${suffix}`]: '' });
    fs.chmodSync(upath.join(root, `godot${suffix}`), 0o755);
    writeFiles(project, {
        'project.godot': PROJECT, 'export_presets.cfg': '[preset.0]\nname="Quest"\nplatform="Android"\n[preset.0.options]\n', 'main.tscn': 'scene',
        'node_modules/library/index.js': '', 'addons/godotopenxrvendors/plugin.gdextension': '',
    });
    version = '4.6.3';
    ran = [];
    logged.length = 0;
});
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

const run = (argv) => {
    if (argv[1] === '--version') return `${version}.stable.official.14d19694e`;
    ran.push(argv.slice(1));
    if (argv.includes('--export-pack')) fs.writeFileSync(argv.at(-1), 'pack');
    return '';
};
const preview = (options) => godot(options).commands.preview.run({
    project: { name: 'game', root: project }, outDir: 'dist', settings: { GODOT: upath.join(root, `godot${suffix}`) }, run, log: (line) => logged.push(line),
});
const read = (name) => fs.readFileSync(upath.join(project, 'dist', 'preview', name), 'utf8');

describe('crossbind godot preview', () => {
    test('writes the game as a web build crossbind cloud takes, which opens in VR', () => {
        preview();

        expect(webBuildFiles(upath.join(project, 'dist', 'preview')).map(({ path }) => path)).toEqual(['crossbind-lab.json', 'game.cfg', 'game.pck', 'index.html']);
        expect(JSON.parse(read('crossbind-lab.json'))).toEqual({ version: 1, presentation: 'vr' });
        expect(read('game.cfg')).toBe(PROJECT + START);
        expect(read('index.html')).toContain('<title>Cubes &amp; &lt;Balls&gt;</title>');
        expect(read('index.html')).toContain('"engine":"4.6"');
        const [exported] = ran.filter((args) => args.includes('--export-pack'));
        expect(exported.slice(0, 5)).toEqual(['--headless', '--path', project, '--export-pack', 'Quest']);
        expect(ran.findIndex((args) => args.includes('--import'))).toBeLessThan(ran.indexOf(exported));
        expect(fs.existsSync(upath.join(project, 'dist', '.gdignore'))).toBe(true);
        expect(logged.at(-1)).toMatch(/crossbind cloud upload .*preview/);
    });

    test("takes the project's own controller actions along, which the engine reads before the game's files", () => {
        writeFiles(project, { 'openxr_action_map.tres': 'actions' });
        preview();

        expect(read('openxr_action_map.tres')).toBe('actions');
        expect(read('game.cfg')).toBe(`${PROJECT}${START}\n[xr]\n\nopenxr/default_action_map="user://godot/openxr_action_map.tres"\n`);
        expect(read('index.html')).toContain('"hasActions":true');
    });

    test("names the files of the settings by their paths, as the engine knows no ids before it has the game's files", () => {
        writeFiles(project, {
            'project.godot': `${PROJECT.replace('res://main.tscn', 'uid://main1')}
[autoload]

Score="*uid://score1"
Sound="uid://sound1"
Other="*uid://unknown1"
`,
            'main.tscn': '[gd_scene load_steps=2 format=3 uid="uid://main1"]\n',
            'score.gd.uid': 'uid://score1\n', 'score.gd': '',
            'sound.wav.import': '[remap]\n\nimporter="wav"\nuid="uid://sound1"\n', 'sound.wav': '',
        });
        preview();

        const settings = read('game.cfg');
        expect(settings).toContain('Score="*res://score.gd"\nSound="res://sound.wav"\nOther="*uid://unknown1"\n');
        expect(settings).toContain('[crossbind]\n\nmain_scene="res://main.tscn"\n');
    });

    test('leaves nothing of the last preview', () => {
        writeFiles(project, { 'dist/preview/old.txt': '' });
        preview();

        expect(fs.existsSync(upath.join(project, 'dist', 'preview', 'old.txt'))).toBe(false);
    });

    test('says what it cannot open', () => {
        version = '4.8';
        expect(() => preview()).toThrow('crossbind: the project is for Godot 4.6, and');
        writeFiles(project, { 'project.godot': PROJECT.replace('"4.6"', '"4.8"') });
        expect(() => preview()).toThrow('crossbind: a preview opens in the Godot 4.6 the crossbind app carries, and this project is for Godot 4.8');

        version = '4.6.1';
        writeFiles(project, { 'project.godot': PROJECT.replace(/run.*\n/, '') });
        expect(() => preview()).toThrow("crossbind: the project names no main scene: set one in Godot's Project > Project Settings > Run.");
        writeFiles(project, { 'project.godot': PROJECT, 'addons/other/other.gdextension': '' });
        expect(() => preview()).toThrow('crossbind: a preview carries no native code, and the game has addons/other/other.gdextension: run it with crossbind godot dev.');
        expect(ran).toEqual([]);
    });
});
