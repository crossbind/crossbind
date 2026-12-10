// Loaded with --import before crossbind's CLI: prints the commands commander holds, as JSON, in place of running them.
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const require = createRequire(new URL('../../core/crossbind/package.json', import.meta.url));
const { Command } = await import(pathToFileURL(require.resolve('commander')).href);

const describe = (command) => {
    const help = command.createHelp();
    return {
        name: command.name(),
        options: help
            .visibleOptions(command)
            .filter((option) => !['--help', '--version'].includes(option.long))
            .map(({ long, short }) => ({ long, short })),
        commands: help
            .visibleCommands(command)
            .filter((sub) => sub.name() !== 'help')
            .map(describe),
    };
};

function print() {
    process.stdout.write(JSON.stringify(describe(this)));
    process.exit(0);
}
Command.prototype.parse = print;
Command.prototype.parseAsync = print;
