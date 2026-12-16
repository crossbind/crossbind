import pageInfo, { glue, output as pageOutput, target as hostTarget } from './page.js';
import { nativeSourceDirs } from '../utils/nativeSourceStamp.js';
import fs from 'node:fs';
import upath from 'upath';
import state from '../state/index.js';
import { projectOf } from '../state/loadConfig.js';
import buildDependencies from '../actions/buildDependencies.js';
import pageLicensesAsset from '../actions/pageLicenses.js';
import isAppBuild from '../utils/appBuild.js';
import appSourceFiles, { appSourceImports } from '../utils/appSources.js';
import { loadedAppHost, noHost } from '../utils/appProject.js';
import getCrossbindScript, { getLanguageScript, getLicensesScript } from './getCrossbindScript.js';
import getDependFilePath from './getDependFilePath.js';
import {
    ISOLATION_HEADERS, createLinker, devChange, outputsOf, serveOutputs, writeOutputs,
} from './glue.js';
import { NO_WEB_TARGET, hostTargets, nativeTarget, webTargets } from './pageTargets.js';
import {
    bridgeLanguages, languageOfFile, languageOfPackage, languages,
} from '../utils/languages.js';

// What a file is to crossbind: what the language whose file it is calls it, as C++ calls its files a header or a module,
// else its name; a C or C++ source, which crossbind compiles itself; or null.
function kindOf(file) {
    const language = languageOfFile(file);
    if (language) return language.kindOf?.(file) ?? language.name;
    return state.config.ext.source.some((extension) => file.endsWith(`.${extension}`)) ? 'source' : null;
}

// A file of the native folders that is neither C nor C++ and no language of the project builds: a tool would read it as
// JavaScript. What a tool asks with a query, as ?raw, or a script of its own, is none of crossbind's.
const NOT_NATIVE = /\.(m?[jt]sx?|c[jt]s|css|json)$/;
// The endings cpp takes unless it is told others, which a project that lists no cpp is most often missing it for.
const CPP_FILES = /\.(h|hpp|hxx|hh|i)$/;
function assertBuilt(file) {
    if (file.includes('?') || NOT_NATIVE.test(file)) return;
    const isNative = state.config.paths.native.some((dir) => {
        const inside = upath.relative(dir, file);
        return inside && !inside.startsWith('..') && !upath.isAbsolute(inside);
    });
    if (!isNative) return;
    const unbuilt = `crossbind: ${upath.relative(state.config.paths.project, file)}: no extension of this project builds ${upath.extname(file)} files.`;
    if (CPP_FILES.test(file)) throw new Error(`${unbuilt} C and C++ headers are cpp's: list cpp() in crossbind.config.js (crossbind add @crossbind/extension-cpp).`);
    throw new Error(`${unbuilt} List the one that does in crossbind.config.js (crossbind add <its package>); crossbind.dev/extensions lists them.`);
}

function filesUnder(dir) {
    return fs.readdirSync(dir).flatMap((name) => {
        const file = upath.join(dir, name);
        const stats = fs.statSync(file);
        if (stats.isFile()) return [file];
        return stats.isDirectory() ? filesUnder(file) : [];
    });
}

// A folder a tool gives as written, as plain Rollup gives it, is its working directory's: codesign and the images' steps
// run in other directories. One it gives absolute stays as it is: on Windows, resolving /dist would put a drive in it.
const fromTool = (dir) => (upath.isAbsolute(dir) ? dir : upath.resolve(dir));

// A module crossbind writes into its build folder for a tool that resolves an import to a file alone, written anew only
// as it changes, which a tool's watch would take as an edit.
function writtenModule(file, source) {
    if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== source) {
        fs.mkdirSync(upath.dirname(file), { recursive: true });
        fs.writeFileSync(file, source);
    }
    return file;
}

// A language's package ships no JS entry, so a tool that resolves a bare import as Node does finds the entry its language
// gives instead.
function packageEntries() {
    return (state.config.allDependencies ?? [])
        .filter((dep) => languageOfPackage(dep) && dep.package?.name)
        .map((dep) => ({ name: dep.package.name, entry: upath.toUnix(languageOfPackage(dep).entry(dep)) }))
        .filter(({ entry }) => fs.existsSync(entry));
}

