import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { isLower } from './facts.js';
import { cpuOf, platformOf } from './platform.js';

// Where Godot's editor is looked for when GODOT names none: on the PATH, then where macOS keeps apps.
const NAMES = ['godot', 'godot4'];
const MAC_APPS = ['/Applications/Godot.app', path.join(os.homedir(), 'Applications', 'Godot.app')];
const VERSION = /^(\d+)\.(\d+)(?:\.\d+)?\.(?:stable|(?:dev|alpha|beta|rc)\d*)(?:\.mono)?/;

const isProgram = (file, platform = process.platform) => {
    const stat = fs.statSync(file, { throwIfNoEntry: false });
    return Boolean(stat?.isFile() && (platform === 'win32' ? /\.exe$/i.test(file) : stat.mode & 0o111));
};

// Godot's editor ends the adb server as it closes, and with it the log of an app that is open on a device. So it gets a
// server of its own, on a port that adb and its emulators do not use.
export const OWN_ADB = { ANDROID_ADB_SERVER_PORT: '5039' };

// A Mac app's program, where the setting names the app.
export const programOf = (file) => (file.endsWith('.app') ? path.join(file, 'Contents', 'MacOS', 'Godot') : file);

export function findGodot(searched = process.env.PATH ?? '', platform = process.platform) {
    const windows = platform === 'win32';
    const onPath = searched.split(windows ? ';' : ':').filter(Boolean)
        .flatMap((folder) => NAMES.map((name) => path.join(folder, windows ? `${name}.exe` : name)));
    const apps = platform === 'darwin' ? MAC_APPS.map(programOf) : [];
    return [...onPath, ...apps].find(file => isProgram(file, platform));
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

// Godot's installer unpacks into the project. Only offer it for a fresh, standard Gradle build. In particular,
// do not overwrite an existing build or version marker or install through a link.
function mobileTemplate({ program, version, project, platform, options, buildType }) {
    const local = (value) => path.resolve(project.root, value.replace(/^res:\/\//, ''));
    if (platform === 'android' && options['gradle_build/use_gradle_build']) {
        const folder = options['gradle_build/gradle_build_directory'] || 'res://android';
        const build = path.join(local(folder), 'build');
        const template = path.join(build, 'build.gradle');
        if (fs.statSync(template, { throwIfNoEntry: false })?.isFile()) return { template };
        const existing = (file) => fs.lstatSync(file, { throwIfNoEntry: false });
        if (folder === 'res://android' && !options['gradle_build/android_source_template'] && !isLower(version.minor, '4.6')
            && !existing(local(folder))?.isSymbolicLink() && !existing(build) && !existing(path.join(local(folder), '.build_version'))) {
            return { template: path.join(templatesOf(program, version), 'android_source.zip'), install: true };
        }
        throw new Error(`crossbind: no ${template}: install Godot's Android build template in the project for a Gradle export.`);
    }
    const custom = options[`custom_template/${buildType}`];
    return custom ? { template: local(custom) } : {};
}

// The editor of the machine, of the project's Godot version.
export function programFor({ settings, run, project }) {
    if (!settings.GODOT) throw new Error(noGodot(project));
    const program = programOf(settings.GODOT);
    if (!isProgram(program)) throw new Error(`crossbind: GODOT is ${settings.GODOT}, which is no program: name Godot's, as /Applications/Godot.app/Contents/MacOS/Godot.`);
    const version = versionOf(run([program, '--version'], { isRead: true }));
    if (project.godot && project.godot !== version.minor) {
        throw new Error(`crossbind: the project is for Godot ${project.godot}, and ${program} is Godot ${version.text}: name Godot ${project.godot} with GODOT, or open the project in Godot ${version.minor} once to move it there.`);
    }
    return { program, version };
}

// The same, with the platform's export template.
export function editorFor({ settings, run, platform, arch, buildType, project, preset }) {
    const { program, version } = programFor({ settings, run, project });
    const spec = platformOf(platform);
    const mobile = ['android', 'ios'].includes(platform)
        ? mobileTemplate({ program, version, project, platform, options: preset?.options ?? {}, buildType }) : {};
    const template = mobile.template ?? path.join(templatesOf(program, version), spec.template(buildType, cpuOf({ platform, arch })));
    if (!fs.statSync(template, { throwIfNoEntry: false })?.isFile()) {
        throw new Error(`crossbind: Godot ${version.templates} has no ${spec.name} export template, ${template}: install its export templates in Godot's Editor > Manage Export Templates.`);
    }
    return { program, version, template, ...mobile };
}
