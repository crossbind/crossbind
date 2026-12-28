// node e2e/platform-steam/official.mjs <Valve ZIP cache in the worktree> <Linux x64 game executable>
// Public macOS SteamCMD 1797911874, from https://client-update.steamstatic.com/steam_cmd_osx
// The cache holds the original ZIPs next to that manifest. No installation or account data is copied.
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { dirname, isAbsolute, join, resolve, sep } from 'node:path';
import { writeSteamPreview } from './preview.mjs';

const framework = 'Frameworks/Breakpad.framework/Versions/A/';
const packages = [
    ['steamcmd_osx.zip.2888516f2ea42a9aac449c30223c5cd70b57f689',
        '0107ff5c73e806ff5bd431b8382f34d285fa1b6908c70975e2902add450d23c1', ['steamcmd']],
    ['steamcmd_bins_osx.zip.ef28254b431122b617abf3a38d4ad121151d433c',
        'db69e3267aa63098efbea56b6793caa1b9b07dc32b701dd3d95ee5ae9e5cf23d',
        ['crashhandler', 'libaudio', 'libsteaminput', 'libtier0_s', 'libvstdlib_s', 'steamclient', 'steamconsole'].map(lib => lib + '.dylib')],
    ['steamcmd_breakpad_osx.zip.ad6ded216554bafe9ca808a8b0de38f448efae85',
        '12970c2617b526b27be4611692bb6f85272f6dc00343b3ab27940b40a9ec63b4',
        ['Breakpad', 'Resources/Info.plist', 'Resources/breakpadUtilities.dylib', '_CodeSignature/CodeResources'].map(file => framework + file)],
    ['steamcmd_public_all.zip.ccb216420028dee689e89677c4064ffda6b75439',
        '7edc08ee824a0a83a3758e06515cd2c4615796c54adddff7ee9167048d3a2f92', ['public/steambootstrapper_english.txt']],
];

function stage(cache, work) {
    const tool = join(work, 'tool');
    for (const [name, digest, entries] of packages) {
        const source = join(cache, name);
        const stat = fs.lstatSync(source, { throwIfNoEntry: false });
        if (!stat?.isFile() || stat.size > (32 << 20)) throw new Error('Expected the official SteamCMD package ' + name);
        const bytes = fs.readFileSync(source);
        if (createHash('sha256').update(bytes).digest('hex') !== digest) throw new Error('SteamCMD checksum mismatch for ' + name);
        const archive = join(work, name);
        fs.writeFileSync(archive, bytes, { flag: 'wx' });
        for (const entry of entries) {
            const data = execFileSync('/usr/bin/unzip', ['-p', archive, entry], { env: {}, maxBuffer: 128 << 20, timeout: 15000 });
            const file = join(tool, entry);
            fs.mkdirSync(dirname(file), { recursive: true });
            fs.writeFileSync(file, data, { mode: 0o700, flag: 'wx' });
        }
        fs.unlinkSync(archive);
    }
    return join(tool, 'steamcmd');
}

// Fail closed if the OS cannot apply the sandbox. No network, other user files or additional processes.
const profile = `(version 1)
(deny default)
(import "dyld-support.sb")
(deny network*)
(allow process-exec (literal (param "CLI")))
(allow sysctl-read)
(allow file-read* file-map-executable (subpath "/System") (subpath "/usr/lib") (subpath (param "TOOL")))
(allow file-read* (subpath (param "ROOT")) (literal "/dev/null" "/dev/random" "/dev/urandom"))
(allow file-read-metadata (path-ancestors (param "ROOT")))
(allow file-write* (literal "/dev/null") (subpath (param "HOME")) (subpath (param "TMP"))
    (subpath (param "OUTPUT")) (subpath (param "LOGS")))`;

export function verifyPreview({ status, error, stdout, stderr }, output, expected, depot, target) {
    if (error) throw error;
    const log = stdout + stderr;
    if (/Not logged on/i.test(log)) throw new Error('SteamCMD refused the preview without a login (exit ' + status + ').');
    if (status !== 0 || /ERROR!|Fatal Error/i.test(log)) throw new Error('SteamCMD preview failed (exit ' + status + ').');
    // Match complete depot paths. A file in a backup directory cannot stand in for the root launcher.
    const roots = ['', './'];
    if (target) roots.push(target + '/', 'content/' + target + '/', join(dirname(output), 'content', target).split(sep).join('/') + '/');
    const prefix = '(?:^|[\\s"])(?:' + roots.map(RegExp.escape).join('|') + ')';
    for (const name of fs.readdirSync(output)) {
        const file = join(output, name);
        if (!/\.txt$/i.test(name) || /log/i.test(name) || !fs.lstatSync(file).isFile()) continue;
        if (depot && !name.split(/\D+/).includes(String(depot))) continue;
        const text = fs.readFileSync(file, 'utf8').replaceAll('\\', '/');
        const lists = entry => new RegExp(prefix + RegExp.escape(entry) + '(?:$|[\\s"])', 'm').test(text);
        if (expected.length && expected.every(lists)) return file;
    }
    throw new Error('SteamCMD did not produce a text manifest listing the staged files.');
}

