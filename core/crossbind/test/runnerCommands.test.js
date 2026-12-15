import { describe, test, expect, vi, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import upath from 'upath';
import connectRust from './connectRust.js';

connectRust();

vi.mock('node:child_process', () => ({ execFileSync: vi.fn() }));
vi.mock('../src/utils/pullDockerImage.js', async (importOriginal) => ({ ...(await importOriginal()), default: vi.fn() }));

const { execFileSync } = await import('node:child_process');
const { spawnSync } = await vi.importActual('node:child_process');
const { getDockerImage } = await import('../src/utils/pullDockerImage.js');
const {
    servicesFor, runnerStartArgs, startRunner, deleteRunner, initRunner, connectCommands, deploySteps, chooseRunnerTools, toolsNote,
} = await import('../src/actions/runnerCommands.js');

// Docker as `runner start` meets it: the platform image's architecture and PATH, and an Engine that mounts the Rust
// tool image the digest table pins. toolImages.js keeps an image's facts for the process, so every test here gives
// the same.
const answerDocker = (file, args) => {
    if (args[0] === 'image') return 'arm64|["PATH=/emsdk:/usr/bin"]';
    if (args[0] === 'version') return '29.9.3\n';
    return '';
};
const runCalls = () => execFileSync.mock.calls.filter((call) => call[1][0] === 'run');

describe('crossbind runner start', () => {
    beforeEach(() => {
        execFileSync.mockClear();
        execFileSync.mockImplementation(answerDocker);
        vi.unstubAllEnvs();
    });

    test('runs the pinned toolchain image with this CLI\'s runner mounted read-only and the token passed by name', () => {
        const args = runnerStartArgs({ role: 'web', port: 9000, host: '127.0.0.1' });

        expect(args).toEqual(expect.arrayContaining(['--cap-drop', 'ALL', '--security-opt', 'no-new-privileges=true', '-p', '127.0.0.1:9000:8787']));
        expect(args).toContain(getDockerImage('web'));
        expect(args.find((arg) => arg.endsWith(':/opt/crossbind/runner:ro'))).toMatch(/remote[\\/]server:\/opt\/crossbind\/runner:ro$/);
        expect(args).toContain(`CROSSBIND_RUNNER_IMAGE=${getDockerImage('web')}`);
        expect(args.slice(-2)).toEqual([getDockerImage('web'), '/opt/crossbind/runner/server.js']);
        expect(args[args.indexOf('CROSSBIND_RUNNER_TOKEN') - 1]).toBe('-e');
    });

    test('puts the tools a build pins beside the image, and tells the runner which it holds', () => {
        const toolArgs = ['--mount', 'type=image,source=r,target=/opt/crossbind/tools/rust/rust', '-e', 'CROSSBIND_RUNNER_TOOLS={"rust":"r"}'];

        const args = runnerStartArgs({
            role: 'web', port: 9000, host: '127.0.0.1', toolArgs,
        });

        expect(args.join(' ')).toContain(`CROSSBIND_RUNNER_ROLE=web ${toolArgs.join(' ')} --entrypoint node`);
    });

    test('runs an android runner on amd64, the only platform the NDK ships for', () => {
        const args = runnerStartArgs({ role: 'android', port: 8787, host: '127.0.0.1' });

        expect(args).toEqual(expect.arrayContaining(['--platform', 'linux/amd64', getDockerImage('android', 'linux/amd64')]));
    });

    test('hands docker the token through the environment and makes one when none is given', () => {
        const given = startRunner({ role: 'web', token: 'given-token-for-tests' });
        const made = startRunner({ role: 'web' });

        expect(given.token).toBe('given-token-for-tests');
        expect(runCalls()[0][2].env.CROSSBIND_RUNNER_TOKEN).toBe('given-token-for-tests');
        expect(made.token).toMatch(/^[\w-]{32}$/);
        expect(execFileSync.mock.calls.flatMap((call) => call[1])).not.toContain('given-token-for-tests');
    });

    test('refuses an image role crossbind does not have', () => {
        expect(() => startRunner({ role: 'ios' })).toThrow(/web, android, linux, windows/);
    });

    test('gives each role its own host port, so the runners of one build can share a machine', () => {
        const web = startRunner({ role: 'web', token: 'token-for-the-port-test' });
        const linux = startRunner({ role: 'linux', token: 'token-for-the-port-test' });

        expect(web.url).toBe('http://127.0.0.1:8787');
        expect(linux.url).toBe('http://127.0.0.1:8789');
        expect(runCalls()[1][1]).toContain('127.0.0.1:8789:8787');
    });

    test('says how builds pick the runner: RUNNER and the address of the runner\'s own image in the system config, its token in the environment', () => {
        expect(connectCommands('linux', 'http://127.0.0.1:8789', 't')).toEqual([
            'crossbind config set RUNNER remote',
            'crossbind config set REMOTE_URL http://127.0.0.1:8789',
            'export CROSSBIND_REMOTE_TOKEN=t',
        ]);
        expect(deploySteps('cloudflare', 'deploy', 't', 'web', 'https://crossbind-runner-web.<account>.workers.dev').slice(-3))
            .toEqual(connectCommands('web', 'https://crossbind-runner-web.<account>.workers.dev', 't'));
    });

    test('refuses a token too short to resist guessing before it starts anything', () => {
        expect(() => startRunner({ role: 'web', token: 'short' })).toThrow(/at least 16 characters/);
        expect(execFileSync).not.toHaveBeenCalled();
    });

    test('remote start does not reuse a server token from the host environment', () => {
        vi.stubEnv('CROSSBIND_RUNNER_TOKEN', 'old-server-token-from-host');
        const server = servicesFor().startRunner({ role: 'web' });
        expect(server.token).not.toBe('old-server-token-from-host');
        expect(server.token.length).toBeGreaterThanOrEqual(16);
    });

    test('shows a token taken from the environment by its variable, so the line it prints carries no secret into a log', () => {
        vi.stubEnv('CROSSBIND_RUNNER_TOKEN', 'token-from-the-environment');

        const runner = startRunner({ role: 'web' });

        expect(runner.token).toBe('token-from-the-environment');
        expect(runner.displayToken).toBe('$CROSSBIND_RUNNER_TOKEN');
        expect(startRunner({ role: 'web', token: 'token-given-on-the-line' }).displayToken).toBe('token-given-on-the-line');
    });

    test('names the local runner apart from the runners that runner init deploys', () => {
        const runner = startRunner({ role: 'web', token: 'token-for-the-name-test' });

        expect(runner.name).toBe('crossbind-local-runner-web');
        expect(runCalls()[0][1].slice(0, 4)).toEqual(['run', '-d', '--name', 'crossbind-local-runner-web']);
    });

    test('delete removes the local runner of that role, and one an older crossbind started under the deployed runners\' name', () => {
        deleteRunner({ role: 'web' });

        expect(execFileSync.mock.calls.map((call) => call[1])).toEqual([
            ['rm', '-f', 'crossbind-local-runner-web'],
            ['rm', '-f', 'crossbind-runner-web'],
        ]);
    });

    test('delete passes over a container that is not there, on engines that fail for it too', () => {
        execFileSync.mockImplementationOnce(() => {
            throw Object.assign(new Error('Command failed'), { stderr: Buffer.from('Error: no container with name or ID "crossbind-local-runner-web" found: no such container\n') });
        });

        expect(() => deleteRunner({ role: 'web' })).not.toThrow();
        expect(execFileSync.mock.calls[1][1]).toEqual(['rm', '-f', 'crossbind-runner-web']);
    });

    test('delete stops at any other docker error', () => {
        const daemonDown = Object.assign(new Error('Command failed'), { stderr: Buffer.from('Cannot connect to the Docker daemon. Is the docker daemon running?\n') });
        execFileSync.mockImplementationOnce(() => { throw daemonDown; });

        expect(() => deleteRunner({ role: 'web' })).toThrow(daemonDown);
        expect(execFileSync).toHaveBeenCalledTimes(1);
    });
});

// env.yaml holds one `NAME: "JSON-quoted value"` line per variable, under a comment.
const readEnvYaml = (dir) => Object.fromEntries(fs.readFileSync(path.join(dir, 'env.yaml'), 'utf8').split('\n')
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => [line.slice(0, line.indexOf(': ')), JSON.parse(line.slice(line.indexOf(': ') + 2))]));

