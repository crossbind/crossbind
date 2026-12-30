import fs from 'node:fs';
import upath from 'upath';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { webBuildFiles } from '../../account/snapshotArchive.js';
import { makeRoot, writeFiles } from './libraryTree.js';
import godot from '../../../extensions/godot/index.js';
import { ENGINE_MINOR } from '../../../extensions/godot/src/engine.js';

const suffix = process.platform === 'win32' ? '.exe' : '';
const PROJECT = `config_version=5

[application]

config/name="Cubes & <Balls>"
run/main_scene="res://main.tscn"
config/features=PackedStringArray("${ENGINE_MINOR}")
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
let pack;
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
    version = `${ENGINE_MINOR}.3`;
    ran = [];
    pack = 'pack';
    logged.length = 0;
});
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

const run = (argv) => {
    if (argv[1] === '--version') return `${version}.stable.official.14d19694e`;
    ran.push(argv.slice(1));
    if (argv.includes('--export-pack')) fs.writeFileSync(argv.at(-1), pack);
    return '';
};
const preview = (options) => godot(options).commands.preview.run({
    project: { name: 'game', root: project }, outDir: 'dist', settings: { GODOT: upath.join(root, `godot${suffix}`) }, run, log: (line) => logged.push(line),
});
const read = (name) => fs.readFileSync(upath.join(project, 'dist', 'preview', name), 'utf8');

describe('crossbind godot preview', () => {
    test('writes the game as a web build crossbind cloud takes, which opens in VR', () => {
        preview();

        expect(webBuildFiles(upath.join(project, 'dist', 'preview')).map(({ path }) => path)).toEqual(['crossbind-lab.json', 'game.cfg', 'game.pck.0', 'index.html']);
        expect(JSON.parse(read('crossbind-lab.json'))).toEqual({ version: 1, presentation: 'vr' });
        expect(read('game.cfg')).toBe(PROJECT + START);
        expect(read('index.html')).toContain('<title>Cubes &amp; &lt;Balls&gt;</title>');
        expect(read('index.html')).toContain(`"engine":"${ENGINE_MINOR}"`);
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

    // The page's script against an app that answers its calls so: what the page then says, and what it got.
    const openPage = async (invoke) => {
        const elements = {};
        const document = { getElementById: (id) => (elements[id] ??= { hidden: true, textContent: '' }) };
        const got = [];
        const fetch = async (file) => {
            got.push(file);
            return { ok: true, text: async () => 'text', arrayBuffer: async () => new ArrayBuffer(1) };
        };
        const script = /<script type="module">([^]*)<\/script>/.exec(read('index.html'))[1].replace("import('/__crossbind/app.js')", 'app()');
        const run = new (async () => {}).constructor('app', 'document', 'fetch', 'sessionStorage', script);
        await run(async () => ({ invoke }), document, fetch, { getItem: () => null, setItem: () => {} });
        return { says: elements.say.textContent, canPlay: elements.play.hidden === false, got };
    };

    test('gives the game to the engine from its page', async () => {
        preview();
        const called = [];
        const page = await openPage(async (name, options) => { called.push([name, options]); });

        expect(called).toEqual([
            ['godot.report', undefined],
            ['godot.part', { engine: ENGINE_MINOR, part: 0, bytes: new Uint8Array(1) }],
            ['godot.play', { engine: ENGINE_MINOR, settings: 'text' }],
        ]);
        expect(page).toEqual({ says: 'Play opens the game again. If it did not show, Report says why.', canPlay: true, got: ['game.pck.0', 'game.cfg'] });
    });

    test('hands a large game over a part at a time, in order', async () => {
        pack = Buffer.alloc(8 * 2 ** 20 + 3, 'game');
        preview();
        const parts = [];
        const page = await openPage(async (name, options) => { if (name === 'godot.part') parts.push(options.part); });

        expect(parts).toEqual([0, 1]);
        expect(page.got).toEqual(['game.pck.0', 'game.pck.1', 'game.cfg']);
        const folder = upath.join(project, 'dist', 'preview');
        expect(fs.existsSync(upath.join(folder, 'game.pck'))).toBe(false);
        expect(Buffer.concat([0, 1].map((part) => fs.readFileSync(upath.join(folder, `game.pck.${part}`)))).equals(pack)).toBe(true);
        expect(logged.at(-1)).toContain('8.0 MB');
    });

    test('sends its user to a headset, without getting the game, where the app does not let the page play', async () => {
        preview();
        const page = await openPage(async (name) => { throw new Error(`crossbind: a page of the role project does not reach ${name}`); });

        expect(page).toEqual({ says: 'Open this game in the crossbind app on a headset.', canPlay: false, got: [] });
    });

    test('leaves nothing of the last preview', () => {
        writeFiles(project, { 'dist/preview/old.txt': '' });
        preview();

        expect(fs.existsSync(upath.join(project, 'dist', 'preview', 'old.txt'))).toBe(false);
    });

    test('says what it cannot open', () => {
        version = '4.5';
        expect(() => preview()).toThrow(`crossbind: the project is for Godot ${ENGINE_MINOR}, and`);
        writeFiles(project, { 'project.godot': PROJECT.replace(`"${ENGINE_MINOR}"`, '"4.5"') });
        expect(() => preview()).toThrow(`crossbind: a preview opens in the Godot ${ENGINE_MINOR} the crossbind app carries, and this project is for Godot 4.5`);

        version = `${ENGINE_MINOR}.1`;
        writeFiles(project, { 'project.godot': PROJECT.replace(/run.*\n/, '') });
        expect(() => preview()).toThrow("crossbind: the project names no main scene: set one in Godot's Project > Project Settings > Run.");
        writeFiles(project, { 'project.godot': PROJECT, 'addons/other/other.gdextension': '' });
        expect(() => preview()).toThrow('crossbind: a preview carries no native code, and the game has addons/other/other.gdextension: run it with crossbind godot dev.');
        expect(ran).toEqual([]);
    });
});
