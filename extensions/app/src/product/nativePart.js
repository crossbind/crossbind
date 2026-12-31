import path from 'node:path';
import { appConfig, appFiles, getContentHash, host } from '../crossbind.js';
import appContext from '../actions/appContext.js';
import extensionsInApp from '../actions/extensionsInApp.js';
import { HERMES } from '../utils/hermes.js';
import resolveAppHostRoot, { resolveAppEmbindJsiRoot } from '../utils/resolveAppHost.js';

const ID_LENGTH = 16;
const PLATFORMS = ['macos', 'ios', 'linux', 'windows', 'android'];
const API_PLATFORMS = { darwin: 'macos', win32: 'windows' };
// What the app is called and shown with, which its page does not depend on.
const LOOKS = ['name', 'icon'];
// What an extension's options are given in place of what changes from one version of the app to the next.
const ANY_VERSION = { name: 'app', version: '0.0.0', appleVersion: '0.0.0', versionCode: 1, buildNumber: '1' };

// The files and folders a part names that are no source of its own: what the app carries, and what Gradle and Xcode take.
const carriedBy = (part, platform) => [part, part[platform] ?? {}].flatMap(({ files, java, resources, assets, manifest, hybridManifests, verification, targets }) => [
    files, java, resources, assets, manifest, hybridManifests, verification, targets?.map((target) => target.resources),
].flat(2)).filter(Boolean);

const replaced = (object, values) => Object.defineProperties({}, {
    ...Object.getOwnPropertyDescriptors(object), ...Object.getOwnPropertyDescriptors(values),
});
function contextOfAnyVersion(platform) {
    const { project, app } = appContext(platform);
    return { app: replaced(app, ANY_VERSION), project: replaced(project, { package: { ...project.package, version: ANY_VERSION.version } }) };
}

const without = (value, keys) => Object.fromEntries(Object.entries(value).filter(([key]) => !keys.includes(key)));

// The id of the app's native part on one platform: all that a page of it may count on, which an update of the page alone
// leaves as it is in the installed app. Two builds have one id when their native sources, their packages and what the config
// compiles in are the same; the app's version, its name, its icon and its page may differ. Work it out before a store's
// requirements change the config: one page then fits the app from each of them.
export function nativePartId(target) {
    const platform = API_PLATFORMS[target] ?? target;
    const { app, paths } = appConfig();
    const { native } = host();
    const others = PLATFORMS.filter((name) => name !== platform);
    const skipped = [paths.build, paths.output];
    const code = (root) => native.extensionCode(root, { project: paths.project, skipped });
    const parts = extensionsInApp(platform, contextOfAnyVersion(platform)).map(({ name, root, app: part, roles, given, options, update }) => ({
        name,
        code: code(root),
        carried: carriedBy(part, platform).map((file) => [file, native.contentOf(path.join(root, file))]),
        // Android's strings hold the ids of services alone, as one of Crashlytics' that is new with each build, and tv a picture.
        part: { ...without(part, [...others, 'licenses']), [platform]: without(part[platform] ?? {}, ['strings', 'tv']) },
        roles,
        given,
        // Where updates come from is nothing a page counts on.
        options: update ? null : options ?? null,
    }));
    const facts = {
        host: [code(resolveAppHostRoot()), code(resolveAppEmbindJsiRoot()), HERMES.version],
        app: without(app, [...LOOKS, ...others]),
        files: appFiles(appConfig()).map((file) => [file, native.contentOf(path.resolve(paths.project, file))]),
        parts,
    };
    return getContentHash(`${native.inputs(platform)}\n${native.canonical(facts, [paths.project, paths.base])}`).slice(0, ID_LENGTH);
}
