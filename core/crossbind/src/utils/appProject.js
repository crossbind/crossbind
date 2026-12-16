import { platformSpec } from '../config/platforms.js';

// The extension that hosts the project's apps: the one crossbind.config.js lists with a host, whose role gives crossbind
// app's commands, an app's build, its page's api and the preview.
export const hostOf = (extensions) => (extensions ?? []).find((extension) => extension.host) ?? null;

// What only the host does, in a project that lists none: crossbind's own is named as every extension is.
export const noHost = (doing) => new Error(`crossbind: ${doing}, which the extension that hosts apps does, and crossbind.config.js lists none: crossbind add @crossbind/extension-app adds crossbind's own.`);

// Pass a snapshot to the host, never the driver's mutable configuration.
export function hostProject(config) {
    const { base, build, output, project } = config.paths;
    return {
        name: config.general?.name, package: config.package, paths: { base, build, output, project },
        extensions: config.extensions ?? [],
        minimum(platform) {
            const { spec } = platformSpec(config, { platform });
            return Object.values(spec.machines)[0].version;
        },
    };
}

let loaded = null;

// The host's role, loaded once crossbind's state has: its modules import crossbind's own, which a config's load cannot.
// A project that lists no host has no such role.
export async function loadAppHost(extensions) {
    const host = hostOf(extensions);
    if (!host) return null;
    if (loaded?.root !== host.root) {
        loaded = { root: host.root, role: await host.host() };
    }
    return loaded.role;
}

// The root of the host this run loaded: a dependency built for the app compiles against it while state.config is its own.
export const loadedHostRoot = () => loaded?.root ?? null;
