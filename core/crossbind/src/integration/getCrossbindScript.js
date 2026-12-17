import { isWebTarget } from '../config/targets.js';
import getData from '../actions/getData.js';
import loadJson from '../utils/loadJson.js';
import { languageOfFile } from '../utils/languages.js';
import { roleOf } from '../utils/languageRoles.js';
import { UNBOUND_MESSAGE } from '../runtime/adapters/unboundMessage.js';

// `base` is where the bundler serves the app from, as Vite's `base` names it; webpack's public path wins at run time,
// unless `atBase` says the integration serves the glue at `base` itself. Metro asks for `liveExports`: it keeps a header's
// module as it first transformed it while the app's imports change.
export default function getCrossbindScript(config, target, bridgePath, { base = '/', liveExports: isLive = false, atBase = false } = {}) {
    if (!bridgePath) {
        throw new Error('getCrossbindScript needs the bridge file of the imported header');
    }
    const script = buildScript(config, target, loadJson(`${bridgePath}.exports.json`), base, atBase);
    return isLive ? `${script}${liveExportsScript()}` : script;
}

// A name the module does not export comes off the booted module: undefined before initNative. A name the module the page
// or app loaded lacks, exported or not, is a function that says why. Serialized into the generated module, so it
// references nothing outside itself.
export function liveExports(exportsObject, unbound) {
    return new Proxy(exportsObject, {
        get(target, name, receiver) {
            const value = Reflect.get(target, name, receiver);
            const bound = globalThis.__crossbindModule;
            if (value != null || !bound || typeof name !== 'string' || ['then', 'default', 'toJSON'].includes(name)) return value;
            if (bound[name] !== undefined) return bound[name];
            if (!/^[A-Za-z_]\w*$/.test(name)) return value;
            return function notBound() {
                throw new Error(`crossbind: ${name} ${unbound}`);
            };
        },
    });
}

function liveExportsScript() {
    return `
        const __crossbindLiveExports = ${liveExports.toString()};
        if (typeof module === 'object' && module) module.exports = __crossbindLiveExports(module.exports, ${JSON.stringify(UNBOUND_MESSAGE)});
    `;
}

// The names a language's file exports, from its surface, which also writes the bridge its build links, as
// createBridgeFile writes a header's.
export function getLanguageNames(config, file) {
    return roleOf(languageOfFile(file)).surface(file, { config: config });
}

// A language's file as a header's import: the same proxy module, with per-symbol lets assigned inside this module's
// initNative, over the names its surface gives.
export function getLanguageScript(config, target, file, { base = '/', atBase = false } = {}) {
    return buildScript(config, target, getLanguageNames(config, file), base, atBase);
}

function buildScript(config, target, symbols, base, atBase = false) {
    if (!target) {
        throw new Error('The target is not available!');
    }
    const env = JSON.stringify(getData(config, 'env', target));
    let getPlatformScript = getReactNativeScript;
    if (target.hostPage) getPlatformScript = getAppScript;
    else if (isWebTarget(target)) getPlatformScript = getWebScript;

    let symbolExportDefineString = '';
    let symbolExportAssignString = '';
    if (symbols && Array.isArray(symbols)) {
        // A symbol is either a plain name or { local, wire }: the second form exports `local`
        // while reading the differently registered `wire` name off the module.
        const pairs = symbols.map((s) => (typeof s === 'string' ? { local: s, wire: s } : s));
        symbolExportDefineString = pairs.map((s) => `export let ${s.local} = null;`).join('\n');
        symbolExportAssignString = pairs.map((s) => `${s.local} = m.${s.wire};`).join('\n');
    }

    return `
        ${getPlatformScript(env, base, atBase)}

        export let AllSymbols = {};
        ${symbolExportDefineString}

        // Each proxy module registers how to bind its own exports, so one init() - from 'crossbind'
        // or from any single module - resolves every imported module. Binding only inside the
        // owning module's init is what leaves the others' exports null.
        function __crossbindBind(m) {
            AllSymbols = m;
            ${symbolExportAssignString}
        }

        if (!globalThis.__crossbindBinders) globalThis.__crossbindBinders = new Set();
        globalThis.__crossbindBinders.add(__crossbindBind);
        // Imported after the runtime booted: this registration missed the run, so bind now.
        if (globalThis.__crossbindModule) __crossbindBind(globalThis.__crossbindModule);

        function __crossbindInit(config = {}) {
            // Boot once per app: the wasm module (or the JSI lib) must only start once.
            if (!globalThis.__crossbindBootPromise) {
                globalThis.__crossbindBootPromise = __crossbindBoot(config);
            }
            return globalThis.__crossbindBootPromise.then((m) => {
                globalThis.__crossbindModule = m;
                globalThis.__crossbindBinders.forEach((bind) => bind(m));
                return m;
            });
        }

        // Dropping the boot promise here is what lets a later init() start a fresh runtime;
        // the bound exports stay pointed at the dead module until it does.
        __crossbindInit.terminate = function terminate() {
            globalThis.__crossbindBootPromise = null;
            globalThis.__crossbindModule = null;
            if (globalThis.Crossbind && globalThis.Crossbind.initNative.terminate) {
                globalThis.Crossbind.initNative.terminate();
            }
        };

        // Every generated module owns initNative(): one call boots the runtime and binds
        // every imported module, so the app calls it from whichever import it already has.
        export { __crossbindInit as initNative };
    `;
}

