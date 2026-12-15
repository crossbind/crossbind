import fs from 'node:fs';
import path from 'node:path';
import { Command, Option } from 'commander';

import {
    deleteAccount as deleteCloudAccount, fetchUsage, login as loginToCloud, logout as logoutOfCloud, usageLines,
} from './actions/cloudCommands.js';
import { cloudUrl } from './utils/cloudAccount.js';
import flattenConfigForTable from './utils/flattenConfigForTable.js';
import loadSystemConfig, { extensionSettingsOf, writeSystemConfig } from './utils/systemConfig.js';
import systemKeys from './utils/systemKeys.js';

const packageJSON = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url)));

// Build failures bubble up as exceptions with a `cause` chain (see actions/run.js);
// show the operator a single line — DEBUG=1 for the full stack — and exit non-zero.
export const handleFatal = (e) => {
    if (process.env.DEBUG) {
        console.error(e);
    } else {
        let message = e?.message || String(e);
        // A cause the message tells already, as an extension's failed step does, is told once.
        const cause = e?.cause?.message?.split('\n')[0];
        if (cause && !message.includes(cause)) message += `\n  caused by: ${cause}`;
        console.error(message);
    }
    // Writes to a pipe are asynchronous, so exiting at once would cut what is still queued, such as the failed
    // command's output run.js printed: exit after both streams have written it.
    process.stdout.write('', () => process.stderr.write('', () => process.exit(1)));
};

export const createProgram = () => new Command()
    .name('crossbind')
    .description('Compile C++ files to WebAssembly and native platforms.')
    .version(packageJSON.version)
    .showHelpAfterError();

export function addSystemCommands(program, legacyConfig = true) {
    program.command('login')
        .description('sign in to crossbind cloud with Apple, Google or GitHub, on its device page')
        .action(async () => {
            const url = cloudUrl(loadSystemConfig());
            const { login } = await loginToCloud({ url, version: packageJSON.version });
            console.log(`crossbind: signed in to ${url} as ${login}.`);
        });

    program.command('logout')
        .description('sign out of crossbind cloud on this machine')
        .option('--all', 'sign out every machine signed in to this account')
        .action(async (options) => {
            const url = cloudUrl(loadSystemConfig());
            const result = await logoutOfCloud({ url, all: Boolean(options.all) });
            if (!result) {
                console.log(`crossbind: not signed in to ${url}.`);
            } else if (result.revoked) {
                console.log(`crossbind: signed ${result.login} out${options.all ? ' on every machine' : ''}.`);
            } else {
                console.warn(`crossbind: signed out here, but crossbind cloud did not revoke the token (${result.reason.replace(/^crossbind: /, '')}). Sign in again and run crossbind logout --all to revoke it.`);
            }
        });

    program.command('usage')
        .description('show what you used of crossbind cloud this month and what is left')
        .action(async () => {
            usageLines(await fetchUsage({ url: cloudUrl(loadSystemConfig()) })).forEach((line) => console.log(line));
        });

    program.command('account')
        .description('manage your crossbind cloud account')
        .command('delete')
        .description('delete your crossbind cloud account, with the sign-in of every machine (https://crossbind.dev/privacy/)')
        .option('--yes', 'delete it; without this, nothing is deleted')
        .action(async (options) => {
            const url = cloudUrl(loadSystemConfig());
            if (!options.yes) {
                throw new Error(`crossbind: this deletes your crossbind cloud account at ${url}, with the sign-in of every machine. Run crossbind account delete --yes to go ahead.`);
            }
            const { login } = await deleteCloudAccount({ url });
            console.log(`crossbind: deleted the crossbind cloud account of ${login}.`);
        });

    program.command('doctor')
        .description("check this machine, and the project in this folder, for what crossbind's builds need, each extension's own checks with them")
        .action(async () => {
            // The project's config loads in the action, so that one that does not load is told as a problem.
            const { default: doctor } = await import('./actions/doctor.js');
            if (await doctor() > 0) process.exitCode = 1;
        });

    if (!legacyConfig) return;
    const commandConfig = program.command('config')
        .description('manage the crossbind configuration files');

    commandConfig.command('get')
        .description('get the crossbind system configuration')
        .argument('<key>', 'configuration key to read')
        .action((key) => getSystemConfig(key));

    // A value that starts with a dash is a value, as a key's own text is, which the refusal of it does not repeat.
    commandConfig.command('set')
        .description('set the crossbind system configuration')
        .argument('<key>', 'configuration key to set')
        .argument('<value>', 'value to assign')
        .allowUnknownOption()
        .action((key, value) => setSystemConfig(key, value));

    commandConfig.command('delete')
        .description('delete the crossbind system configuration')
        .argument('<key>', 'configuration key to remove')
        .action((key) => deleteSystemConfig(key));

    commandConfig.command('list')
        .description('list the crossbind configurations')
        .addOption(new Option('-t, --type <type>', 'config type').default('system').choices(['all', 'system', 'project']))
        .action((options) => listSystemConfig(options.type));

    commandConfig.command('keys')
        .description('list all available system configuration keys for crossbind')
        .action(() => listSystemKeys());
}

