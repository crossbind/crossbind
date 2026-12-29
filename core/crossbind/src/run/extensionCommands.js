import { hostProject } from '../utils/appProject.js';
import { servicesFor, secrets } from '../actions/runnerCommands.js';
import { Option } from 'commander';
import { projectOf } from '../config/loadConfig.js';
import { resolvePlatform, buildPlatform } from '../config/targets.js';
import { platforms, imageFor } from '../config/platforms.js';
import { imageRoleFor } from '../utils/pullDockerImage.js';
import { buildTools } from '../utils/buildTools.js';
import { linePlatforms, prepare, splitNames } from '../config/commands.js';
import { available } from '../publish/commands.js';
import { groupsOf, measure } from '../publish/distribution.js';
import { keep, services, workAt } from '../publish/services.js';
import { machine } from '../publish/settings.js';
import { stop } from '../publish/terminal.js';
import { dev, page } from '../page/dev.js';
import { buildPage, pagesFor, start } from '../page/build.js';
import { endsWithCommand } from '../page/session.js';

const OPTION = ['help', 'default', 'isFlag', 'isList'];
const FIELDS = ['help', 'platform', 'args', 'options', 'run'];
const ARG = ['help', 'isOptional', 'isList'];

const only = (where, given, known) => {
    const unknown = Object.keys(given).find((key) => !known.includes(key));
    if (unknown) stop(`${where} has ${unknown}, which is none of ${known.join(', ')}.`);
};
export function checkCommands(own, extensions) {
    for (const { name, commands } of extensions) {
        if (own.includes(name)) stop(`crossbind ${name} is crossbind's own command, so an extension of that name can have none.`);
        for (const [word, command] of Object.entries(commands)) {
            const where = `the command ${name} ${word}`;
            if (!/^[a-z][a-z0-9-]*$/.test(word)) stop('invalid command ' + word);
            only(where, command, FIELDS);
            if (!command.help) stop(`${where} has no help, its line where crossbind lists the commands.`);
            if (typeof command.run !== 'function') stop(`${where} has no run, which does its work.`);
            if (![undefined, true].includes(command.platform)) stop(`${where} says platform: ${JSON.stringify(command.platform)}. One for a platform of the project's says platform: true, and the line or the config says which.`);
            for (const [option, said] of Object.entries(command.options ?? {})) {
                only(`${where}'s --${option}`, said, OPTION);
                if (!said.help) stop(`${where}'s --${option} has no help, its line where crossbind lists the options.`);
                if (command.platform && ['p', 'a', 'platform', 'arch'].includes(option)) stop(`${where} has an option ${option}, which is crossbind's own for a command that says platform.`);
            }
            const args = Object.entries(command.args ?? {});
            args.forEach(([arg, said], at) => {
                only(`${where}'s ${arg}`, said, ARG);
                if (said.isList && at < args.length - 1) stop(`${where} takes a list of ${arg}, after which nothing can stand.`);
                if (!said.isOptional && args[at - 1]?.[1].isOptional) stop(`${where} needs ${arg} after ${args[at - 1][0]}, which may be left out.`);
            });
        }
    }
}


function onePlatform(config, options, fallback) {
    const names = options.platform ?? (fallback ? [fallback] : linePlatforms() ?? projectOf(config).config.platforms ?? []);
    if (names.length !== 1) stop('this command needs one platform. Choose one with -p <platform>.');
    const platform = resolvePlatform(names[0]);
    const descriptor = config.extensions.find(item => item.name === platform && item.platform) ?? platforms.get(platform);
    if (!descriptor) stop('unknown platform ' + platform);
    const arch = options.arch;
    const target = { platform: buildPlatform(platform), arch: arch ?? Object.keys(descriptor.platform.machines)[0] };
    const image = descriptor.platform.image && imageFor(config, target);
    const role = image && imageRoleFor(target);
    return { platform, arch, role, image, tools: image ? buildTools(role) : [] };
}

function optionValue(value, before) {
    if (before !== undefined) stop('give each option once.');
    return value;
}