function getReactNativeScript(env) {
    return `
        import { TurboModuleRegistry } from 'react-native';
        import Module from '@crossbind/core-embind-jsi';

        const RNJsiLib = TurboModuleRegistry.get('RNJsiLib');

        function setEnv() {
            const env = ${env};
            const CROSSBIND_DATA_PATH = Module.Crossbind.getEnv('CROSSBIND_DATA_PATH');

            Object.entries(env).forEach(([key, value]) => {
                Module.Crossbind.setEnv(key, value.replace('_CROSSBIND_DATA_PATH_', CROSSBIND_DATA_PATH), false);
            });
        }

        // Starting the JSI lib twice re-runs every embind registration and aborts with
        // "Cannot register public name ... twice", so __crossbindInit keeps this to one call.
        async function __crossbindBoot() {
            if (!RNJsiLib || !RNJsiLib.start) {
                throw new Error('Module failed to initialise.');
            }
            await RNJsiLib.start();
            setEnv();
            return Module;
        }
    `;
}

// The base the boot code loads the glue from: webpack's public path at run time, unless the integration serves the glue
// at `base` itself.
const bootBase = (base, atBase) => (atBase ? JSON.stringify(base) : `(typeof __webpack_public_path__ === 'string' ? __webpack_public_path__ : ${JSON.stringify(base)})`);

// crossbind/licenses as an integration hands it the page: the list beside the glue, at the base the page loads the glue
// from, which no route of the page moves. It reads the list with the module crossbind/runtime/licenses.js, which the page then
// holds, and which tells the build to write the list.
export const getLicensesScript = ({ base = '/', atBase = false } = {}) => `import { licensesAt } from 'crossbind/runtime/licenses.js';\n\nexport const licenses = () => licensesAt(${bootBase(base, atBase)});\n`;

// An app's page loads the runtime the app serves as crossbind.js, which asks the app's host for the module. The build's
// env is the host's own, so the page passes on only what initNative() is given.
function getAppScript(env, base, atBase) {
    return `
        function __crossbindBoot(config) {
            const base = new URL(${bootBase(base, atBase)} || './', document.baseURI).href;
            return import(/* webpackIgnore: true */ /* @vite-ignore */ base + 'crossbind.js')
                .then(() => window.Crossbind.initNative(config));
        }
    `;
}

function getWebScript(env, base, atBase) {
    const params = `{
        path: base,
        ...config,
        env: {...${env}, ...config.env},
        paths: {
            wasm: 'crossbind.wasm',
            data: 'crossbind.data.txt',
            worker: 'crossbind.js',
            js: 'crossbind.js',
        }
    }`;

    return `
        function __crossbindBoot(config) {
            const base = new URL(${bootBase(base, atBase)} || './', document.baseURI).href;
            return import(/* webpackIgnore: true */ /* @vite-ignore */ base + 'crossbind.js')
                .then(n => window.Crossbind.initNative(${params}));
        }
    `;
}