// What a bundler integration needs of crossbind, once per tool session: the targets of the page it builds, what turns a
// native import into a module, the glue it links and serves or emits, and an app's build and dev session.
export default function integrationApi() {
    const isApp = !projectOf(state.config) && isAppBuild();
    // The extension that hosts apps gives an app's targets, its build and its dev session, the preview and crossbind/app.
    const host = loadedAppHost(state.config.extensions);
    const hostRole = () => {
        if (!host) throw noHost(isApp ? "an app's page builds" : "crossbind/app is an app's");
        return host;
    };
    // One entry per bridge: a repeated one would change the Bridge lib's fingerprint.
    const bridges = new Set();
    let page = null;
    let preview;
    let app = null;

    const pageTargets = () => {
        page ??= glue ? hostTargets(hostTarget) : isApp ? hostRole().appTargets() : webTargets();
        if (!page) throw new Error(NO_WEB_TARGET);
        return page;
    };
    const prepare = (target) => {
        if (glue) return Promise.resolve();
        const params = pageTargets().params;
        const machine = projectOf(state.config) && !isApp ? { arch: [target.arch], runtime: [target.runtime] } : {};
        return buildDependencies({ targetParams: { ...params, ...machine, buildType: [target.buildType] } });
    };
    const linker = createLinker(bridges, prepare);

    return Object.freeze({
        page: pageInfo,
        get ext() {
            return { source: [...state.config.ext.source] };
        },
        // What crossbind writes itself, the project, and where crossbind.config.js puts the page's files: null leaves them to
        // the tool.
        get dirs() {
            const {
                build, cache, project, output,
            } = state.config.paths;
            return {
                build, cache, project, artifacts: output, output: projectOf(state.config) || output === build ? null : output,
            };
        },
        isolationHeaders: ISOLATION_HEADERS,
        // The page's build: a browser's wasm, or in an app build the app's host. Each of release and debug stands in for
        // the other when crossbind.config.js leaves one out.
        get targets() {
            return pageTargets();
        },
        // The web build, or null when crossbind.config.js leaves no wasm32 browser target.
        get web() {
            return webTargets();
        },
        nativeTarget,
        get app() {
            if (!isApp) return null;
            app ??= hostRole().appApi({ pageTargets, fromTool, kindOf });
            return app;
        },
        get preview() {
            if (isApp || !host) return null;
            if (preview === undefined) preview = host.previewApi({ fromTool, writtenModule });
            return preview;
        },
        kindOf,
        // The languages crossbind binds, C and C++ first, each by its name, the endings of its files and the schemes of its
        // imports, and the language a file is, or null: a tool names none of them.
        languages: () => languages().map(({ name, files, schemes }) => ({ name, files: [...files], schemes: [...schemes] })),
        languageOf: (file) => languageOfFile(file)?.name ?? null,
        // crossbind/app: the app host's page api.
        pageApi: () => (isApp || host ? hostRole().pageApi() : null),
        // A dependency's file for an import: a package's header, a cargo: crate, a Conan package's header.
        resolve: (source, target) => getDependFilePath(source, target) ?? null,
        // Before any transform: a header's bridge reads the include roots of every dependency, and a cargo dependency built
        // for another target only is there but lacks this one until the build makes it.
        prepare,
        // `atBase`: the integration serves the glue at `base` itself, which a bundler's public path then does not replace.
        transform(file, target, { base = '/', liveExports = false, atBase = false } = {}) {
            const language = languageOfFile(file);
            if (!language) {
                if (!kindOf(file)) assertBuilt(file);
                return null;
            }
            // A language that binds no bridge, as Rust, needs no bridge file: its native bridge is its package's, or the
            // app's own, which its surface writes, and this emits only the JS proxy module.
            if (!language.bind) return getLanguageScript(target, file, { base, atBase });
            const bridge = language.bind(file, target);
            bridges.add(bridge);
            return getCrossbindScript(target, bridge, { base, liveExports, atBase });
        },
        // A tool that keeps a header's module while the app's imports change binds the files a source imports again.
        bindImports: (code, file, target) => bridgeLanguages().flatMap((language) => language.bindImports(code, file, target)),
        link: linker.link,
        outputs: outputsOf,
        writeOutputs,
        serve: (target, options) => serveOutputs(linker, target, options),
        // The names the app imports decide what a header binds, so a watcher transforms a header again after any of these.
        appSources: () => appSourceFiles(state.config.paths.project, state.config.paths.output),
        // What those sources import, past comments and imports of types alone, for a tool that names each import ahead.
        appImports: () => appSourceImports(state.config.paths.project, state.config.paths.output),
        nativeDirs: () => glue ? [] : nativeSourceDirs(state.config),
        nativeFiles: () => glue ? [] : nativeSourceDirs(state.config).filter((dir) => fs.existsSync(dir)).flatMap(filesUnder),
        packageEntries,
        changed: (file) => devChange(file, { kindOf, bridges, ...pageTargets() }),
        // A page that reads its licenses with crossbind/licenses finds them beside the glue: the list of the files the
        // page's output holds, which `dir`, where the glue goes, gets when given.
        async licenses(files, { dir = null } = {}) {
            if (!Array.isArray(files)) throw new Error("crossbind: api.licenses(files) takes the files the page's output holds, a list of their paths as the tool names them.");
            const asset = await pageLicensesAsset(files, { platform: pageTargets().release.platform, runtimeEnv: isApp ? 'app' : pageOutput });
            if (asset && dir) {
                fs.mkdirSync(fromTool(dir), { recursive: true });
                fs.writeFileSync(upath.join(fromTool(dir), asset.fileName), asset.source);
            }
            return asset;
        },
        // crossbind/licenses for the page, which reads the list at the base the page loads the glue from.
        licensesModule: (options) => writtenModule(upath.join(state.config.paths.build, 'licenses.mjs'), getLicensesScript(options)),
    });
}
