import { Option } from 'commander';
import { hasTerminal, askLine } from '../utils/ask.js';
import { hasKeychain, storeSecret } from '../utils/keychain.js';
import * as services from '../actions/runnerCommands.js';
import { imageFor, platforms } from '../config/platforms.js';
import { buildPlatform } from '../config/targets.js';
import { imageRoleFor } from '../utils/pullDockerImage.js';
import { buildTools } from '../utils/buildTools.js';
import { remoteKey, remoteService, runners } from './runner.js';

export async function keepToken(url, token, { store = storeSecret, terminal = hasTerminal, ask = askLine } = {}) {
    if (store(remoteKey(url), token, remoteService)) return;
    if (!terminal()) throw new Error('crossbind: no keychain or terminal to keep the token. Set CROSSBIND_REMOTE_TOKEN.');
    await ask('crossbind: save CROSSBIND_REMOTE_TOKEN=' + token + ' now. Press Enter to continue. ');
}

function commandContext(config, options) {
    const platform = options.platform;
    const extension = config.extensions.find(item => item.name === platform) ?? platforms.get(platform);
    if (!extension?.platform?.image) throw new Error('crossbind: ' + platform + ' has no image to serve.');
    const target = { platform: buildPlatform(platform), arch: Object.keys(extension.platform.machines)[0] };
    const role = imageRoleFor(target);
    const image = imageFor(config, target);
    return { role, platform, image, tools: buildTools(role), log: console.log, services: services.servicesFor(image), options };
}

// Commander still binds the options until the common command parser takes over in step 7.
export default function addRunnerCommands(program, config) {
    const owns = name => !config.extensions.some(extension => extension.name === name);
    if (owns('docker-exec')) {
        const remove = runners.get('docker-exec').commands.delete;
        program.command('docker-exec').description('manage persistent Docker containers')
            .command('delete').description(remove.help)
            .action(() => remove.run({ project: { workspace: config.paths.base }, log: console.log }));
    }
    if (!owns('remote')) return;
    const { commands } = runners.get('remote');
    const remote = program.command('remote').description('manage a remote build server');
    const command = name => remote.command(name).description(commands[name].help)
        .option('-p, --platform <name>', 'platform whose image to serve', 'wasm');
    const without = () => new Option('--without <tool...>', 'omit these tools from the image');

    command('delete').action(options => commands.delete.run(commandContext(config, options)));
    command('start').option('--port <port>', 'local port', Number)
        .option('--host <address>', 'address to listen on', '127.0.0.1')
        .addOption(without()).action(async options => {
            const context = commandContext(config, options);
            if (options.port != null && (!Number.isInteger(options.port) || options.port < 1 || options.port > 65535)) {
                throw new Error('crossbind: --port needs a number from 1 to 65535.');
            }
            const token = process.env.CROSSBIND_REMOTE_TOKEN || process.env.CROSSBIND_RUNNER_TOKEN;
            if (!token && !hasKeychain() && !hasTerminal()) throw new Error('crossbind: set CROSSBIND_REMOTE_TOKEN or start with a terminal.');
            const result = commands.start.run({ ...context, settings: { REMOTE_TOKEN: token } });
            if (result.settings.REMOTE_TOKEN) {
                try {
                    await keepToken(result.url, result.settings.REMOTE_TOKEN);
                } catch (error) {
                    context.services.deleteRunner({ role: context.role, includeLegacy: false });
                    throw error;
                }
            }
            console.log('  crossbind config set RUNNER remote');
            console.log('  crossbind config set REMOTE_URL ' + result.url);
        });
    command('init').argument('<host>', 'hosting service (' + services.RUNNER_PLATFORMS.join(', ') + ')')
        .option('--dir <dir>', 'new deployment folder').option('--vcpu <count>', 'Cloudflare CPU count', Number)
        .addOption(without()).action((platform, options) => commands.init.run({ ...commandContext(config, options), args: { platform } }));
}
