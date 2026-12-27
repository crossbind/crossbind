import { createHash } from 'node:crypto';
import { homedir } from 'node:os';
import path from 'node:path';
import { operations, RUNNER_PLATFORMS, runnerHostPort } from './src/commands.js';
import { walk } from './server/files.js';
import { execFileSync } from 'node:child_process';

const client = import.meta.dirname + '/src/remoteClient.js';
const LOOPBACK = ['127.0.0.1', '[::1]', 'localhost'];
const split = value => value?.split(',').map(part => part.trim()) ?? [];

export function addresses(urls, tokens) {
    const servers = split(urls);
    const secrets = split(tokens);
    if (!servers.length || servers.some(url => !url)) throw new Error('crossbind: RUNNER=remote needs REMOTE_URL.');
    if (secrets.length !== servers.length || secrets.some(token => !token)) throw new Error('crossbind: give one REMOTE_TOKEN per REMOTE_URL in the same order.');
    return servers.map((value, index) => {
        const parsed = URL.parse(value);
        if (!['http:', 'https:'].includes(parsed?.protocol) || parsed.username || parsed.password || parsed.search || parsed.hash) {
            throw new Error('crossbind: REMOTE_URL needs an http or https address without credentials, queries or fragments.');
        }
        if (parsed.protocol === 'http:' && !LOOPBACK.includes(parsed.hostname)) {
            throw new Error('crossbind: REMOTE_URL requires HTTPS outside localhost, 127.0.0.1 and [::1].');
        }
        return { url: parsed.href.replace(/\/+$/, ''), token: secrets[index] };
    });
}

const images = new Map();
function service({ url, token }) {
    if (!images.has(url)) {
        const result = execFileSync(process.execPath, [import.meta.dirname + '/src/health.js', url], {
            env: { CROSSBIND_REMOTE_TOKEN: token }, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'],
        });
        images.set(url, JSON.parse(result));
    }
    return images.get(url);
}

const KB = 1024;
const sizeOf = bytes => (bytes < KB * KB ? Math.max(1, Math.round(bytes / KB)) + ' kB' : (bytes / KB / KB).toFixed(1) + ' MB');

// A folder from outside the workspace goes whole, as a build may read any file of it: the first step that sends one names
// it, with what it holds.
const told = new Set();
function tellOutside({ mounts = [], workspace, rules }) {
    for (const mount of mounts) {
        const rel = path.relative(workspace, mount.host);
        const isOutside = rel === '..' || rel.startsWith('..' + path.sep) || path.isAbsolute(rel);
        if (!isOutside || told.has(mount.host)) continue;
        const files = [...walk(mount.host, mount.inputRoots, rules).files.values()];
        if (!files.length) continue;
        told.add(mount.host);
        const bytes = files.reduce((sum, file) => sum + file.size, 0);
        const count = files.length + (files.length === 1 ? ' file' : ' files');
        console.warn(`crossbind: ${rel.split(path.sep).join('/')}, outside the workspace, goes to the runner whole: ${count}, ${sizeOf(bytes)}`);
    }
}

export function clientCommand(step, destination, program = client) {
    if (step.secrets?.length) throw new Error('crossbind: a remote build cannot take local cache credentials. Unset CROSSBIND_SCCACHE.');
    tellOutside(step);
    const { image, role, mounts, cwd, argv, env, rules } = step;
    const tools = step.tools?.length ? Object.fromEntries(step.tools.map(tool => [tool.name, tool.image])) : undefined;
    return [process.execPath, program, JSON.stringify({ image, role, mounts, cwd, argv, env, tools, rules, ...destination })];
}

export const remoteService = { service: 'crossbind remote' };
// A change of address or a change of order cannot give a token to another machine.
export const remoteKey = urls => path.join(homedir(), '.crossbind', 'remote-' + createHash('sha256').update(urls).digest('hex'));

export async function keepToken(url, token, { store, terminal, ask } = {}) {
    if (store(remoteKey(url), token, remoteService)) return;
    if (!terminal()) throw new Error('crossbind: no keychain or terminal to keep the token. Set CROSSBIND_REMOTE_TOKEN.');
    await ask('crossbind: save CROSSBIND_REMOTE_TOKEN=' + token + ' now. Press Enter to continue. ');
}

