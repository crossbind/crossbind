import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

// The name a scaffolded app shows: its project folder's own, as an extension takes its name.
export function appName(project) {
    return path.basename(path.resolve(project));
}

// A container may run as a user id that has no name.
function userName() {
    try {
        return os.userInfo().username;
    } catch {
        return 'example';
    }
}

// The id a new app is offered. An id belongs to whoever makes the app, so it starts with neither crossbind's domain nor
// one that every project shares.
export const suggestedAppId = (name, user = userName()) => `com.${idPart(user)}.${idPart(name)}`;

// Why an app cannot have this id, or undefined: Apple takes no underscore and Android no hyphen.
export function appIdProblem(id) {
    return /^[A-Za-z][A-Za-z0-9]*(\.[A-Za-z][A-Za-z0-9]*)+$/.test(id ?? '')
        ? undefined
        : 'Use dot-separated parts of letters and digits that each start with a letter, as in com.acme.chat';
}

// A string of the config, single-quoted as the template writes its own.
const quoted = (text) => `'${text.replace(/[\\']/g, '\\$&').replaceAll('\r', '\\r').replaceAll('\n', '\\n')}'`;
const htmlName = (name) => name.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

// A desktop app shows name and has the id, which its setup program, its MSIX package and its updates need; its README
// names the app's files after it. This and what follows for an app with an id return the files the id is in.
export async function nameDesktopApp(dir, name, id) {
    const configPath = path.join(dir, 'crossbind.config.js');
    const config = await fsp.readFile(configPath, 'utf8');
    const templateName = config.match(/name:\s*'([^']*)'/)[1];
    const templateId = config.match(/id:\s*'([^']*)'/)[1];
    // The native UI sample also sets the display name in app(), which takes precedence over the project name.
    const named = config
        .replace(/(\bapp\(\{[^{}]*?\bname:\s*)'[^']*'/, (_, prefix) => prefix + quoted(name))
        .replace(`name: '${templateName}'`, () => `name: ${quoted(name)}`);
    await fsp.writeFile(configPath, named.replace(`id: '${templateId}'`, () => `id: '${id}'`));
    const readmePath = path.join(dir, 'README.md');
    await fsp.writeFile(readmePath, (await fsp.readFile(readmePath, 'utf8')).replaceAll(templateName, () => name));
    return ['crossbind.config.js'];
}

// The optional hand tracking APK keeps its own id so it can be installed alongside the controller build.
export async function nameOpenXRApp(dir, name, id) {
    const configPath = path.join(dir, 'crossbind.config.mjs');
    const config = await fsp.readFile(configPath, 'utf8');
    const named = config
        .replaceAll('dev.crossbind.xr', () => id)
        .replace(/'(signal-lights|Signal lights|Signal lights Hands)'/g, (_, label) => quoted(label.endsWith(' Hands') ? `${name} Hands` : name));
    await fsp.writeFile(configPath, named);
    const page = path.join(dir, 'index.html');
    await fsp.writeFile(page, (await fsp.readFile(page, 'utf8')).replaceAll('Signal lights', () => htmlName(name)));
    return ['crossbind.config.mjs'];
}

// Godot reads the display name from the project and the Android package id from its export preset.
export async function nameGodotApp(dir, name, id) {
    const config = path.join(dir, 'crossbind.config.js');
    await fsp.writeFile(config, (await fsp.readFile(config, 'utf8')).replace("name: 'godot-xr'", () => `name: ${quoted(name)}`));
    const project = path.join(dir, 'project.godot');
    await fsp.writeFile(project, (await fsp.readFile(project, 'utf8')).replace(/^config\/name=.*$/m, () => `config/name=${JSON.stringify(name)}`));
    const presets = path.join(dir, 'export_presets.cfg');
    await fsp.writeFile(presets, (await fsp.readFile(presets, 'utf8')).replace(/^package\/unique_name=.*$/m, () => `package/unique_name="${id}"`));
    return ['export_presets.cfg'];
}

// An Electron app shows electron-builder's productName on its file and its menus, and its page's title on its window.
export async function nameElectronApp(dir, name) {
    const builderPath = path.join(dir, 'electron-builder.yml');
    const builder = await fsp.readFile(builderPath, 'utf8');
    await fsp.writeFile(builderPath, builder.replace(/^productName: .*$/m, () => `productName: ${JSON.stringify(name)}`));
    const pagePath = path.join(dir, 'src', 'index.html');
    await fsp.writeFile(pagePath, (await fsp.readFile(pagePath, 'utf8')).replace(/<title>[^<]*<\/title>/, () => `<title>${htmlName(name)}</title>`));
}

// The part of an app's id a name makes, which an Expo app's URL scheme is too: lowercase letters and digits from a
// letter, as an iOS bundle id, an Android package, an MSIX package and a scheme all take them. An accent goes, its letter
// stays.
function idPart(name) {
    const part = name.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g, '');
    return /^[a-z]/.test(part) ? part : `app${part}`;
}

// An Expo app shows expo.name and has one id on iOS and Android, which its Maestro flow opens it by.
export async function nameExpoApp(dir, name, id) {
    const appJsonPath = path.join(dir, 'app.json');
    const { expo, ...rest } = JSON.parse(await fsp.readFile(appJsonPath, 'utf8'));
    const part = idPart(name);
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || part;
    const named = {
        ...rest,
        expo: {
            ...expo,
            name,
            slug,
            scheme: part,
            ios: { ...expo.ios, bundleIdentifier: id },
            android: { ...expo.android, package: id },
        },
    };
    await fsp.writeFile(appJsonPath, `${JSON.stringify(named, null, 2)}\n`);
    const flowPath = path.join(dir, 'maestro.yaml');
    const flow = await fsp.readFile(flowPath, 'utf8');
    await fsp.writeFile(flowPath, flow.replace(`appId: ${expo.ios.bundleIdentifier}`, () => `appId: ${id}`));
    return ['app.json', 'maestro.yaml'];
}

// A React Native CLI app has its id in its Gradle and Xcode projects, and its Maestro flow opens it by that. The package
// of its Kotlin code, which Gradle calls the namespace, stays: no store shows it.
export async function setReactNativeId(dir, id) {
    const [xcodeproj] = (await fsp.readdir(path.join(dir, 'ios'))).filter((file) => file.endsWith('.xcodeproj'));
    const places = {
        'android/app/build.gradle': [/(applicationId )"[^"]*"/, `$1"${id}"`],
        [`ios/${xcodeproj}/project.pbxproj`]: [/(PRODUCT_BUNDLE_IDENTIFIER = )[^;]*/g, `$1${id}`],
        'maestro.yaml': [/^(appId: ).*$/m, `$1${id}`],
    };
    for (const [file, [place, text]] of Object.entries(places)) {
        const filePath = path.join(dir, file);
        await fsp.writeFile(filePath, (await fsp.readFile(filePath, 'utf8')).replace(place, text));
    }
    return Object.keys(places);
}