function listSystemKeys() {
    console.info('Available configurations:');
    console.table(systemKeys);
}

// An extension's own setting, as its name and the setting's name it: demo-store.TOKEN.
function extensionSetting(text) {
    const [, extension, key] = /^([a-z][a-z0-9-]*)\.([A-Za-z][A-Za-z0-9_]*)$/.exec(text) ?? [];
    return extension ? { extension, key: key.toUpperCase() } : null;
}

// crossbind's settings, and each extension's own by its name and the setting's.
function shownSettings(system) {
    const { extensions = {}, ...settings } = system;
    const owned = Object.keys(extensions).flatMap((name) => Object.entries(extensionSettingsOf(system, name)).map(([key, value]) => [`${name}.${key}`, value]));
    return { ...settings, ...Object.fromEntries(owned) };
}

async function getSystemConfig(systemKey) {
    if (!systemKey) {
        await listSystemConfig('system');
        return;
    }
    const system = loadSystemConfig();
    const own = extensionSetting(systemKey);
    if (own) {
        console.table({ [`${own.extension}.${own.key}`]: { value: extensionSettingsOf(system, own.extension)[own.key] ?? 'undefined' } });
        return;
    }
    const key = systemKey.toUpperCase();
    const output = {};
    if (key in system) {
        output[key] = { value: system[key] || 'undefined', default: systemKeys[key].default };
    }
    Object.keys(systemKeys).filter((k) => k.includes(key)).forEach((k) => {
        if (k in system) {
            output[k] = { value: system[k] || 'undefined', default: systemKeys[k].default };
        }
    });

    console.table(output);
}

function setSystemConfig(key, value) {
    if (!systemKeys[key]) {
        throw new Error(`Configuration ${key} is not available. Please choose from the following available configurations: ${Object.keys(systemKeys).join(', ')}`);
    }
    if (systemKeys[key].options && !systemKeys[key].options.includes(value)) {
        throw new Error(`Value ${value} is not available. Please choose from the following available values: ${systemKeys[key].options.join(', ')}`);
    }

    writeSystemConfig({ ...loadSystemConfig(), [key]: systemKeys[key].isFile ? keptFile(key, value) : value });
}

// A setting that names a file keeps its full path, which names it from any folder, and never a key's own text, which
// reaches crossbind from the environment alone, so that ~/.crossbind/config.json keeps no secret.
function keptFile(key, value) {
    if (/-----BEGIN /.test(value)) {
        throw new Error(`crossbind: ${key} takes the path of a file, not a key's own text, which crossbind keeps in no file: set the path, or give the text as CROSSBIND_${key}.`);
    }
    const file = path.resolve(value);
    if (!fs.statSync(file, { throwIfNoEntry: false })?.isFile()) throw new Error(`crossbind: ${key} names ${file}, which is no file.`);
    return file;
}

function deleteSystemConfig(key) {
    const own = extensionSetting(key);
    if (own) {
        const system = loadSystemConfig();
        const { [own.key]: deleted, ...kept } = extensionSettingsOf(system, own.extension);
        if (deleted === undefined) throw new Error(`Configuration ${own.extension}.${own.key} is not set.`);
        const { [own.extension]: emptied, ...others } = system.extensions;
        writeSystemConfig({ ...system, extensions: Object.keys(kept).length > 0 ? { ...others, [own.extension]: kept } : others });
        return;
    }
    if (!systemKeys[key]) {
        throw new Error(`Configuration ${key} is not available. Please choose from the following available configurations: ${Object.keys(systemKeys).join(', ')}`);
    }
    const { [key]: deleted, ...system } = loadSystemConfig();
    writeSystemConfig(system);
}

async function listSystemConfig(type) {
    // Importing the state loads the project, which fails outside one, so only a listing of the project does.
    const { system: systemConfig, ...projectConfig } = type === 'system'
        ? { system: loadSystemConfig() }
        : (await import('./state/index.js')).default.config;
    if (type === 'all' || type === 'system') {
        console.log('System Configuration');
        console.table(shownSettings(systemConfig));
    }

    if (type === 'all') {
        console.log('');
    }

    if (type === 'all' || type === 'project') {
        console.log(`Project Configuration (paths relative to ${projectConfig.paths.base})`);
        console.table(flattenConfigForTable(projectConfig, { base: projectConfig.paths.base }));
    }
}