const without = { isList: true, help: 'omit these tools from the image' };
const digest = ref => ref?.split('@').at(-1);

export default (options = {}) => ({
    name: 'remote', contract: 13, root: import.meta.dirname, options,
    settings: {
        REMOTE_URL: { help: 'The HTTPS addresses of your build servers, separated by commas. Loopback also accepts HTTP.' },
        REMOTE_TOKEN: { isSecret: true, help: 'One token per address, in the same order.' },
    },
    commands: {
        start: {
            platform: true, help: 'start the selected image in Docker',
            options: { port: { help: 'local port' }, host: { help: 'address to listen on; other machines need HTTPS in front of it', default: '127.0.0.1' }, without },
            async run({ role, options, services, log, secrets }) {
                const { host, without } = options;
                const port = options.port == null ? runnerHostPort(role) : Number(options.port);
                if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('crossbind: --port needs a number from 1 to 65535.');
                const token = process.env.CROSSBIND_REMOTE_TOKEN;
                const isLocal = LOOPBACK.includes(host);
                if (!token && !(isLocal && secrets.available()) && !secrets.terminal()) throw new Error('crossbind: set CROSSBIND_REMOTE_TOKEN or start with a terminal.');
                if (token?.includes(',')) throw new Error('crossbind: remote start needs one token for this server.');
                const server = services.startRunner({ role, port, host, without, token });
                log('crossbind: ' + server.name + ' is running at ' + server.url + services.toolsNote(role, server.tools) + '.');
                if (!token) {
                    try {
                        // Other machines reach the server at an address of its owner's, under which this keychain cannot keep the token.
                        await keepToken(server.url, server.token, isLocal ? secrets : { ...secrets, store: () => false });
                    } catch (error) {
                        services.deleteRunner({ role, includeLegacy: false });
                        throw error;
                    }
                }
                if (!isLocal) log('  It speaks plain HTTP, and crossbind reaches another machine over HTTPS alone: put a TLS proxy in front of it.');
                log('  crossbind config set RUNNER remote');
                log('  crossbind config set REMOTE_URL ' + (isLocal ? server.url : 'https://<address of the proxy>'));
            },
        },
        delete: {
            platform: true, help: 'stop and delete the selected local server',
            run: ({ role, services }) => services.deleteRunner({ role }),
        },
        init: {
            platform: true, help: 'write the files to deploy a server',
            args: { platform: { help: 'hosting service (' + RUNNER_PLATFORMS.join(', ') + ')' } },
            options: { dir: { help: 'new deployment folder' }, vcpu: { help: 'Cloudflare CPU count' }, without },
            async run({ role, options, args, services, log }) {
                const { platform } = args;
                const plan = { role, platform, dir: options.dir ?? 'crossbind-runner-' + platform + '-' + role, vcpu: options.vcpu === undefined ? undefined : Number(options.vcpu) };
                services.assertRunnerInit(plan);
                const tools = await services.chooseRunnerTools({ role, platform, without: options.without });
                const { dir, url } = services.initRunner({ ...plan, tools });
                log('crossbind: wrote ' + dir + services.toolsNote(role, tools) + '. Set CROSSBIND_REMOTE_TOKEN to a fresh secret before deploying.');
                for (const line of services.deploySteps(platform, dir, '$CROSSBIND_REMOTE_TOKEN', role, url, tools)) log('  ' + line);
            },
        },
    },
    runner: Object.assign(function run(step) {
        const list = addresses(step.settings.REMOTE_URL, step.settings.REMOTE_TOKEN);
        const servers = list.map(service);
        const tokenIndex = servers.findIndex(server => server.role === step.role && digest(server.image) === digest(step.image));
        if (tokenIndex < 0) throw new Error('crossbind: none of the servers in REMOTE_URL serves ' + step.image + '.');
        return clientCommand(step, { url: list[tokenIndex].url, tokenIndex });
    }, {
        transfersFiles: true,
        commandPlatform: 'wasm',
        services: operations,
        describe: settings => addresses(settings.REMOTE_URL, settings.REMOTE_TOKEN).map(({ url }) => 'build server at ' + url),
        accounts: {
            REMOTE_TOKEN(read) {
                const urls = read('REMOTE_URL');
                return urls && [remoteKey(urls), remoteService];
            },
        },
    }),
});