// For an explicitly configured Steamworks build account already authorized on this machine.
// SteamCMD handles its own session. No passwords, arbitrary arguments, or existing VDFs.
export function runSteamPreview(context, { appId, depots }, client, execute = spawnSync) {
    const { executable, account, ...extra } = client ?? {};
    if (Object.keys(extra).length || typeof account !== 'string' || !/^[a-zA-Z0-9_]+$/.test(account)
        || typeof executable !== 'string' || !isAbsolute(executable) || !fs.lstatSync(executable).isFile()) {
        throw new Error('SteamCMD preview requires only an absolute executable path and an authorized account name.');
    }
    const script = writeSteamPreview(context, { appId, depots });
    const cwd = dirname(script);
    const output = join(cwd, 'output');
    const targets = Object.keys(depots);
    const expected = targets.map(target => {
        const dir = join(cwd, 'content', target);
        return fs.readdirSync(dir, { recursive: true }).filter(file => fs.lstatSync(join(dir, file)).isFile())
            .map(file => file.split(sep).join('/'));
    });
    // Use an absolute path even if the client changes its working directory.
    if (/[+";\p{Cc}]/u.test(script)) throw new Error('Unsafe SteamCMD preview script path.');
    const args = ['+login', account, '+run_app_build', script, '+quit'];
    const env = {};
    for (const key of ['HOME', 'PATH', 'USERPROFILE', 'SystemRoot', 'TMPDIR', 'TEMP', 'TMP']) {
        if (process.env[key]) env[key] = process.env[key];
    }
    const result = execute(executable, args, {
        cwd, env, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8', timeout: 120000, windowsHide: true,
    });
    const ids = Object.values(depots);
    const reports = expected.map((files, i) => verifyPreview(result, output, files, ids.length > 1 ? ids[i] : undefined, targets[i]));
    if (new Set(reports).size !== ids.length) throw new Error('Expected a separate SteamCMD manifest for each depot.');
    return { appId, script, reports };
}

async function preview(cache, game) {
    if (process.platform !== 'darwin') throw new Error('The isolated SteamCMD probe requires macOS.');
    const directory = fs.realpathSync(cache);
    const root = fs.realpathSync(resolve(import.meta.dirname, '../..'));
    if (!directory.startsWith(root + sep)) throw new Error('Expected a SteamCMD cache in the worktree.');
    const work = fs.mkdtempSync(join(directory, 'preview-'));
    const cli = stage(directory, work);
    const { deck } = await import('./deck.mjs');
    const staged = deck(game, work);
    const cwd = dirname(staged.script);
    const output = join(cwd, 'output');
    const expected = fs.readdirSync(staged.directory, { recursive: true }).filter(file => fs.lstatSync(join(staged.directory, file)).isFile());
    const home = join(work, 'home');
    const tmp = join(work, 'tmp');
    const logs = join(dirname(cli), 'logs');
    for (const folder of [home, tmp, logs]) fs.mkdirSync(folder);
    const params = { ROOT: work, TOOL: dirname(cli), CLI: cli, HOME: home, TMP: tmp, OUTPUT: output, LOGS: logs };
    const args = Object.entries(params).flatMap(([key, value]) => ['-D', key + '=' + value]);
    // Use the pinned release above directly. The first-launch updater requires a network connection.
    const result = spawnSync('/usr/bin/sandbox-exec', [
        ...args, '-p', profile, cli, '-skipinitialbootstrap', '+run_app_build', staged.script, '+quit',
    ], {
        cwd, env: { HOME: home, TMPDIR: tmp + '/', PATH: '/usr/bin:/bin' }, stdio: ['ignore', 'pipe', 'pipe'],
        encoding: 'utf8', timeout: 30000, killSignal: 'SIGKILL',
    });
    const log = join(work, 'cli.log');
    fs.writeFileSync(log, (result.stdout ?? '') + (result.stderr ?? ''));
    console.log('SteamCMD preview log', log);
    console.log('SteamCMD preview manifest', verifyPreview(result, output, expected, undefined, 'linux-x64'));
}

if (import.meta.main) {
    try {
        if (process.argv.length !== 4) throw new Error('Pass the official ZIP cache and a Linux x64 game executable.');
        await preview(process.argv[2], process.argv[3]);
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}
