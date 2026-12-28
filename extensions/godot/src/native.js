// The Godot output's library for one machine: godot-cpp, crossbind's entry and the project's code in one CMake tree.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cmake } from 'crossbind/kit';
import { libraryOf } from './platform.js';
import { isLower } from './facts.js';
import { projectOf } from './project.js';

export const CPP = fileURLToPath(new URL('../cpp', import.meta.url));
const API_DUMPS = fileURLToPath(new URL('../third_party/godot-cpp/gdextension', import.meta.url));
const DATA_SOURCE = 'crossbind-godot-data.cpp';
const ENV_NAME = /^[A-Za-z_][A-Za-z0-9_]*$/;
const PYTHON = /^Python 3\.(\d+)/;
const PYTHON_MINOR = 4;
const NO_PYTHON = 'crossbind: godot-cpp generates its bindings with Python 3.4 or later, which this machine lacks: install Python 3 and build again.';

const sha256 = (bytes) => crypto.createHash('sha256').update(bytes).digest('hex');
const byVersion = (one, other) => (isLower(one, other) ? -1 : isLower(other, one) ? 1 : 0);

// The APIs godot-cpp has a dump of.
export const apiVersions = (folder = API_DUMPS) => fs.readdirSync(folder)
    .map((file) => file.match(/^extension_api-(\d+)-(\d+)\.json$/)).filter(Boolean)
    .map(([, major, minor]) => `${major}.${minor}`).sort(byVersion);

// The project's own, or the newest before it: a newer Godot loads an extension made for an older one.
export function apiVersionOf(godot, versions = apiVersions()) {
    if (!godot) throw new Error("crossbind: project.godot names no Godot version: open the project once in Godot's editor, which writes it.");
    const api = versions.filter((version) => !isLower(godot, version)).at(-1);
    if (!api) throw new Error(`crossbind: godot-cpp speaks Godot ${versions[0]} and later, and the project is for Godot ${godot}.`);
    return api;
}

const filesIn = (source) => (fs.statSync(source).isDirectory()
    ? fs.readdirSync(source, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile()).map((entry) => path.join(entry.parentPath, entry.name))
    : [source]);

// Each file of the libraries' data by its path in the data folder, and one hash of them all, which names the folder a
// game copies them to.
export function dataOf(data) {
    const byPath = new Map();
    for (const [source, name] of Object.entries(data)) {
        for (const file of filesIn(source)) {
            const relative = path.relative(source, file).split(path.sep).join('/');
            const bytes = fs.readFileSync(file);
            const entry = { source: file, path: relative ? `${name}/${relative}` : name, size: bytes.length, sha256: sha256(bytes) };
            const known = byPath.get(entry.path);
            if (known && known.sha256 !== entry.sha256) throw new Error(`crossbind: ${known.source} and ${file} are both the data's ${entry.path}.`);
            byPath.set(entry.path, known ?? entry);
        }
    }
    const files = [...byPath.values()].sort((one, other) => (one.path < other.path ? -1 : 1));
    return { hash: files.length ? sha256(files.map((file) => `${file.path}\n${file.sha256}`).join('\n')).slice(0, 16) : '', files };
}

// JSON's escapes are C++'s too.
const literal = (text) => JSON.stringify(String(text));

// The source cpp/src/data.hpp declares.
export function dataSource({ hash, files }, env) {
    const wrong = Object.keys(env).find((name) => !ENV_NAME.test(name));
    if (wrong !== undefined) throw new Error(`crossbind: the libraries' environment names ${JSON.stringify(wrong)}, which no variable can be called.`);
    return [
        '#include "data.hpp"',
        '',
        'namespace crossbind_godot {',
        `const char *const DATA_HASH = ${literal(hash)};`,
        'const DataFile DATA_FILES[] = {',
        ...files.map((file) => `    {${literal(file.path)}, ${file.size}, ${literal(file.sha256)}},`),
        '    {nullptr, 0, nullptr}};',
        'const EnvValue ENV_VALUES[] = {',
        ...Object.entries(env).map(([name, value]) => `    {${literal(name)}, ${literal(value)}},`),
        '    {nullptr, nullptr}};',
        '} // namespace crossbind_godot',
        '',
    ].join('\n');
}

function checkPython(run) {
    let said;
    try {
        said = String(run(['python3', '--version'], { isRead: true }));
    } catch (error) {
        throw new Error(NO_PYTHON, { cause: error });
    }
    if (!(Number(said.match(PYTHON)?.[1]) >= PYTHON_MINOR)) throw new Error(`${NO_PYTHON} python3 says: ${said.trim()}`);
}

// Without native code the core gives no CMake project, and the game needs no library. The editor loads the debug one,
// which Godot reloads in place.
export function buildLibrary(context, androidBundle = false) {
    const { source, args, project, buildType, data, env, work, run } = context;
    if (!args) return [];
    const { platform, arch, toolchain } = context;
    const library = libraryOf(platform);
    const ios = platform === 'ios';
    const android = platform === 'android';
    const mobile = ios || (android && androidBundle);
    checkPython(run);
    const api = apiVersionOf(projectOf(project.root).godot);
    fs.mkdirSync(work, { recursive: true });
    fs.writeFileSync(`${work}/${DATA_SOURCE}`, dataSource(dataOf(data), env));
    fs.rmSync(`${work}/${library}`, { force: true });
    // CMake runs godot-cpp's binding generator with Python, which would leave a __pycache__ in this package.
    const noBytecode = (argv, options = {}) => run(argv, { ...options, env: { ...options.env, PYTHONDONTWRITEBYTECODE: '1' } });
    // Godot loads the Android extension independently of the app host. Its stock APK targets API 24
    // and supplies no shared C++ runtime. The iOS simulator template can contain only the Intel slice.
    const flags = android ? ['-DANDROID_STL=c++_static', ...(androidBundle ? ['-DANDROID_PLATFORM=android-24'] : [])]
        : ios && arch === 'simulator' ? ['-DCMAKE_OSX_ARCHITECTURES=arm64;x86_64'] : [];
    cmake({
        ...context,
        // The iOS platform's default install step is for standalone libraries. This build stays inside work.
        toolchain: ios ? { ...toolchain, cmakeBuild: false } : toolchain,
        run: noBytecode,
        source: CPP,
        args: [...args, ...flags, `-DBUILD_TYPE=${ios ? 'STATIC' : 'SHARED'}`, `-DCROSSBIND_CMAKE=${source}`, `-DCROSSBIND_GODOT_FILE=${library}`, `-DCROSSBIND_GODOT_DATA=${work}/${DATA_SOURCE}`,
            `-DGODOTCPP_API_VERSION=${api}`, `-DGODOTCPP_TARGET=template_${buildType}`, `-DGODOTCPP_USE_HOT_RELOAD=${!mobile && buildType === 'debug' ? 'ON' : 'OFF'}`],
    });
    return { [library]: {} };
}
