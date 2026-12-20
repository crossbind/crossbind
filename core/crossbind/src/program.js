import fs from 'node:fs';
import { Command } from 'commander';

import {
    cloudUrl, deleteAccount as deleteCloudAccount, fetchUsage, login as loginToCloud, logout as logoutOfCloud, usageLines,
} from '@crossbind/core-account';
import { addCloudCommands } from './actions/cloudProjects.js';
import { askLine, hasTerminal } from './utils/ask.js';
import loadSystemConfig from './utils/systemConfig.js';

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

export function addSystemCommands(program) {
    addCloudCommands(program, loadSystemConfig);
    program.command('login')
        .description('sign in to crossbind cloud with Apple, Google or GitHub, on its device page')
        .action(async () => {
            const url = cloudUrl(loadSystemConfig());
            const { login } = await loginToCloud({ url, version: packageJSON.version, ask: askLine, isTerminal: hasTerminal });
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
}
