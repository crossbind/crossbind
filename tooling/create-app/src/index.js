#!/usr/bin/env node
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { styleText } from 'node:util';
import * as p from '@clack/prompts';
import {
    appIdProblem, appName, nameDesktopApp, nameElectronApp, nameExpoApp, nameGodotApp, nameOpenXRApp, setReactNativeId, suggestedAppId,
} from './app-name.js';
import { unpackDotfiles } from './dotfiles.js';
import { followExpoSdk } from './expo-sdk.js';
import { extensionName, nameExtension } from './extension.js';
import { renameInReadme } from './readme.js';
import { binCommand, runSteps } from './next-steps.js';
import { pkgManager } from './utils.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PKG_ROOT = path.resolve(__dirname, '..');
const TEMPLATES_DIR = path.join(PKG_ROOT, 'templates');
const MANIFEST = JSON.parse(fs.readFileSync(path.join(__dirname, 'manifest.json'), 'utf8'));
const { version } = JSON.parse(fs.readFileSync(path.join(PKG_ROOT, 'package.json'), 'utf8'));

// What gives a template's app its name and its id, for the templates whose app has an id.
const NAME_APP = {
    'app-openxr': nameOpenXRApp,
    'godot-openxr': nameGodotApp,
    'desktop-app': nameDesktopApp,
    'native-ui': nameDesktopApp,
    'mobile-services': nameDesktopApp,
    'mobile-reactnative-expo': nameExpoApp,
    'mobile-reactnative-cli': (dir, name, id) => setReactNativeId(dir, id),
};

const exitOnCancel = (value) => {
    if (p.isCancel(value)) {
        p.cancel('Cancelled.');
        process.exit(0);
    }
    return value;
};

const unique = (arr) => [...new Set(arr)];

async function pickTemplate(presetGroup, presetFirst, presetSecond) {
    const groups = unique(MANIFEST.map((m) => m.group));
    const group = presetGroup || exitOnCancel(await p.select({
        message: 'What kind of project?',
        options: groups.map((g) => ({ value: g, label: g })),
    }));
    const inGroup = MANIFEST.filter((m) => m.group === group);

    // "first" = framework if present, else label (Library/Cloud have no framework level).
    const firstChoices = unique(inGroup.map((m) => m.framework ?? m.label));
    let first = presetFirst;
    if (!first) {
        first = firstChoices.length === 1
            ? firstChoices[0]
            : exitOnCancel(await p.select({
                message: 'Choose framework / variant',
                options: firstChoices.map((c) => ({ value: c, label: c })),
            }));
    }
    const inFirst = inGroup.filter((m) => (m.framework ?? m.label) === first);
    if (inFirst.length === 1) return inFirst[0];

    const second = presetSecond || exitOnCancel(await p.select({
        message: 'Choose bundler / ecosystem',
        options: inFirst.map((m) => ({ value: m.label, label: m.label })),
    }));
    const entry = inFirst.find((m) => m.label === second);
    if (!entry) {
        p.cancel(`Unknown template: ${group} / ${first} / ${second}`);
        process.exit(1);
    }
    return entry;
}

async function pickAppId(name, isAsked) {
    const suggested = suggestedAppId(name);
    if (!isAsked) return suggested;
    return exitOnCancel(await p.text({
        message: 'App id (it cannot change once the app is in a store)',
        placeholder: suggested,
        initialValue: suggested,
        validate: appIdProblem,
    }));
}

async function ensureEmpty(dir) {
    if (!fs.existsSync(dir) || fs.readdirSync(dir).length === 0) return;
    const cont = exitOnCancel(await p.confirm({
        message: `Directory not empty (${dir}). Continue?`,
        initialValue: false,
    }));
    if (!cont) { p.cancel('Cancelled.'); process.exit(0); }
}

// The words that pick a template on the command line.
const templateArgs = (m) => [m.group, m.framework ?? m.label, m.framework ? m.label : ''].filter(Boolean);

// Every prompt but an app's id can be preselected positionally, so CI and docs can scaffold without a TTY.
function usage() {
    const quoted = (part) => (/\s/.test(part) ? `"${part}"` : part);
    const rows = MANIFEST.map((m) => `  ${templateArgs(m).map(quoted).join(' ')}`);
    return [
        `create-crossbind v${version}`,
        '',
        'Usage:',
        '  npm create crossbind@beta                                                  interactive',
        '  npm create crossbind@beta -- <dir> <group> <framework|variant> [<variant>]  preselected',
        '',
        'Examples:',
        '  npm create crossbind@beta -- my-app Web Vanilla',
        '  npm create crossbind@beta -- my-app Web React Vite',
        '  npm create crossbind@beta -- my-lib Library Prebuilt',
        '  npm create crossbind@beta -- my-extension Extension',
        '',
        'Templates:',
        ...rows,
        '',
    ].join('\n');
}