describe('crossbind runner init fly', () => {
    let dir;

    beforeEach(() => {
        dir = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-runner-init-')), 'deploy');
    });

    afterEach(() => {
        fs.rmSync(path.dirname(dir), { recursive: true, force: true });
    });

    test('writes a folder fly deploy builds: the pinned image plus the runner, and a single machine that stops when idle', () => {
        const { url } = initRunner({ platform: 'fly', role: 'web', dir });

        const dockerfile = fs.readFileSync(path.join(dir, 'Dockerfile'), 'utf8');
        const flyToml = fs.readFileSync(path.join(dir, 'fly.toml'), 'utf8');
        expect(dockerfile).toContain(`FROM ${getDockerImage('web')}`);
        expect(dockerfile).toContain(`CROSSBIND_RUNNER_IMAGE=${getDockerImage('web')}`);
        expect(dockerfile).toContain('ENTRYPOINT ["node", "/opt/crossbind/runner/server.js"]');
        expect(flyToml).toContain('internal_port = 8787');
        expect(flyToml).toContain('auto_stop_machines = "stop"');
        expect(fs.readdirSync(path.join(dir, 'runner')).sort()).toEqual(['blobs.js', 'files.js', 'server.js']);
        const app = flyToml.match(/^app = "(crossbind-runner-web-[0-9a-f]{6})"$/m)[1];
        expect(url).toBe(`https://${app}.fly.dev`);
        expect(deploySteps('fly', dir, 't', 'web', url)).toContain(`crossbind config set REMOTE_URL https://${app}.fly.dev`);
    });

    test("holds the rust tool a build pins, from a stage of the runner's own platform", () => {
        vi.stubEnv('CROSSBIND_TOOL_RUST_ANDROID', 'crossbind/rust-android:dev');
        vi.spyOn(console, 'warn').mockImplementation(() => {});
        initRunner({ platform: 'fly', role: 'android', dir });

        const dockerfile = fs.readFileSync(upath.join(dir, 'Dockerfile'), 'utf8');
        vi.unstubAllEnvs();
        vi.restoreAllMocks();
        expect(dockerfile).toContain('FROM --platform=linux/amd64 crossbind/rust-android:dev AS rust-tool');
        expect(dockerfile).toContain('COPY --from=rust-tool / /opt/crossbind/tools/rust/rust/');
        expect(dockerfile).toContain('ENV PATH=/opt/crossbind/tools/rust/rust/toolchain/bin:$PATH');
        expect(dockerfile).toContain(`CROSSBIND_RUNNER_TOOLS='{"rust":"crossbind/rust-android:dev"}'`);
    });

    test('pins the amd64 image for an android runner', () => {
        initRunner({ platform: 'fly', role: 'android', dir });

        expect(fs.readFileSync(path.join(dir, 'Dockerfile'), 'utf8')).toContain(`FROM --platform=linux/amd64 ${getDockerImage('android', 'linux/amd64')}`);
    });

    test('writes a cloudflare folder: one standard-4 container behind a Worker that checks the token first', () => {
        initRunner({ platform: 'cloudflare', role: 'web', dir });

        const config = fs.readFileSync(path.join(dir, 'wrangler.jsonc'), 'utf8');
        const worker = fs.readFileSync(path.join(dir, 'src/worker.js'), 'utf8');
        expect(config).toContain('"image": "./Dockerfile"');
        expect(config).toContain('"instance_type": "standard-4"');
        expect(config).toContain('"max_instances": 1');
        expect(worker).toContain("import { DurableObject } from 'cloudflare:workers'");
        expect(worker).toContain('enableInternet: true');
        expect(worker.indexOf('invalid token')).toBeLessThan(worker.indexOf("getByName('runner')"));
        expect(worker).toContain('crypto.subtle.timingSafeEqual');
        // The container port takes plain http, while a deployed Worker receives its requests over https.
        expect(worker).toContain("url.protocol = 'http:'");
        expect(worker).not.toContain('getTcpPort(RUNNER_PORT).fetch(request)');
        // Work inside a container is no activity for its Durable Object: an alarm keeps both up while a step streams.
        expect(worker).toContain('async alarm()');
        expect(worker).toContain('this.ctx.storage.setAlarm(');
        const idleAfterMs = Number(worker.match(/IDLE_AFTER_MS = (\d+)/)[1]);
        expect(idleAfterMs).toBeGreaterThanOrEqual(30_000);
        expect(Number(worker.match(/KEEPALIVE_MS = (\d+)/)[1])).toBeLessThan(idleAfterMs);
        const startWaitMs = Number(worker.match(/READY_ATTEMPTS = (\d+)/)[1]) * Number(worker.match(/READY_WAIT_MS = (\d+)/)[1]);
        expect(startWaitMs).toBeGreaterThanOrEqual(120_000);
        expect(startWaitMs).toBeLessThan(300_000);
        expect(worker).not.toMatch(/!==\s*'Bearer '/);
        expect(fs.readFileSync(path.join(dir, 'Dockerfile'), 'utf8')).toContain(`FROM ${getDockerImage('web')}`);
    });

    test('sizes a cloudflare container by its vCPUs, with the least memory and the most disk Cloudflare allows them', () => {
        initRunner({
            platform: 'cloudflare', role: 'web', dir, vcpu: 1,
        });

        expect(fs.readFileSync(path.join(dir, 'wrangler.jsonc'), 'utf8')).toContain('"instance_type": { "vcpu": 1, "memory_mib": 3072, "disk_mb": 6000 },');
    });

    test('caps the disk of a 4-vCPU cloudflare container at the 20 GB Cloudflare allows', () => {
        initRunner({
            platform: 'cloudflare', role: 'web', dir, vcpu: 4,
        });

        expect(fs.readFileSync(path.join(dir, 'wrangler.jsonc'), 'utf8')).toContain('"instance_type": { "vcpu": 4, "memory_mib": 12288, "disk_mb": 20000 },');
    });

    test('writes a cloud run folder: the pinned image deploys straight from its registry and the runner rides in env.yaml', () => {
        const { url } = initRunner({
            platform: 'cloudrun', role: 'web', dir, tools: [],
        });

        const env = readEnvYaml(dir);
        const files = JSON.parse(zlib.gunzipSync(Buffer.from(env.CROSSBIND_RUNNER_BUNDLE, 'base64')).toString('utf8'));
        expect(fs.existsSync(path.join(dir, 'Dockerfile'))).toBe(false);
        expect(env.CROSSBIND_RUNNER_IMAGE).toBe(getDockerImage('web'));
        expect(env.CROSSBIND_RUNNER_ROLE).toBe('web');
        expect(Object.keys(files).sort()).toEqual(['blobs.js', 'files.js', 'server.js']);
        expect(files['server.js']).toBe(fs.readFileSync(path.join(dir, 'runner', 'server.js'), 'utf8'));
        // Cloud Run caps one environment variable at 32 KB.
        expect(env.CROSSBIND_RUNNER_BUNDLE.length).toBeLessThan(32 * 1024);
        expect(url).toBe('https://crossbind-runner-web-<project-number>.<region>.run.app');
    });

    test.skipIf(process.platform === 'win32')('boots a cloud run runner from env.yaml alone: the script unpacks the runner and starts it', () => {
        initRunner({
            platform: 'cloudrun', role: 'web', dir, tools: [],
        });
        const env = readEnvYaml(dir);
        // The server starts only when run by its real path; macOS's temp folder is reached through a link.
        const unpacked = path.join(fs.realpathSync(path.dirname(dir)), 'unpacked');

        const run = spawnSync('sh', ['-c', env.CROSSBIND_RUNNER_BOOT.replace('/tmp/crossbind-runner-src', unpacked)], {
            encoding: 'utf8',
            env: { PATH: process.env.PATH, CROSSBIND_RUNNER_BUNDLE: env.CROSSBIND_RUNNER_BUNDLE },
        });

        expect(fs.readFileSync(path.join(unpacked, 'files.js'), 'utf8')).toBe(fs.readFileSync(path.join(dir, 'runner', 'files.js'), 'utf8'));
        // Without a token the unpacked server refuses to start, which shows it ran.
        expect(run.status).toBe(1);
        expect(run.stderr).toContain('set CROSSBIND_RUNNER_TOKEN');
    });

    test('prints cloud run deploy steps: one instance, an hour per step, the token read from Secret Manager by an account of its own', () => {
        const { url } = initRunner({
            platform: 'cloudrun', role: 'android', dir, tools: [],
        });

        const steps = deploySteps('cloudrun', dir, 'token-for-the-test', 'android', url, []);
        const deploy = steps.find((line) => line.startsWith('gcloud run deploy'));
        const text = steps.join('\n');
        expect(text).toContain('printf %s token-for-the-test | gcloud secrets create crossbind-runner-android-token --data-file=-');
        // A new service account takes a few seconds to appear, so the secret is created between it and its binding.
        expect(text.indexOf('gcloud iam service-accounts create crossbind-runner-android')).toBeLessThan(text.indexOf('gcloud secrets create'));
        expect(text).toContain('--member=serviceAccount:crossbind-runner-android@$PROJECT.iam.gserviceaccount.com --role=roles/secretmanager.secretAccessor');
        expect(deploy).toContain(`--image ${getDockerImage('android', 'linux/amd64')}`);
        // --max is the service's limit, which the regional CPU quota is checked against; --max-instances the revision's.
        expect(deploy).toContain('--max 1 --max-instances 1');
        expect(deploy).toContain('--timeout 3600');
        expect(deploy).toContain('--port 8787');
        expect(deploy).toContain('--execution-environment gen2');
        expect(deploy).toContain('--service-account crossbind-runner-android@$PROJECT.iam.gserviceaccount.com');
        expect(deploy).toContain('--set-secrets CROSSBIND_RUNNER_TOKEN=crossbind-runner-android-token:latest');
        expect(deploy).toContain('--env-vars-file env.yaml --command sh --args=\'-c,eval "$CROSSBIND_RUNNER_BOOT"\'');
        expect(steps).toContain('crossbind config set REMOTE_URL https://crossbind-runner-android-<project-number>.<region>.run.app');
    });

    test('writes an azure folder: one container app from the pinned image, with the runner in containerapp.yaml and no token in it', () => {
        const { url } = initRunner({
            platform: 'azure', role: 'web', dir, tools: [],
        });

        const yaml = fs.readFileSync(path.join(dir, 'containerapp.yaml'), 'utf8');
        const bundle = JSON.parse(yaml.match(/- name: CROSSBIND_RUNNER_BUNDLE\n\s+value: (".*")/)[1]);
        const files = JSON.parse(zlib.gunzipSync(Buffer.from(bundle, 'base64')).toString('utf8'));
        expect(fs.existsSync(path.join(dir, 'Dockerfile'))).toBe(false);
        expect(yaml).toContain(`image: ${JSON.stringify(getDockerImage('web'))}`);
        expect(yaml).toContain('command: ["sh", "-c", "eval \\"$CROSSBIND_RUNNER_BOOT\\""]');
        // Left unset, it makes Azure refuse the app with an error that names no field.
        expect(yaml).toContain('allowInsecure: false');
        expect(yaml).toContain('targetPort: 8787');
        expect(yaml).toMatch(/minReplicas: 0\n\s+maxReplicas: 1\n/);
        expect(yaml).toContain('value: "<token>"');
        expect(files['server.js']).toBe(fs.readFileSync(path.join(dir, 'runner', 'server.js'), 'utf8'));
        expect(url).toBe('https://crossbind-runner-web.<environment-domain>');
    });

    test('prints azure deploy steps that put the token in only as the container app is created', () => {
        const { url } = initRunner({
            platform: 'azure', role: 'linux', dir, tools: [],
        });

        const steps = deploySteps('azure', dir, 'token-for-the-test', 'linux', url, []);
        const text = steps.join('\n');
        expect(text).toContain('az provider register -n Microsoft.App --wait');
        expect(text).toContain('az containerapp env create -n crossbind-runner -g $RG -l $LOCATION --logs-destination none');
        expect(text).toContain('sed "s/<token>/token-for-the-test/" containerapp.yaml | az containerapp create -n crossbind-runner-linux -g $RG --environment crossbind-runner --yaml /dev/stdin');
        expect(steps).toContain('crossbind config set REMOTE_URL https://crossbind-runner-linux.<environment-domain>');
    });

    test('refuses a vCPU count cloudflare does not offer, and a vCPU count for fly or cloud run, before writing anything', () => {
        expect(() => initRunner({
            platform: 'cloudflare', role: 'web', dir, vcpu: 5,
        })).toThrow(/1 to 4 vCPUs/);
        expect(() => initRunner({
            platform: 'cloudflare', role: 'web', dir, vcpu: 1.5,
        })).toThrow(/1 to 4 vCPUs/);
        expect(() => initRunner({
            platform: 'fly', role: 'web', dir, vcpu: 2,
        })).toThrow(/--vcpu sizes a cloudflare container/);
        expect(() => initRunner({
            platform: 'cloudrun', role: 'web', dir, vcpu: 2,
        })).toThrow(/--vcpu sizes a cloudflare container/);
        expect(() => initRunner({
            platform: 'azure', role: 'web', dir, vcpu: 2,
        })).toThrow(/--vcpu sizes a cloudflare container/);
        expect(fs.existsSync(dir)).toBe(false);
    });

    test('refuses to write into a folder that already has files', () => {
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'keep.txt'), 'x');

        expect(() => initRunner({ platform: 'fly', role: 'web', dir })).toThrow(/not empty/);
    });
});

