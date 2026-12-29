import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const JOBS = Math.max(1, os.cpus().length - 1);
const INSTALL = new URL('../assets/configure/install.sh', import.meta.url);

// A CMake project: a library's with a `prefix`, where it is installed, or an output's, built where it is. CMake's own
// variables are the platform's and `args` come after them, as CMake takes the last of two. An output that names every file
// its project `reads` outside `source` is configured again only where one of them changes.
export function cmake({ source, prefix, args = [], libType, buildType, toolchain, run, reads }) {
    const isShared = libType === 'shared';
    run(['cmake', source, `-DCMAKE_BUILD_TYPE=${buildType === 'release' ? 'Release' : 'Debug'}`, ...(prefix ? [`-DCMAKE_INSTALL_PREFIX=${prefix}`] : []),
        ...Object.entries(toolchain.cmake ?? {}).map(([key, value]) => `-D${key}=${value}`), ...(prefix ? [`-DBUILD_SHARED_LIBS=${isShared ? 'ON' : 'OFF'}`] : []), ...args,
        ...(prefix ? [`-DCMAKE_PREFIX_PATH=${prefix}`, `-DCMAKE_FIND_ROOT_PATH=${prefix}`, `-DBUILD_TYPE=${isShared ? 'SHARED' : 'STATIC'}`] : []),
    ], ...(reads ? [{ reads }] : []));
    if (toolchain.cmakeBuild) {
        run(['cmake', '--build', '.', '-j', String(JOBS), '--config', buildType === 'release' ? 'Release' : 'Debug', '--target', 'install'], { isHeavy: true, buildOnly: true });
    } else run(['make', `-j${JOBS}`, ...(prefix ? ['install'] : [])], { isHeavy: true, buildOnly: true });
}

// A project with Autoconf's configure: the machine, the library's kind and the prefix are the tool's to say.
export function configure(context) {
    const { args = [], prefix, libType, toolchain, run } = context;
    copySource(context);
    run(['./configure', `--disable-${libType === 'shared' ? 'static' : 'shared'}`, ...(toolchain.triple ? [`--host=${toolchain.triple}`] : []), ...args, `--prefix=${prefix}`]);
    make(context, ['install']);
}

// For a build that writes into its own sources. make compares times, so the copy starts afresh with the extracted ones.
export function copySource({ source, work }) {
    const contains = (parent, child) => {
        const relative = path.relative(parent, child);
        return relative !== '..' && !relative.startsWith('..' + path.sep) && !path.isAbsolute(relative);
    };
    if (!work || contains(work, source) || contains(source, work)) throw new Error('crossbind: copySource needs a separate work folder.');
    fs.rmSync(work, { recursive: true, force: true });
    fs.cpSync(source, work, { recursive: true, preserveTimestamps: true });
    // Docker Desktop's file sharing now and then refuses install's chmod on a file it has just written: this one finishes it.
    fs.copyFileSync(INSTALL, `${work}/crossbind-install.sh`);
    fs.chmodSync(`${work}/crossbind-install.sh`, 0o755);
}

export function make({ work, run }, args = []) {
    run(['make', `-j${JOBS}`, `INSTALL=${work}/crossbind-install.sh`, ...args], { isHeavy: true, buildOnly: true });
}

