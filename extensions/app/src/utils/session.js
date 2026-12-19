import { AsyncLocalStorage } from 'node:async_hooks';

// A command may start another build. Keep its project and signing settings
// with the callback that received them, also while it awaits a tool.
const active = new AsyncLocalStorage();
export const host = () => active.getStore().host;
export const appConfig = () => active.getStore().config;

export function during({ host, settings, number }, options, run) {
    const config = {
        app: options, extensions: host.extensions, system: settings ?? {}, number,
        general: { name: host.name }, package: host.package, paths: host.paths,
    };
    return active.run({ host, config }, run);
}
