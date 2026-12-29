// crossbind godot dev: the game on the attached Android device or headset, which takes the project's edits as it runs. Its APK
// is made once. The game reads the project's files from this computer as it starts, its library too, so new native code opens
// the same APK anew.
import path from 'node:path';
import { adb, adbPath, applicationIdOf, attachedSerial, installOnDevice } from '@crossbind/extension-android/device';
import { assembleAndroid } from './android.js';
import { openDebugger } from './dev/debugger.js';
import { changed, contentOf, gameFiles, importOf, isCode, resOf, sourcesOf } from './dev/files.js';
import { serveFiles } from './dev/fileServer.js';
import showOnDevice, { startOf } from './device.js';
import { programFor } from './editor.js';
import { assemble } from './export.js';
import { isLower } from './facts.js';
import { importProject } from './imported.js';
import { projectOf } from './project.js';

const OLDEST = '4.4';
// Where the game on the device finds this computer, through adb: the ports Godot's own editor has for these.
const PORTS = { files: 6010, debug: 6007 };
// What a game reads once, as it starts.
const AT_START = /^project\.godot$|\.gdextension$|\/global_script_class_cache\.cfg$/;

const devOptions = ({ preset }) => ({
    'command_line/extra_args': [
        preset.options['command_line/extra_args'], `--remote-fs 127.0.0.1:${PORTS.files}`, `--remote-debug tcp://127.0.0.1:${PORTS.debug}`,
    ].filter(Boolean).join(' '),
    'permissions/internet': true,
});

async function install(context, { serial, arch, given, presets, androidBundle }) {
    const made = await (androidBundle ? assembleAndroid : assemble)({
        ...context, platform: 'android', buildType: 'debug', arch, targets: [{ platform: 'android', arch }], forms: ['apk'],
        given: { 'godot:export': [...given?.['godot:export'] ?? [], { name: 'godot dev', value: devOptions }] },
    }, presets);
    const [apk] = Object.keys(made);
    const id = applicationIdOf(apk);
    context.log(`godot: installing ${path.basename(apk)} on ${serial}.`);
    installOnDevice(serial, id, apk);
    return id;
}

// Gives the files edited since it was last asked, once Godot has imported those that need it: the source for an edit of its
// import's settings, and not the ids Godot keeps beside a file.
function editsOf({ project: { root }, program, run }) {
    let seen = sourcesOf(projectOf(root));
    return () => {
        const project = projectOf(root);
        const now = sourcesOf(project);
        const edited = changed(seen, now);
        if (edited.some((name) => !seen.has(name) || !now.has(name) || now.has(`${name}.import`))) importProject({ program, run, project, files: [...now.keys()] });
        seen = sourcesOf(project);
        return [...new Set(edited.map((name) => name.replace(/\.import$/, '')))].filter((name) => !isCode(name) && !name.endsWith('.uid'));
    };
}

const isScene = (root, name, files) => /\.t?scn$/.test(name) || (files.has(`${name}.import`) && importOf(root, name).type === 'PackedScene');

async function hand(game, { contents, gone, scripts, others, isAnew }) {
    for (const [name, content] of contents) await game.write(name, content);
    for (const name of gone) await game.remove(name);
    if (scripts.length) game.send('reload_scripts', scripts.map(resOf));
    if (others.length) game.send('scene:reload_cached_files', [others.map(resOf)]);
    if (isAnew) game.send('crossbind:restart');
}

async function play(context, { serial, id, arch, edits }) {
    const { project: { root }, log, start } = context;
    let tags;
    let has;
    // A game that is paused, as on a headset that is put down, takes its files when it goes on.
    let sending = Promise.resolve();
    const files = await serveFiles((asked) => {
        tags = asked;
        has = gameFiles(projectOf(root), { arch, tags });
        return has;
    }, log);
    const game = await openDebugger();
    const closeServers = () => [files, game].forEach((server) => server.close());
    let app;
    try {
        adb(['-s', serial, 'reverse', `tcp:${PORTS.files}`, `tcp:${files.port}`]);
        adb(['-s', serial, 'reverse', `tcp:${PORTS.debug}`, `tcp:${game.port}`]);
        // The game asks for its files before its start is over, so nothing here may stand still until then.
        const code = await start([adbPath(), ...startOf(serial, id)], { stdio: ['ignore', 'ignore', 'inherit'] }).ended;
        if (code !== 0) throw new Error(`crossbind: ${id} did not start on ${serial}; its log is in \`adb logcat\`.`);
        app = showOnDevice(context, serial, id);
    } catch (error) {
        closeServers();
        throw error;
    }
    return {
        ended: app.ended,
        async close() {
            closeServers();
            await app.close();
        },
        async update() {
            await Promise.race([game.joined, app.ended]);
            if (!has) return true;
            const edited = edits();
            const now = gameFiles(projectOf(root), { arch, tags });
            const sent = changed(has, now);
            if (sent.some((name) => AT_START.test(name))) return false;
            const contents = sent.filter((name) => now.has(name)).map((name) => [name, contentOf(now.get(name))]);
            has = now;
            const there = edited.filter((name) => now.has(name) || now.has(`${name}.import`));
            const scripts = there.filter((name) => name.endsWith('.gd'));
            const others = there.filter((name) => !scripts.includes(name));
            const isAnew = others.some((name) => isScene(root, name, now));
            const gone = sent.filter((name) => !now.has(name));
            sending = sending.then(async () => {
                await hand(game, { contents, gone, scripts, others, isAnew });
                if (edited.length) log(`godot: updated ${edited.join(', ')}${isAnew ? ', and the scene starts over' : ''}.`);
            });
            return true;
        },
    };
}

export default function dev(context, { presets, androidBundle }) {
    const { platform, arch = 'arm64', project: { root }, settings, run } = context;
    if (platform !== 'android') throw new Error('crossbind: godot dev runs the game on an Android device or headset: choose -p android.');
    const serial = attachedSerial();
    const { program, version } = programFor({ settings, run, project: projectOf(root) });
    if (isLower(version.minor, OLDEST)) throw new Error(`crossbind: godot dev needs Godot ${OLDEST} or later, whose games take changed files as they run. This is Godot ${version.text}.`);
    const session = { ...context, program };
    const edits = editsOf(session);
    let id;
    return context.dev({
        output: 'godot', platform, arch,
        async open({ given }) {
            id ??= await install(session, { serial, arch, given, presets, androidBundle });
            // What was edited meanwhile is imported before the game asks for it.
            edits();
            return play(session, { serial, id, arch, edits });
        },
    });
}