describe('the tool images a runner holds', () => {
    let dir;
    const runArgs = () => execFileSync.mock.calls.find((call) => call[1][0] === 'run')[1].join(' ');

    beforeEach(() => {
        dir = upath.join(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-runner-tools-')), 'deploy');
        execFileSync.mockReset();
        execFileSync.mockImplementation((file, args) => {
            if (args[0] === 'image') return 'arm64|["PATH=/emsdk:/usr/bin"]';
            if (args[0] === 'version') return '29.9.3\n';
            return '';
        });
        vi.spyOn(console, 'warn').mockImplementation(() => {});
        vi.stubEnv('CROSSBIND_TOOL_RUST_WEB', 'crossbind/rust-web:dev');
    });

    afterEach(() => {
        vi.unstubAllEnvs();
        vi.restoreAllMocks();
        execFileSync.mockReset();
        fs.rmSync(upath.dirname(dir), { recursive: true, force: true });
    });

    test('are the ones its builds pin, each mounted at its root, their bins first on the PATH and named to the runner', () => {
        const runner = startRunner({ role: 'web', token: 'token-for-the-tools-test' });

        expect(runArgs()).toContain('--mount type=image,source=crossbind/rust-web:dev,target=/opt/crossbind/tools/rust/rust');
        expect(runArgs()).toContain('-e PATH=/opt/crossbind/tools/rust/rust/toolchain/bin:/emsdk:/usr/bin');
        expect(runArgs()).toContain('-e CROSSBIND_RUNNER_TOOLS={"rust":"crossbind/rust-web:dev"} --entrypoint node');
        expect(toolsNote('web', runner.tools)).toBe(', with rust');
    });

    test('leave out the ones --without names, which the runner then tells no build it holds', () => {
        const runner = startRunner({ role: 'web', token: 'token-for-the-tools-test', without: ['rust'] });

        expect(runArgs()).not.toContain('--mount');
        expect(runArgs()).not.toContain('CROSSBIND_RUNNER_TOOLS');
        expect(toolsNote('web', runner.tools)).toBe(', without rust: a build step that needs it stops there');
    });

    test('stop a --without that names a tool the builds do not pin, before anything starts', () => {
        expect(() => startRunner({ role: 'web', token: 'token-for-the-tools-test', without: ['zig'] }))
            .toThrow('crossbind: --without names zig, which no build of the web image pins; they pin rust.');
        expect(execFileSync).not.toHaveBeenCalled();
    });

    test('are asked about on cloud run and azure, by what they change there, and left out on a no', async () => {
        const ask = vi.fn(async () => false);

        expect(await chooseRunnerTools({
            platform: 'cloudrun', role: 'web', ask, canAsk: true,
        })).toEqual([]);
        expect(ask.mock.calls[0][0]).toBe("crossbind: the builds of the web image pin rust (crossbind/rust-web:dev). On Cloud Run they make the deploy build the runner's image from a Dockerfile with Cloud Build, which keeps it in Artifact Registry; without them it runs the web image from GHCR as it is. Take them? [Y/n] ");
        expect(await chooseRunnerTools({
            platform: 'azure', role: 'web', ask, canAsk: true,
        })).toEqual([]);
        expect(ask.mock.calls[1][0]).toContain('On Azure they make the deploy build the runner\'s image from a Dockerfile into a registry of your own (ACR)');
    });

    test('go in on a yes, with no one at a terminal and on fly and cloudflare, and stay out once --without is given, asking nothing', async () => {
        const ask = vi.fn(async () => true);
        const names = async (options) => (await chooseRunnerTools({
            role: 'web', ask, canAsk: true, ...options,
        })).map((tool) => tool.name);

        expect(await names({ platform: 'cloudrun' })).toEqual(['rust']);
        expect(ask).toHaveBeenCalledTimes(1);
        expect(await names({ platform: 'azure', canAsk: false })).toEqual(['rust']);
        expect(await names({ platform: 'fly' })).toEqual(['rust']);
        expect(await names({ platform: 'cloudflare' })).toEqual(['rust']);
        expect(await names({ platform: 'cloudrun', without: ['rust'] })).toEqual([]);
        expect(ask).toHaveBeenCalledTimes(1);
    });

    test('make cloud run build the runner from its Dockerfile with Cloud Build, the runner and the tools in its image', async () => {
        const tools = await chooseRunnerTools({ platform: 'cloudrun', role: 'web', canAsk: false });
        const { url } = initRunner({
            platform: 'cloudrun', role: 'web', dir, tools,
        });

        const steps = deploySteps('cloudrun', dir, 'token-for-the-test', 'web', url, tools);
        const deploy = steps.find((line) => line.startsWith('gcloud run deploy'));
        expect(fs.readFileSync(upath.join(dir, 'Dockerfile'), 'utf8')).toContain('FROM crossbind/rust-web:dev AS rust-tool');
        expect(fs.existsSync(upath.join(dir, 'env.yaml'))).toBe(false);
        expect(steps).toContain('gcloud services enable run.googleapis.com secretmanager.googleapis.com iam.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com');
        // Cloud Build builds as the project's default compute account, which no Editor role reaches in a new organization.
        expect(steps.join('\n')).toContain("--member=serviceAccount:$(gcloud projects describe $PROJECT --format='value(projectNumber)')-compute@developer.gserviceaccount.com --role=roles/run.builder");
        expect(deploy).toMatch(/^gcloud run deploy crossbind-runner-web --source \. --region \$REGION /);
        expect(deploy).not.toContain('--image');
        // A deploy right after the role fails until Cloud Build has it, a few minutes (Cloud Run, 29 Nov).
        expect(deploy).toMatch(/ --set-secrets CROSSBIND_RUNNER_TOKEN=crossbind-runner-web-token:latest {3}\(if Cloud Build cannot read the sources yet, the new role is still on its way: run it again in a minute or two\)$/);
    });

    test("make azure build the runner from its Dockerfile into the user's registry, which the app pulls from with its own identity", async () => {
        const tools = await chooseRunnerTools({ platform: 'azure', role: 'web', canAsk: false });
        const { url } = initRunner({
            platform: 'azure', role: 'web', dir, tools,
        });

        const yaml = fs.readFileSync(upath.join(dir, 'containerapp.yaml'), 'utf8');
        const text = deploySteps('azure', dir, 'token-for-the-test', 'web', url, tools).join('\n');
        const filled = yaml.replaceAll('<token>', 't').replaceAll('<registry>', 'acr').replaceAll('<identity>', '/subscriptions/s/id');
        expect(fs.readFileSync(upath.join(dir, 'Dockerfile'), 'utf8')).toContain('COPY --from=rust-tool / /opt/crossbind/tools/rust/rust/');
        expect(yaml).toMatch(/^identity:\n {2}type: UserAssigned\n {2}userAssignedIdentities:\n {4}"<identity>": \{\}\nproperties:\n/m);
        // The identity only pulls the image: no build step can take a token for it.
        expect(yaml).toContain('    registries:\n      - server: <registry>.azurecr.io\n        identity: "<identity>"\n    identitySettings:\n      - identity: "<identity>"\n        lifecycle: None\n    secrets:\n');
        expect(yaml).toContain('        image: "<registry>.azurecr.io/crossbind-runner-web"\n        resources:\n');
        expect(yaml).not.toContain('CROSSBIND_RUNNER_BUNDLE');
        // The deploy steps fill in every placeholder there is.
        expect(filled).not.toMatch(/<[a-z]+>/);
        expect(text).toMatch(/^ACR=crossbindrunner[0-9a-f]{6}$/m);
        expect(text).toContain('az acr build -r $ACR -t crossbind-runner-web .');
        expect(text).toContain('az role assignment create --role AcrPull --assignee-object-id $(az identity show -n crossbind-runner-web -g $RG --query principalId -o tsv) --assignee-principal-type ServicePrincipal --scope $(az acr show -n $ACR --query id -o tsv)');
        expect(text).toContain(`sed -e "s/<token>/token-for-the-test/" -e "s/<registry>/$ACR/g" -e "s|<identity>|$(az identity show -n crossbind-runner-web -g $RG --query id -o tsv)|g" containerapp.yaml | az containerapp create -n crossbind-runner-web -g $RG --environment crossbind-runner --yaml /dev/stdin`);
        // The registry lets the identity pull before the app that pulls with it is made.
        expect(text.indexOf('az role assignment create')).toBeLessThan(text.indexOf('az containerapp create'));
    });

    test('leave a cloud run or azure runner that takes none as it is today: the pinned image from GHCR, the runner in variables', () => {
        initRunner({
            platform: 'cloudrun', role: 'web', dir, tools: [],
        });

        expect(fs.existsSync(upath.join(dir, 'Dockerfile'))).toBe(false);
        expect(fs.existsSync(upath.join(dir, 'env.yaml'))).toBe(true);
        expect(deploySteps('cloudrun', dir, 't', 'web', 'u', []).find((line) => line.startsWith('gcloud run deploy'))).toContain(`--image ${getDockerImage('web')}`);
    });
});
