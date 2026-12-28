import fs from 'node:fs';
import { isAbsolute, join } from 'node:path';
import { buildDevice, gradleInputs } from './build.js';
import { buildTools } from './tools.js';
import { hermesInputs } from './hermes.js';

export { prepareDevice } from './build.js';

function safePath(file) {
    return typeof file === 'string' && file.split('/').every(part => part && !part.startsWith('.')
        && !/[\\:\p{Cc}]/u.test(part) && !/[. ]$/.test(part) && part.toLowerCase() !== 'node_modules');
}

function settings(target, { root = process.cwd(), id, main = 'app/src/main', cpp, headers = [], library = 'screen' }) {
    if (typeof root !== 'string' || !isAbsolute(root)) throw new Error('Supply an absolute Android project root.');
    if (typeof id !== 'string' || !/^[a-z][a-z0-9_]*(?:\.[a-z][a-z0-9_]*)+$/i.test(id)) {
        throw new Error('Expected an Android application id such as org.example.counter.');
    }
    if (!safePath(main)) throw new Error('Expected a project-relative Android main directory.');
    if (!Array.isArray(cpp) || !cpp.length || !cpp.every(file => safePath(file) && /\.(cpp|cc|cxx)$/.test(file))) {
        throw new Error('Supply cpp as a nonempty array of project-relative C++ files.');
    }
    if (!Array.isArray(headers) || !headers.every(safePath)) throw new Error('Supply headers as project-relative files.');
    if (new Set([...cpp, ...headers].map(file => file.toLowerCase())).size !== cpp.length + headers.length) {
        throw new Error('Duplicate Android native source path.');
    }
    if (typeof library !== 'string' || !/^[a-z_][a-z0-9_]*$/i.test(library)
        || (target === 'wear' && ['hermesvm', 'jsi', 'fbjni'].includes(library.toLowerCase()))) {
        throw new Error('Supply a distinct JNI library name, without lib or .so.');
    }
    return { root, main, id, cpp: [...cpp], headers: [...headers], library };
}

// Check each path component before walking the app tree or hashing any contents.
function sources(app) {
    if (!app) throw new Error('Supply id and cpp to build an Android TV or Wear OS app.');
    const { root, main, cpp, headers } = app;
    if (!fs.lstatSync(root, { throwIfNoEntry: false })?.isDirectory()) {
        throw new Error('Missing or unsafe Android project root: ' + root);
    }
    const directory = join(root, main);
    const native = [...cpp, ...headers];
    for (const file of [main + '/AndroidManifest.xml', ...native]) {
        let path = root;
        const parts = file.split('/');
        for (const [i, part] of parts.entries()) {
            path = join(path, part);
            const stat = fs.lstatSync(path, { throwIfNoEntry: false });
            if (i === parts.length - 1 ? !stat?.isFile() : !stat?.isDirectory()) {
                throw new Error('Missing or unsafe Android input: ' + path);
            }
        }
    }
    const files = [];
    for (const entry of fs.readdirSync(directory, { recursive: true, withFileTypes: true })) {
        if (entry.isFile() && entry.name === '.DS_Store') continue;
        if ((!entry.isFile() && !entry.isDirectory()) || !safePath(entry.name)
            || (entry.parentPath === directory && !['AndroidManifest.xml', 'java', 'kotlin', 'resources', 'res', 'assets'].includes(entry.name))) {
            throw new Error('Unexpected Android source: ' + join(entry.parentPath, entry.name));
        }
        if (entry.isFile()) files.push(join(entry.parentPath, entry.name));
    }
    return [...files.sort(), ...native.map(file => join(root, file))];
}

export function device(target, options, root) {
    if (target !== 'tv' && target !== 'wear') throw new Error('Choose tv or wear.');
    const name = target === 'tv' ? 'android-tv' : 'wear-os';
    // Package discovery calls the factory before the project provides its settings.
    const app = options === undefined ? undefined : settings(target, options);
    return {
        name, root, contract: 13, options: app,
        doctor({ config = {} }) {
            if ((config.platforms && ![config.platforms].flat().includes('android'))
                || (config.output && ![config.output].flat().includes(name))) return [];
            if (config.arch && typeof config.arch !== 'function' && ![config.arch].flat().includes('arm64')) {
                return [{ fail: 'Select arm64 to build the multi-ABI Android package.' }];
            }
            try {
                sources(app);
                const { api, compilers } = buildTools(target);
                return [{ ok: `Android API ${api}, ${Object.keys(compilers).join(', ')} and app sources available.` }];
            } catch (error) {
                return [{ fail: error.message }];
            }
        },
        outputs: {
            [name]: {
                // Gradle emits both ABIs together. Only the common arm64 target schedules the job.
                runsOn: ({ platform, arch, threading, buildType }) =>
                    platform === 'android' && arch === 'arm64' && threading === 'mt' && buildType === 'release',
                compiles: true,
                inputs({ work }) {
                    const files = sources(app);
                    fs.mkdirSync(work, { recursive: true });
                    const { sdkInputs, gradleVersion, javaVersion, jdk, tools, bin, hermes } = buildTools(target, work);
                    const stamp = join(work, 'android-tools.json');
                    fs.rmSync(stamp, { force: true });
                    fs.writeFileSync(stamp, JSON.stringify({ gradleVersion, javaVersion, jdk, tools, bin }), { flag: 'wx' });
                    return [...files, stamp, ...sdkInputs, ...gradleInputs, import.meta.dirname,
                        ...(target === 'wear' ? [hermes, ...hermesInputs] : [])];
                },
                build({ work, project, log }) {
                    sources(app);
                    log?.('Building Android package ' + name);
                    return buildDevice(target, app, work, project.name + '-' + name);
                },
            },
        },
    };
}
