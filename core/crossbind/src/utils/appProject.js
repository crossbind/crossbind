import { assertCompanion } from './companions.js';

// The extension that hosts the project's apps: the one crossbind.config.js lists with a host, whose role gives crossbind
// app's commands, an app's build, its page's api and the preview.
export const hostOf = (extensions) => (extensions ?? []).find((extension) => extension.host) ?? null;

// What only the host does, in a project that lists none: crossbind's own is named as every extension is.
export const noHost = (doing) => new Error(`crossbind: ${doing}, which the extension that hosts apps does, and crossbind.config.js lists none: crossbind add @crossbind/extension-app adds crossbind's own.`);

let loaded = null;

// The host's role, loaded once crossbind's state has: its modules import crossbind's own, which a config's load cannot.
// Its package goes with this crossbind's release, as a companion does. null where the project lists no host.
export async function loadAppHost(extensions) {
    const host = hostOf(extensions);
    if (!host) return null;
    if (loaded?.root !== host.root) {
        assertCompanion(host.root);
        loaded = { root: host.root, role: await host.host() };
    }
    return loaded.role;
}

// The role loadAppHost loaded, for what runs without waiting, as a tool's api does: null before it, or without a host.
export const loadedAppHost = (extensions) => (loaded && loaded.root === hostOf(extensions)?.root ? loaded.role : null);

// The root of the host this run loaded: a dependency built for the app compiles against it while state.config is its own.
export const loadedHostRoot = () => loaded?.root ?? null;

// A project an app builds from: one that says it is an app, or that lists the host and leaves its environment to the
// command that builds it.
export const isAppProject = ({ target, extensions }) => target?.runtimeEnv === 'app' || (!target?.runtimeEnv && Boolean(hostOf(extensions)));

// Stops what only an app does, in a project that is none, saying what would make it one.
export function assertAppProject(config, doing) {
    if (isAppProject(config)) return;
    const { runtimeEnv } = config.target;
    if (!runtimeEnv) throw noHost(doing);
    throw new Error(`crossbind: ${doing}, and this project's target.runtimeEnv says ${runtimeEnv}: leave it out, or set it to 'app'.`);
}
