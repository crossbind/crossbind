import fs from 'node:fs';
import path from 'node:path';
import { releaseKey } from '@crossbind/extension-android-key/signing';
import { appCategory, appDisplayName, appEncryption, androidAppId, appId, appUrlSchemes, fileTypeOwners, linuxDepends,
    createNativeBridges, getBuildTargets, state } from '../crossbind.js';
import buildApp, { androidVersion, appNamesOf, appOutputName, appTeam, assertAppRunner, publishApp } from '../actions/buildApp.js';
import { readAppIcon } from '../utils/appIcon.js';
import extensionsInApp from '../actions/extensionsInApp.js';
import { resolveHermesDsym } from '../utils/hermes.js';
import { archiveIosApp, addDsyms } from './iosArchive.js';

const CATEGORIES = { macos: 'darwin', linux: 'linux' };

function meeting(options, needs) {
    const macos = { ...options.macos };
    if (needs.isSandboxed) macos.sandbox = true;
    if (needs.minimumSystem && (!macos.minimumVersion || macos.minimumVersion.localeCompare(needs.minimumSystem, undefined, { numeric: true }) < 0)) {
        macos.minimumVersion = needs.minimumSystem;
    }
    return { ...options, macos };
}

export function facts({ platform, needs, settings }, given) {
    const options = meeting(given, needs);
    const parts = extensionsInApp(platform);
    const updaters = parts.filter(part => part.update);
    if (updaters.length > 1) throw new Error('crossbind: only one app part can provide updates on ' + platform);
    const { config } = state;
    const isAndroid = platform === 'android';
    const isMac = platform === 'macos';
    const signed = {
        android: () => Boolean(releaseKey(settings)?.isOpen),
        ios: () => needs.isSigned !== false && Boolean(settings.APPLE_SIGNING_IDENTITY),
        macos: () => needs.isSigned !== false && Boolean(settings.APPLE_SIGNING_IDENTITY),
        windows: () => Boolean(settings.WINDOWS_SIGNING_STORETYPE),
    };
    return {
        id: options.id === undefined ? undefined : (isAndroid ? androidAppId : appId)(config),
        name: appDisplayName(config),
        number: isAndroid ? androidVersion().code : undefined,
        team: ['macos', 'ios'].includes(platform) ? appTeam() || settings.XCODE_DEVELOPMENT_TEAM || undefined : undefined,
        icon: readAppIcon(config)?.file,
        category: appCategory(config)?.[CATEGORIES[platform]],
        encryption: appEncryption(config) ?? undefined,
        urlSchemes: appUrlSchemes(config),
        fileTypes: fileTypeOwners(config).map(({ extension, ...type }) => type),
        depends: platform === 'linux' ? linuxDepends(parts) : undefined,
        executable: platform === 'windows' ? `${config.general.name}.exe` : config.general.name,
        update: needs.update === false ? undefined : updaters[0]?.update,
        isSandboxed: isMac ? options.macos?.sandbox : undefined,
        minimumSystem: isMac ? options.macos?.minimumVersion : undefined,
        isSigned: signed[platform]?.(),
    };
}

// Use the existing native host until the page and app parts move. Changes for a store
// are scoped to its own build, including the extensions compiled into the host.
export async function assemble(context, options) {
    const { needs, targets, settings, number } = context;
    const { config } = state;
    const { app, extensions, system } = config;
    const oldNumber = process.env.CROSSBIND_APP_BUILD_NUMBER;
    try {
        config.app = meeting(options, needs);
        if (needs.update === false) config.extensions = extensions.filter(one => !one.gives?.['app:part']?.update && one.packager?.makes !== 'update');
        config.system = { ...system, XCODE_DEVELOPMENT_TEAM: settings.XCODE_DEVELOPMENT_TEAM };
        if (number != null) process.env.CROSSBIND_APP_BUILD_NUMBER = String(number);
        const selected = getBuildTargets({
            platform: [targets[0].target.platform], arch: targets.map(job => job.target.arch),
            runtime: [targets[0].target.runtime], buildType: [context.buildType], runtimeEnv: ['app'],
        }).filter(target => target.runtimeEnv === 'app')
            .map(target => ({ ...target, ...appNamesOf(target, config.general.name) }));
        selected.forEach(assertAppRunner);
        const bridges = createNativeBridges(selected).headers.flatMap(header => header.bridge ?? []);
        for (const target of selected) await buildApp(target, { bridges });
        const together = ['ios', 'android', 'macos'].includes(context.platform);
        const groups = together ? [selected] : selected.map(target => [target]);
        const files = {};
        for (const group of groups) Object.assign(files, await publish(group, context));
        return files;
    } finally {
        Object.assign(config, { app, extensions, system });
        if (oldNumber === undefined) delete process.env.CROSSBIND_APP_BUILD_NUMBER;
        else process.env.CROSSBIND_APP_BUILD_NUMBER = oldNumber;
    }
}

// Packagers get the clean project in work. Publish its entries separately so builds
// by Xcode and Gradle can keep their own files beside the generated ones.
function projectFiles(dir, name) {
    const entries = fs.readdirSync(dir).map(child => [path.join(dir, child), name + '/' + child]);
    return { [dir]: { form: 'project' }, ...Object.fromEntries(entries) };
}

const endings = { '.apk': 'apk', '.aab': 'aab', '-symbols.zip': 'symbols' };
async function publish(group, { project, work, forms, platform, needs, settings, page, run, targets }) {
    const [target] = group;
    const release = target.buildType === 'release';
    const suffix = release ? '' : '.debug';
    const desktop = !page && ['linux', 'windows'].includes(platform);
    const name = platform === 'macos' ? project.name + suffix + '.app' : desktop ? target.appName : appOutputName(target) + suffix;
    const to = path.join(work, name);
    const execute = platform === 'windows' ? targets.find(job => job.target.arch === target.arch).run : run;
    publishApp(target, { to, page, group, run: execute, needs, settings });
    const symbols = forms.includes('symbols') || forms.includes('xcarchive');
    const dsym = release && symbols && ['macos', 'ios'].includes(platform) ? await resolveHermesDsym(platform) : null;
    if (platform === 'ios') {
        const files = projectFiles(to, name);
        if (release && forms.includes('xcarchive')) {
            const archive = archiveIosApp({ project, workDir: work }, to, { facts: { id: appId(state.config), team: appTeam() } });
            addDsyms(archive, [dsym]);
            files[archive] = { form: 'xcarchive' };
        }
        return files;
    }
    if (platform === 'android') {
        const files = projectFiles(to, name);
        if (release) for (const [ending, form] of Object.entries(endings)) {
            if (fs.existsSync(to + ending)) files[to + ending] = { name: name + ending, form };
        }
        return files;
    }
    return {
        [to]: { name, form: 'app', arch: group.length === 1 ? target.arch : undefined },
        ...(dsym ? { [dsym]: { form: 'symbols' } } : {}),
    };
}