// A release of an output as a command reads it: what its product is, and its page, built once the command asks for it.
async function releaseOf(name, { config, target: { platform, arch }, system, words }) {
    const [group] = groupsOf(await prepare(config, { output: [name], platform: [platform], arch: arch && [arch], buildType: ['release'] }));
    const plan = { ...group, packagers: [], forms: [] };
    await measure(plan, system);
    return {
        product: plan.product,
        async page() {
            await pagesFor(words)([plan]);
            return plan.page;
        },
    };
}

export default function addCommands(program, config, build) {
    const extensions = available([config]).filter(one => one.commands && !Array.isArray(one.commands));
    checkCommands(program.commands.map(cmd => cmd.name()), extensions);
    for (const extension of extensions) {
        const group = program.command(extension.name).description('commands of ' + extension.name);
        group.action(() => group.outputHelp());
        for (const [name, spec] of Object.entries(extension.commands)) {
            const cmd = group.command(name).description(spec.help).allowExcessArguments(false);
            cmd.addHelpText('after', '\nPut arguments for the extension after --, e.g. -- --mode staging.');
            const args = Object.entries(spec.args ?? {});
            for (const [key, { help, isOptional, isList }] of args) {
                const arg = key + (isList ? '...' : '');
                cmd.argument(isOptional ? '[' + arg + ']' : '<' + arg + '>', help);
            }
            if (spec.platform) {
                cmd.option('-p, --platform <name>', 'target platform', splitNames);
                if (!extension.runner?.commandPlatform) cmd.option('-a, --arch <name>', 'target machine');
            }
            const fields = Object.entries(spec.options ?? {});
            for (const [key, field] of fields) {
                if (field.isList) cmd.option('--' + key + ' <value...>', field.help);
                else cmd.addOption(new Option('--' + key + (field.isFlag ? '' : ' <value>'), field.help).argParser(optionValue));
            }
            cmd.action(async (...values) => {
                const options = values[args.length];
                const target = spec.platform ? onePlatform(config, options, extension.runner?.commandPlatform) : {};
                const selected = target.platform && !extension.runner?.commandPlatform && target.platform !== projectOf(config).platform ? await build.reload(config, target.platform) : config;
                const owner = available([selected]).find(item => item.name === extension.name && item.commands?.[name]);
                if (!owner) stop(extension.name + ' has no ' + name + ' for ' + target.platform);
                const system = machine(available([selected]));
                const work = workAt(selected, 'commands', owner.name, name);
                const support = services(selected, system, work);
                const { project } = support;
                const context = { config: selected, paths: selected.paths, project, build, system };
                const { words } = build;
                if (owner.host) support.host = { ...hostProject(selected), ...(await import('../build/host.js')).nativeHost(selected) };
                if (owner.runner?.services) {
                    if (!target.image) stop(target.platform + ' has no image to serve.');
                    support.services = servicesFor(owner.runner.services, target.image);
                    support.secrets = secrets;
                }
                const answer = await owner.commands[name].run({
                    ...support, ...target, root: owner.root, outDir: selected.paths.output, words,
                    args: Object.fromEntries(args.map(([key], i) => [key, values[i]])),
                    options: Object.fromEntries(fields.map(([key, field]) => [
                        key, options[cmd.options.find(item => item.long === '--' + key).attributeName()] ?? field.default,
                    ])),
                    start: (argv, settings) => start(project, argv, settings),
                    output: given => releaseOf(given, { config: selected, target, system, words }),
                    dev: given => dev(context, { ...given, work, words }),
                    page: {
                        native: async () => (await import('../page/native.js')).pageNative(selected),
                        build: asked => buildPage(context, { ...asked, words, name: 'preview' }),
                        serve: (asked, at) => page(context, asked, { ...at, words }),
                    },
                });
                // What a command leaves open is closed on a signal, and gives the command its code.
                const result = answer?.ended ? await endsWithCommand(answer).ended : answer;
                if (typeof result === 'number') process.exitCode = result;
                else if (result?.settings || result?.options) await keep(system, owner, result, support);
            });
        }
    }
}
