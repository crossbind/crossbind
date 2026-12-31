// <crossbind/app.h>, which an app's own code includes for the host's functions (the reference's crossbind/app).

import fs from 'node:fs';
import isAppBuild from './appBuild.js';
import { hostOf, loadedHostRoot, noHost } from './appProject.js';
import { outputsOf } from '../config/outputs.js';
import { platformFor } from '../config/platforms.js';

// In a run that builds an app its project's native code compiles against the header, with CROSSBIND_APP defined, on every
// platform an app runs on, and in every flavour of that platform's archives, which share one build. A library and an
// app's web build get neither.
function hostOutput(config, target) {
    if (!target.forHost && !isAppBuild(config)) return;
    const host = hostOf(config.extensions);
    if (!host) return;
    const { machine, name: platform, arch } = platformFor(config, target);
    const request = { platform, arch, machine, threading: target.runtime, buildType: target.buildType };
    const output = [...outputsOf(config.extensions).values()].flat()
        .find(({ extension, given, runsOn }) => extension.name === host.name && runsOn({ forms: [], ...request, given }));
    if (output) return output.compileFlags?.(request) ?? [];
}

export const compilesAsApp = (config, target) => Boolean(hostOutput(config, target));
export const appCompileOptions = (config, target) => hostOutput(config, target) ?? [];

export function appApiHeader(config) {
    const root = loadedHostRoot() ?? hostOf(config.extensions)?.root;
    if (!root) throw noHost("an app's native code compiles against <crossbind/app.h>");
    const header = `${root}/cpp/include/crossbind/app.h`;
    if (!fs.existsSync(header)) throw new Error(`crossbind: the host at ${root} has no <crossbind/app.h>; update it to the version of crossbind.`);
    return header;
}

// The app host can lie outside the docker mount, so the header is copied into the build tree first; returns the
// include dir.
export function stageAppApiInclude(config, dir) {
    fs.mkdirSync(`${dir}/include/crossbind`, { recursive: true });
    fs.copyFileSync(appApiHeader(config), `${dir}/include/crossbind/app.h`);
    return `${dir}/include`;
}