async function main() {
    const args = process.argv.slice(2);
    if (args.includes('--help') || args.includes('-h')) {
        process.stdout.write(usage());
        process.exit(0);
    }
    const flag = args.find((a) => a.startsWith('-'));
    if (flag) {
        process.stderr.write(`create-crossbind: unknown option '${flag}' - arguments are positional.\n\n${usage()}`);
        process.exit(1);
    }

    p.intro(styleText(['cyan', 'bold'], `create-crossbind v${version}`));

    const [argName, argGroup, argFirst, argSecond] = args;

    const name = argName || exitOnCancel(await p.text({
        message: 'Project name',
        placeholder: 'sample',
        initialValue: 'sample',
        validate: (v) => ((!v || v.trim().length === 0) ? 'Required' : undefined),
    }));

    const dirArg = argName || exitOnCancel(await p.text({
        message: 'Where should we create your project?',
        placeholder: name,
        initialValue: name,
        validate: (v) => ((!v || v.trim().length === 0) ? 'Required' : undefined),
    }));
    const cwd = path.resolve(process.cwd(), dirArg);

    await ensureEmpty(cwd);

    const entry = await pickTemplate(argGroup, argFirst, argSecond);
    // An extension is named after its project, so a project name that makes none stops before a file is written.
    const extension = entry.kind === 'extension' ? extensionName(name) : null;
    if (entry.kind === 'extension' && !extension) {
        p.cancel(`No extension name in ${name}: an extension's name is lowercase letters and digits, dashes between, from a letter.`);
        process.exit(1);
    }
    const nameApp = NAME_APP[entry.key];
    // A run that names its whole template asks nothing: it takes the suggested id and shows it.
    const isAsked = args.length <= templateArgs(entry).length;
    const id = nameApp && await pickAppId(appName(name), isAsked);
    const src = path.join(TEMPLATES_DIR, entry.key);
    if (!fs.existsSync(src)) {
        p.cancel(`Template missing: ${entry.key} (expected ${src}). Did you publish with prepublishOnly?`);
        process.exit(1);
    }

    const spin = p.spinner();
    spin.start(`Scaffolding ${entry.key}`);
    await fsp.mkdir(cwd, { recursive: true });
    await fsp.cp(src, cwd, { recursive: true });
    await unpackDotfiles(cwd);

    const pjPath = path.join(cwd, 'package.json');
    let scripts = {};
    let expoSdkError = null;
    let idFiles = [];
    if (extension) {
        await nameExtension(src, cwd, extension);
    } else if (fs.existsSync(pjPath)) {
        const pkg = JSON.parse(await fsp.readFile(pjPath, 'utf8'));
        const templateName = pkg.name;
        pkg.name = entry.kind === 'lib' ? `crossbind-lib-${name}` : name;
        if (entry.key === 'mobile-reactnative-expo') {
            try {
                pkg.dependencies = await followExpoSdk(pkg.dependencies);
            } catch (err) {
                expoSdkError = err.message;
            }
        }
        await fsp.writeFile(pjPath, `${JSON.stringify(pkg, null, 2)}\n`);
        scripts = pkg.scripts || {};

        const readmePath = path.join(cwd, 'README.md');
        if (fs.existsSync(readmePath)) {
            await fsp.writeFile(readmePath, renameInReadme(await fsp.readFile(readmePath, 'utf8'), templateName, pkg.name));
        }
        if (nameApp) idFiles = await nameApp(cwd, appName(name), id);
        if (entry.key === 'desktop-electron') await nameElectronApp(cwd, appName(name));
    }

    const gradlew = path.join(cwd, 'android', 'gradlew');
    if (fs.existsSync(gradlew)) await fsp.chmod(gradlew, 0o755);

    spin.stop(`Created ${path.relative(process.cwd(), cwd) || '.'}`);
    if (nameApp && !isAsked) {
        p.log.info(`App id: ${id}, in ${idFiles.join(', ')}. Choose your own before you publish: it cannot change once the app is in a store.`);
    }
    if (expoSdkError) {
        p.log.warn(`Could not read the current Expo versions (${expoSdkError}), so this project keeps the ones create-crossbind v${version} was built with. If the app does not start, run: ${binCommand(pkgManager, 'expo install --fix')}`);
    }

    const rel = path.relative(process.cwd(), cwd);
    const steps = [
        ...(rel ? [`cd ${rel}`] : []),
        `${pkgManager} install`,
        ...runSteps(entry, scripts, pkgManager),
    ];

    p.note(steps.map((s, i) => `${i + 1}. ${styleText('cyan', s)}`).join('\n'), 'Next steps');
    p.outro(styleText('green', 'Done!'));
}

main().catch((err) => {
    process.stderr.write(`create-crossbind failed: ${err.stack || err}\n`);
    process.exit(1);
});
