import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { GODOT_PLATFORMS } from './project.js';

// Where Godot's editor is looked for when GODOT names none: on the PATH, then where macOS keeps apps.
const NAMES = ['godot', 'godot4'];
const MAC_APPS = ['/Applications/Godot.app', path.join(os.homedir(), 'Applications', 'Godot.app')];
// The export template of each platform, in the folder of the editor's version.
export const TEMPLATES = { macos: 'macos.zip' };
const VERSION = /^(\d+)\.(\d+)(?:\.\d+)?\.(?:stable|(?:dev|alpha|beta|rc)\d*)(?:\.mono)?/;

const isProgram = (file) => {
    const stat = fs.statSync(file, { throwIfNoEntry: false });
    return Boolean(stat?.isFile() && stat.mode & 0o111);
};

// A Mac app's program, where the setting names the app.
export const programOf = (file) => (file.endsWith('.app') ? path.join(file, 'Contents', 'MacOS', 'Godot') : file);

export function findGodot(searched = process.env.PATH ?? '', platform = process.platform) {
    const onPath = searched.split(path.delimiter).filter(Boolean).flatMap((folder) => NAMES.map((name) => path.join(folder, name)));
    const apps = platform === 'darwin' ? MAC_APPS.map(programOf) : [];
    return [...onPath, ...apps].find(isProgram);
}

// What `godot --version` says, as 4.7.2.stable.official.0d56c2b5e: its templates' folder is the part up to the status.
export function versionOf(said) {
    const line = said.trim().split('\n').at(-1).trim();
    const match = VERSION.exec(line);
    if (!match) throw new Error(`crossbind: Godot says its version is ${line}, which crossbind cannot read.`);
    return { text: line, minor: `${match[1]}.${match[2]}`, templates: match[0] };
}

function dataFolder({ home, platform, env }) {
    if (platform === 'darwin') return path.join(home, 'Library', 'Application Support', 'Godot');
    if (platform === 'win32') return path.join(env.APPDATA ?? path.join(home, 'AppData', 'Roaming'), 'Godot');
    return path.join(env.XDG_DATA_HOME || path.join(home, '.local', 'share'), 'godot');
}

// Godot keeps its data beside itself where a _sc_ file says so, beside its program or beside its Mac app, and else in the
// system's folder for it.
export function templatesOf(program, version, { home = os.homedir(), platform = process.platform, env = process.env } = {}) {
    const app = /^(.*\.app)\/Contents\/MacOS\/[^/]+$/.exec(program)?.[1];
    const folders = [path.dirname(program), ...(app ? [path.dirname(app)] : [])];
    const own = folders.find((folder) => ['_sc_', '._sc_'].some((name) => fs.existsSync(path.join(folder, name))));
    const data = own ? path.join(own, 'editor_data') : dataFolder({ home, platform, env });
    return path.join(data, 'export_templates', version.templates);
}

const noGodot = (project) => `crossbind: Godot's editor is neither on the PATH nor in /Applications: install Godot ${project.godot ?? '4'} and its export templates, or name its program with crossbind config set GODOT <path>, or with CROSSBIND_GODOT.`;

// The editor of the machine, of the project's Godot version, with the platform's export template.
export function editorFor({ settings, run, platform, project }) {
    if (!settings.GODOT) throw new Error(noGodot(project));
    const program = programOf(settings.GODOT);
    if (!isProgram(program)) throw new Error(`crossbind: GODOT is ${settings.GODOT}, which is no program: name Godot's, as /Applications/Godot.app/Contents/MacOS/Godot.`);
    const version = versionOf(run([program, '--version'], { isRead: true }));
    if (project.godot && project.godot !== version.minor) {
        throw new Error(`crossbind: the project is for Godot ${project.godot}, and ${program} is Godot ${version.text}: name Godot ${project.godot} with GODOT, or open the project in Godot ${version.minor} once to move it there.`);
    }
    const template = path.join(templatesOf(program, version), TEMPLATES[platform]);
    if (!fs.existsSync(template)) {
        throw new Error(`crossbind: Godot ${version.templates} has no ${GODOT_PLATFORMS[platform]} export template, ${template}: install its export templates in Godot's Editor > Manage Export Templates.`);
    }
    return { program, version };
}