// One file of the programs CMake made in `dir`, with each of `commands` in it: `into`'s own where no other is asked for by
// name. It is asked as every such program is, by argv[0], and by its first argument where nobody can set that.
export function joinPrograms(context, { into, target = into, commands, dir, linkFlags = [] }) {
    const { source, work, prefix, machine, toolchain, run, read = (file) => fs.readFileSync(file, 'utf8') } = context;
    if (!commands.includes(into) || ![into, target, ...commands].every(name => /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(name))) throw new Error('crossbind: invalid program name.');
    const ending = machine.executableSuffix ?? '';
    const objectsIn = (tool) => `${work}/${dir}/CMakeFiles/${tool === into ? target : tool}.dir`;
    // flags.make is quoted for a shell: \" is a quote, and a plain pair goes.
    const unquoted = (token) => token.replaceAll('\\"', '\0').replaceAll('"', '').replaceAll('\0', '"');
    const flagsOf = (tool) => {
        const text = read(`${objectsIn(tool)}/flags.make`);
        return ['CXX_DEFINES', 'CXX_INCLUDES', 'CXX_FLAGS'].flatMap((key) => (text.match(new RegExp(`^${key} = (.*)$`, 'm'))?.[1] ?? '').split(' ').filter(Boolean).map(unquoted));
    };
    const sourceOf = (tool) => {
        const found = [`${source}/${dir}/${tool}_bin.cpp`, `${source}/${dir}/${tool}.cpp`].find((file) => fs.existsSync(file));
        if (!found) throw new Error(`crossbind: joinPrograms finds no source for ${tool} in ${dir}.`);
        return found;
    };
    // Where CMake compiles them: for Windows it keeps long lists in files, and names those from there.
    const compile = (from, flags, to) => run([toolchain.buildEnv.CXX, ...flags, '-c', from, '-o', to], { in: `${work}/${dir}` });

    const folder = `${work}/crossbind-joined`;
    fs.rmSync(folder, { recursive: true, force: true });
    fs.mkdirSync(folder, { recursive: true });
    // A program of several sources keeps the objects CMake made of the others: only the one with main() is compiled again.
    const objects = commands.flatMap((tool) => {
        const main = sourceOf(tool);
        compile(main, [...flagsOf(tool), `-Dmain=${tool}_joined_main`], `${folder}/${tool}.o`);
        const others = fs.readdirSync(objectsIn(tool), { recursive: true }).map(String).sort()
            .filter((file) => /\.(o|obj)$/.test(file) && !path.basename(file).startsWith(`${path.basename(main)}.`));
        return [`${folder}/${tool}.o`, ...others.map((file) => `${objectsIn(tool)}/${file}`)];
    });
    fs.writeFileSync(`${folder}/dispatcher.cpp`, dispatcherOf(into, commands));
    compile(`${folder}/dispatcher.cpp`, flagsOf(into), `${folder}/dispatcher.o`);

    // CMake's own link line of `into`, with other objects and another output.
    const line = read(`${objectsIn(into)}/link.txt`).trim().split('\n').at(-1);
    const its = new RegExp(`CMakeFiles/${target}\\.dir/(?:\\S+\\.(?:obj|o)|objects\\.a)\\b`, 'g');
    const first = line.search(its);
    if (first === -1) throw new Error(`crossbind: joinPrograms finds no object of ${target} in its link.txt.`);
    const joined = line.replace(its, (_, at) => (at === first ? [`${folder}/dispatcher.o`, ...objects].join(' ') : '')).replace(/(^|\s)-o\s+\S+/, ` -o ${folder}/${into}${ending}`);
    run([...joined.match(/(?:[^\s"']+|"[^"]*"|'[^']*')+/g).map(unquoted), ...linkFlags], { in: `${work}/${dir}` });

    commands.forEach((tool) => fs.rmSync(`${prefix}/bin/${tool}${ending}`, { force: true }));
    fs.copyFileSync(`${folder}/${into}${ending}`, `${prefix}/bin/${into}${ending}`);
    fs.chmodSync(`${prefix}/bin/${into}${ending}`, 0o755);
}

function dispatcherOf(into, commands) {
    const others = commands.filter((tool) => tool !== into);
    return [
        '#include <cstring>',
        ...commands.map((tool) => `int ${tool}_joined_main(int, char**);`),
        'using Main = int (*)(int, char**);',
        'static Main commandOf(const char* name) {',
        ...others.map((tool) => `    if (!std::strcmp(name, "${tool}")) return ${tool}_joined_main;`),
        '    return nullptr;',
        '}',
        'int main(int argc, char** argv) {',
        '    const char* own = argc > 0 ? argv[0] : "";',
        '    for (const char* c = own; *c; ++c) if (*c == \'/\' || *c == 92) own = c + 1;',
        '    if (Main command = commandOf(own)) return command(argc, argv);',
        '    if (Main command = argc > 1 ? commandOf(argv[1]) : nullptr) return command(argc - 1, argv + 1);',
        `    return ${into}_joined_main(argc, argv);`,
        '}',
        '',
    ].join('\n');
}
