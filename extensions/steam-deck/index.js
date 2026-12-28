import fs from 'node:fs';
import path from 'node:path';
import { archivePreview, checkGame, executableName, gameInputs, stage } from './src/game.js';
import { copyApp, depotEntry, id, inside } from './src/preview.js';

function archiveName(name) {
    if (typeof name !== 'string' || !/^[a-z0-9][a-z0-9._-]*$/i.test(name)) throw new Error('Invalid Steam archive name.');
}

// On the first build only an ancestor of outDir may exist, and that ancestor can be a link into the export.
function outputPath(outDir) {
    let parent = path.resolve(outDir);
    while (parent !== path.dirname(parent) && !fs.lstatSync(parent, { throwIfNoEntry: false })) parent = path.dirname(parent);
    return path.resolve(fs.realpathSync.native(parent), path.relative(parent, outDir));
}

// Use a prebuilt Linux export as an ordinary app. A Godot or app output already provides this form.
export function deckGame({ root = process.cwd(), source, executable, ...other } = {}) {
    if (Object.keys(other).length) throw new Error('deckGame accepts only root, source and executable.');
    if (typeof root !== 'string' || !path.isAbsolute(root)) throw new Error('Supply an absolute game project root.');
    if (typeof source !== 'string' || /[\\:\p{Cc}]/u.test(source) || source.split('/').some(part => !part || part === '.' || part === '..')) {
        throw new Error('Supply a relative game source directory.');
    }
    executableName(executable);
    const game = {
        runsOn: ({ platform, arch, buildType }) => platform === 'linux' && arch === 'x64' && buildType === 'release',
        forms: { linux: ['app'] },
        product: { facts: () => ({ executable }) },
        assemble({ work, project, outDir }) {
            archiveName(project.name);
            const name = project.name + '.linux-x64';
            if (!fs.lstatSync(root, { throwIfNoEntry: false })?.isDirectory()) throw new Error('Missing or unsafe game project root.');
            let folder = fs.realpathSync(root);
            for (const part of source.split('/')) {
                folder = path.join(folder, part);
                if (!fs.lstatSync(folder, { throwIfNoEntry: false })?.isDirectory()) throw new Error('Missing or unsafe game source directory.');
                depotEntry(folder);
            }
            folder = fs.realpathSync.native(folder);
            const destination = outputPath(path.join(outDir, name));
            const overlaps = dir => inside(folder, dir) || inside(dir, folder);
            if (overlaps(fs.realpathSync.native(work)) || overlaps(destination)) {
                throw new Error('Keep the game source separate from the build and output folders.');
            }
            checkGame(folder, executable);
            const target = path.join(work, 'game');
            fs.rmSync(target, { recursive: true, force: true });
            try {
                copyApp(folder, target);
            } catch (error) {
                fs.rmSync(target, { recursive: true, force: true });
                throw error;
            }
            return { game: { form: 'app', name, arch: 'x64' } };
        },
    };
    return {
        name: 'game', contract: 13, root: import.meta.dirname,
        options: { root, source, executable }, outputs: { game },
    };
}

export default function steamDeck(settings) {
    // Discovery asks for the descriptor before a project has supplied its IDs.
    const { appId, depotId, ...other } = settings ?? {};
    function ids() {
        if (Object.keys(other).length) throw new Error('steamDeck accepts only appId and depotId.');
        return { appId: id(appId, 'AppID'), depotId: id(depotId, 'DepotID') };
    }
    function validate({ platform, arch, name }) {
        if (platform !== 'linux' || arch !== 'x64') throw new Error('Steam Deck needs one Linux x64 app.');
        archiveName(name);
        return ids();
    }
    return {
        name: 'steam-deck', contract: 13, root: import.meta.dirname, options: settings === undefined ? {} : ids(),
        packager: {
            from: { linux: 'app' }, makes: 'steam-deck',
            needs: { executable: { why: 'the Steam Deck launcher needs the game executable' } },
            inputs: context => [gameInputs(context, validate(context))],
            make(context) {
                validate(context);
                const { file, work, name, project, product, run } = context;
                const { script } = stage(file, product.executable, work, project.root, { appId, depots: { 'linux-x64': depotId } });
                const preview = path.dirname(script);
                try {
                    const archive = path.join(work, name + '.steam.tar.gz');
                    const staged = path.join(preview, 'package.tar.gz');
                    archivePreview(script, staged, run);
                    const output = fs.lstatSync(staged, { throwIfNoEntry: false });
                    if (!output?.isFile() || !output.size) throw new Error('Missing or empty Steam Deck archive.');
                    fs.renameSync(staged, archive);
                    return [archive];
                } finally {
                    fs.rmSync(preview, { recursive: true, force: true });
                }
            },
        },
    };
}
