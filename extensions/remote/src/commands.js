import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { security as DOCKER_RUN_SECURITY_ARGS } from '@crossbind/extension-docker';
import { MIN_TOKEN_LENGTH } from '../server/server.js';

// `crossbind remote`: a runner is the toolchain image this CLI pins plus the server in server/, which
// reaches the image mounted (start), copied by a generated Dockerfile or packed into Cloud Run or Azure variables
// (init); no runner image is published. The tool images its builds pin go in too, unless --without leaves one out.

export const RUNNER_ROLES = ['web', 'android', 'linux', 'windows'];
const RUNNER_PORT = 8787;
const RUNNER_SOURCE = path.join(import.meta.dirname, '..', 'server');
const CONTAINER_RUNNER = '/opt/crossbind/runner';
const TOKEN_BYTES = 24;
const FLY_SUFFIX_BYTES = 3;
const REGISTRY_SUFFIX_BYTES = 3;
// Cloudflare sizes a custom container by its vCPUs: at least 3 GiB of memory each, at most 2 GB of disk per GiB,
// up to 20 GB. Memory is most of the price while a container runs, so a runner takes the least.
const CLOUDFLARE_MAX_VCPU = 4;
const CLOUDFLARE_MIB_PER_VCPU = 3072;
const CLOUDFLARE_DISK_MB_PER_VCPU = 6000;
const CLOUDFLARE_MAX_DISK_MB = 20000;
// Without tools, Cloud Run and Azure deploy the pinned image straight from its registry. One variable carries the
// runner gzipped (Cloud Run allows 32 KB each) and another a boot script that unpacks it and starts the server.
const BOOT_SOURCE = '/tmp/crossbind-runner-src';
const BOOT_UNPACK = 'const fs = require("node:fs"); const path = require("node:path"); '
    + 'for (const [name, text] of Object.entries(JSON.parse(fs.readFileSync(0, "utf8")))) fs.writeFileSync(path.join(process.argv[1], name), text);';
const BOOT_SCRIPT = [
    'set -e',
    `dir=${BOOT_SOURCE}`,
    'mkdir -p "$dir"',
    `printf %s "$CROSSBIND_RUNNER_BUNDLE" | base64 -d | gunzip | node -e '${BOOT_UNPACK}' "$dir"`,
    'exec node "$dir/server.js"',
].join('\n');
const VERSION = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;

const runnerName = (role) => `crossbind-runner-${role}`;
const localRunnerName = (role) => `crossbind-local-runner-${role}`;
const runnerFiles = () => fs.readdirSync(RUNNER_SOURCE).filter((file) => file.endsWith('.js'));
// Google ships the linux NDK for x86_64 only, so an android runner is always amd64.
const platformOf = (role) => (role === 'android' ? 'linux/amd64' : undefined);

export const newRunnerToken = () => crypto.randomBytes(TOKEN_BYTES).toString('base64url');
export const runnerHostPort = role => RUNNER_PORT + RUNNER_ROLES.indexOf(role);
export const RUNNER_PLATFORMS = ['azure', 'cloudflare', 'cloudrun', 'fly'];

export function connectCommands(_role, url, token) {
    return ['crossbind config set RUNNER remote', 'crossbind config set REMOTE_URL ' + url, 'export CROSSBIND_REMOTE_TOKEN=' + token];
}

// Bind the tools of the platform selected for this invocation. Nothing is kept between projects.
export function operations({
    getDockerImage, pullDockerImage, runnerTools, buildTools, toolsRunArgs, toolRefs, toolRef, askYesNo, hasTerminal,
}) {
    const runnerImage = (role) => getDockerImage(role, platformOf(role));

    function assertRole(role) {
        if (!RUNNER_ROLES.includes(role)) throw new Error(`crossbind: unknown image "${role}" - expected one of ${RUNNER_ROLES.join(', ')}.`);
    }

    // `toolArgs` put the tools a build pins beside the image, and tell the runner which it has.
    function runnerStartArgs({
        role, port, host, toolArgs = [],
    }) {
        const platform = platformOf(role);
        return [
            'run', '-d', '--name', localRunnerName(role), '--restart', 'unless-stopped',
            ...(platform ? ['--platform', platform] : []),
            ...DOCKER_RUN_SECURITY_ARGS,
            '-p', `${host}:${port}:${RUNNER_PORT}`,
            '-v', `${RUNNER_SOURCE}:${CONTAINER_RUNNER}:ro`,
            // By name only: docker reads the value from its own environment, so the token stays off the command line.
            '-e', 'CROSSBIND_RUNNER_TOKEN',
            '-e', `CROSSBIND_RUNNER_IMAGE=${runnerImage(role)}`,
            '-e', `CROSSBIND_RUNNER_ROLE=${role}`,
            ...toolArgs,
            '--entrypoint', 'node',
            runnerImage(role),
            `${CONTAINER_RUNNER}/server.js`,
        ];
    }

    function startRunner({
        role = 'web', port = runnerHostPort(role), host = '127.0.0.1', token, without = [],
    } = {}) {
        assertRole(role);
        const fromEnvironment = !token && process.env.CROSSBIND_RUNNER_TOKEN;
        const secret = token || fromEnvironment || newRunnerToken();
        if (secret.length < MIN_TOKEN_LENGTH) throw new Error(`crossbind: a runner token needs at least ${MIN_TOKEN_LENGTH} characters.`);
        const tools = runnerTools(role, without);
        pullDockerImage(role, platformOf(role));
        const toolArgs = tools.length > 0
            ? [...toolsRunArgs(tools, runnerImage(role)), '-e', `CROSSBIND_RUNNER_TOOLS=${JSON.stringify(toolRefs(tools))}`]
            : [];
        execFileSync('docker', runnerStartArgs({
            role, port, host, toolArgs,
        }), {
            stdio: ['ignore', 'ignore', 'inherit'],
            env: { ...process.env, CROSSBIND_RUNNER_TOKEN: secret },
        });
        // A token taken from the environment is shown by its variable, so the line printed for it puts no secret in a log.
        return {
            name: localRunnerName(role), url: `http://${host}:${port}`, token: secret, displayToken: fromEnvironment ? '$CROSSBIND_RUNNER_TOKEN' : secret, tools,
        };
    }

    // A container that is not there is already deleted: docker reports one on stderr even with -f, and some engines exit 1.
    function removeContainer(name) {
        try {
            execFileSync('docker', ['rm', '-f', name], { stdio: ['ignore', 'inherit', 'pipe'] });
        } catch (error) {
            if (!/no such container/i.test(String(error.stderr))) throw error;
        }
    }

    function deleteRunner({ role = 'web', includeLegacy = true } = {}) {
        assertRole(role);
        removeContainer(localRunnerName(role));
        // An older crossbind started its local runner under the name the deployed runners take.
        if (includeLegacy) removeContainer(runnerName(role));
    }

    // A deployed runner holds its tools in its own image, each from a stage of the same platform.
    function dockerfile(role, tools) {
        const platform = platformOf(role);
        const from = platform ? `--platform=${platform} ` : '';
        const bins = tools.flatMap((tool) => tool.bins);
        const held = tools.length > 0 ? ` CROSSBIND_RUNNER_TOOLS='${JSON.stringify(toolRefs(tools))}'` : '';
        return [
            `# Generated by crossbind ${VERSION}: the ${role} toolchain image this CLI pins, plus its runner.`,
            ...tools.map((tool) => `FROM ${from}${toolRef(tool.pin)} AS ${tool.name}-tool`),
            `FROM ${from}${runnerImage(role)}`,
            `COPY runner ${CONTAINER_RUNNER}`,
            ...tools.map((tool) => `COPY --from=${tool.name}-tool / ${tool.root}/`),
            ...(bins.length > 0 ? [`ENV PATH=${bins.join(':')}:$PATH`] : []),
            `ENV CROSSBIND_RUNNER_IMAGE=${runnerImage(role)} CROSSBIND_RUNNER_ROLE=${role}${held}`,
            `EXPOSE ${RUNNER_PORT}`,
            `ENTRYPOINT ["node", "${CONTAINER_RUNNER}/server.js"]`,
            '',
        ].join('\n');
    }

    // One machine: a runner keeps its build tree on its own disk, so a second machine would hold another tree.
    function flyToml(app) {
        return [
            `# Generated by crossbind ${VERSION}. Create the app with \`fly launch --copy-config --no-deploy --ha=false\`,`,
            '# set its token with `fly secrets set CROSSBIND_RUNNER_TOKEN=<token>`, then run `fly deploy --ha=false`.',
            `app = "${app}"`,
            '',
            '[build]',
            '  dockerfile = "Dockerfile"',
            '',
            '[http_service]',
            `  internal_port = ${RUNNER_PORT}`,
            '  force_https = true',
            '  auto_stop_machines = "stop"',
            '  auto_start_machines = true',
            '  min_machines_running = 0',
            '',
            '[[vm]]',
            '  size = "performance-4x"',
            '  memory = "16gb"',
            '',
        ].join('\n');
    }

    // Cloudflare's GA scheduling (`default` policy), driven through the Durable Object container API, so the
    // folder needs no npm dependency. One container: a runner keeps one build tree.
    function cloudflareInstance(vcpu) {
        if (vcpu === undefined) return '"standard-4"';
        const disk = Math.min(CLOUDFLARE_MAX_DISK_MB, vcpu * CLOUDFLARE_DISK_MB_PER_VCPU);
        return `{ "vcpu": ${vcpu}, "memory_mib": ${vcpu * CLOUDFLARE_MIB_PER_VCPU}, "disk_mb": ${disk} }`;
    }

    function wranglerConfig(app, vcpu) {
        return [
            `// Generated by crossbind ${VERSION}. \`npx wrangler deploy\` builds the image with the local Docker, then`,
            '// `npx wrangler secret put CROSSBIND_RUNNER_TOKEN` sets the token builds must send.',
            '{',
            `    "name": "${app}",`,
            '    "main": "src/worker.js",',
            '    "compatibility_date": "2026-09-01",',
            '    "containers": [',
            '        {',
            '            "class_name": "CrossbindRunner",',
            '            "image": "./Dockerfile",',
            `            "instance_type": ${cloudflareInstance(vcpu)},`,
            '            "max_instances": 1',
            '        }',
            '    ],',
            '    "durable_objects": {',
            '        "bindings": [{ "name": "RUNNER", "class_name": "CrossbindRunner" }]',
            '    },',
            '    "exports": {',
            '        "CrossbindRunner": { "type": "durable-object", "storage": "sqlite" }',
            '    }',
            '}',
            '',
        ].join('\n');
    }

    function cloudflareWorker(role) {
        return [
            `// Generated by crossbind ${VERSION}: a Worker in front of one ${role} runner container.`,
            "import { DurableObject } from 'cloudflare:workers';",
            '',
            `const RUNNER_PORT = ${RUNNER_PORT};`,
            '// A cold start pulls the toolchain image first; the wait stays below the 300 s a client waits for an answer.',
            'const READY_ATTEMPTS = 480;',
            'const READY_WAIT_MS = 500;',
            '// A step streams a line at least every 15 s, its heartbeat; a minute without one means no step is running.',
            'const KEEPALIVE_MS = 10000;',
            'const IDLE_AFTER_MS = 60000;',
            '',
            'const wait = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });',
            'const encoder = new TextEncoder();',
            '',
            '// Constant time, so the answer does not tell how much of a guess was right.',
            'function tokenMatches(header, token) {',
            "    const actual = encoder.encode(header ?? '');",
            "    const expected = encoder.encode('Bearer ' + token);",
            '    return actual.byteLength === expected.byteLength && crypto.subtle.timingSafeEqual(actual, expected);',
            '}',
            '',
            'class CrossbindRunner extends DurableObject {',
            '    async fetch(request) {',
            '        if (!this.ctx.container.running) this.ready = null;',
            '        this.ready ??= this.start().catch((error) => {',
            '            this.ready = null;',
            '            throw error;',
            '        });',
            '        await this.ready;',
            '        // The container port takes plain http; the Worker itself is reached over https.',
            '        const url = new URL(request.url);',
            "        url.protocol = 'http:';",
            '        const response = await this.ctx.container.getTcpPort(RUNNER_PORT).fetch(new Request(url, request));',
            '        if (!response.body) return response;',
            '        this.streamed();',
            '        const body = response.body.pipeThrough(new TransformStream({',
            '            transform: (chunk, controller) => {',
            '                this.streamed();',
            '                controller.enqueue(chunk);',
            '            },',
            '        }));',
            '        return new Response(body, response);',
            '    }',
            '',
            '    // Work inside the container is no activity for this object, and an idle object takes its container down',
            '    // with it: while a step streams, an alarm keeps both up.',
            '    streamed() {',
            '        this.lastStreamed = Date.now();',
            '        if (this.alarmSet) return;',
            '        this.alarmSet = true;',
            '        this.ctx.storage.setAlarm(Date.now() + KEEPALIVE_MS).catch(() => {',
            '            this.alarmSet = false;',
            '        });',
            '    }',
            '',
            '    async alarm() {',
            '        this.alarmSet = false;',
            '        if (Date.now() - this.lastStreamed < IDLE_AFTER_MS) {',
            '            this.alarmSet = true;',
            '            await this.ctx.storage.setAlarm(Date.now() + KEEPALIVE_MS);',
            '        }',
            '    }',
            '',
            '    async start() {',
            '        // Builds fetch crates, conan packages and library sources, so the container reaches the internet.',
            '        if (!this.ctx.container.running) {',
            '            this.ctx.container.start({ enableInternet: true, env: { CROSSBIND_RUNNER_TOKEN: this.env.CROSSBIND_RUNNER_TOKEN } });',
            '        }',
            '        const port = this.ctx.container.getTcpPort(RUNNER_PORT);',
            '        for (let attempt = 0; attempt < READY_ATTEMPTS; attempt += 1) {',
            '            try {',
            "                if ((await port.fetch('http://runner/v1/health')).ok) return;",
            '            } catch {',
            '                // The runner inside is still starting.',
            '            }',
            '            await wait(READY_WAIT_MS);',
            '        }',
            "        throw new Error('crossbind runner: the container did not start');",
            '    }',
            '}',
            '',
            'default {',
            '    async fetch(request, env) {',
            '        // The runner checks the token too; checking it here keeps a stranger from waking the container.',
            "        if (!env.CROSSBIND_RUNNER_TOKEN || !tokenMatches(request.headers.get('authorization'), env.CROSSBIND_RUNNER_TOKEN)) {",
            "            return Response.json({ error: 'invalid token' }, { status: 401 });",
            '        }',
            "        return env.RUNNER.getByName('runner').fetch(request);",
            '    },',
            '};',
            '',
        ].join('\n');
    }

    function bootVariables(role) {
        const files = Object.fromEntries(runnerFiles().map((file) => [file, fs.readFileSync(path.join(RUNNER_SOURCE, file), 'utf8')]));
        return {
            CROSSBIND_RUNNER_IMAGE: runnerImage(role),
            CROSSBIND_RUNNER_ROLE: role,
            CROSSBIND_RUNNER_BOOT: BOOT_SCRIPT,
            CROSSBIND_RUNNER_BUNDLE: zlib.gzipSync(JSON.stringify(files)).toString('base64'),
        };
    }

    function cloudRunEnv(role) {
        return [
            `# Generated by crossbind ${VERSION}: the variables of a Cloud Run ${role} runner. The container runs`,
            '# CROSSBIND_RUNNER_BOOT, which unpacks the runner from CROSSBIND_RUNNER_BUNDLE and starts it.',
            ...Object.entries(bootVariables(role)).map(([name, value]) => `${name}: ${JSON.stringify(value)}`),
            '',
        ].join('\n');
    }

    // One replica at most, scaled to zero when idle. The token reaches the app's secrets only as the app is created. A
    // runner with tools runs an image built from its Dockerfile into a registry of the user's, which an identity pulls.
    function azureApp(role, tools) {
        const isBuilt = tools.length > 0;
        const variables = isBuilt ? {} : bootVariables(role);
        return [
            isBuilt
                ? `# Generated by crossbind ${VERSION}: an Azure Container Apps ${role} runner built from the Dockerfile. The deploy steps fill in <token>, <registry> and <identity>.`
                : `# Generated by crossbind ${VERSION}: an Azure Container Apps ${role} runner. The deploy step fills in <token>.`,
            ...(isBuilt ? ['identity:', '  type: UserAssigned', '  userAssignedIdentities:', '    "<identity>": {}'] : []),
            'properties:',
            '  workloadProfileName: Consumption',
            '  configuration:',
            '    activeRevisionsMode: Single',
            '    ingress:',
            '      external: true',
            `      targetPort: ${RUNNER_PORT}`,
            '      transport: auto',
            '      # Left unset, it makes Azure refuse the app with an error that names no field.',
            '      allowInsecure: false',
            // The identity pulls the image and reaches no build step (lifecycle None).
            ...(isBuilt ? [
                '    registries:', '      - server: <registry>.azurecr.io', '        identity: "<identity>"',
                '    identitySettings:', '      - identity: "<identity>"', '        lifecycle: None',
            ] : []),
            '    secrets:',
            '      - name: runner-token',
            '        value: "<token>"',
            '  template:',
            '    containers:',
            '      - name: runner',
            `        image: ${JSON.stringify(isBuilt ? `<registry>.azurecr.io/${runnerName(role)}` : variables.CROSSBIND_RUNNER_IMAGE)}`,
            ...(isBuilt ? [] : [`        command: ["sh", "-c", ${JSON.stringify('eval "$CROSSBIND_RUNNER_BOOT"')}]`]),
            '        resources:',
            '          cpu: 4',
            '          memory: 8Gi',
            '        env:',
            '          - name: CROSSBIND_RUNNER_TOKEN',
            '            secretRef: runner-token',
            ...Object.entries(variables).flatMap(([name, value]) => [`          - name: ${name}`, `            value: ${JSON.stringify(value)}`]),
            '    scale:',
            '      minReplicas: 0',
            '      maxReplicas: 1',
            '',
        ].join('\n');
    }

    // With tools, ACR Tasks build the Dockerfile into a registry of the user's (its name is global, like a Fly app's), and
    // an identity of the app's own, which the registry lets pull, takes the image from there.
    function azureSteps(dir, token, role, tools) {
        const app = runnerName(role);
        const create = `az containerapp create -n ${app} -g $RG --environment crossbind-runner --yaml /dev/stdin`;
        const identity = (field) => `$(az identity show -n ${app} -g $RG --query ${field} -o tsv)`;
        const head = [
            `cd ${dir}`,
            'RG=crossbind-runner LOCATION=germanywestcentral   (any Container Apps region that takes new apps)',
            'az provider register -n Microsoft.App --wait',
            'az group create -n $RG -l $LOCATION',
            'az containerapp env create -n crossbind-runner -g $RG -l $LOCATION --logs-destination none   (the first one can take 20 minutes)',
        ];
        if (tools.length === 0) return [...head, `sed "s/<token>/${token}/" containerapp.yaml | ${create}`];
        return [
            ...head,
            `ACR=crossbindrunner${crypto.randomBytes(REGISTRY_SUFFIX_BYTES).toString('hex')}`,
            'az provider register -n Microsoft.ContainerRegistry --wait',
            'az provider register -n Microsoft.ManagedIdentity --wait',
            'az acr create -n $ACR -g $RG --sku Basic',
            `az acr build -r $ACR -t ${app} .   (a subscription without ACR Tasks, as a free trial, builds with Docker: docker build --platform linux/amd64 -t $ACR.azurecr.io/${app} . && az acr login -n $ACR && docker push $ACR.azurecr.io/${app})`,
            `az identity create -n ${app} -g $RG`,
            `az role assignment create --role AcrPull --assignee-object-id ${identity('principalId')} --assignee-principal-type ServicePrincipal --scope $(az acr show -n $ACR --query id -o tsv)`,
            `sed -e "s/<token>/${token}/" -e "s/<registry>/$ACR/g" -e "s|<identity>|${identity('id')}|g" containerapp.yaml | ${create}   (if it cannot pull the image yet, the new role is still on its way: run it again in a minute)`,
        ];
    }

    // One instance (--max is the service's limit, which the regional CPU quota is checked against; --max-instances the
    // revision's), an hour per step, and the token in Secret Manager, read by an account that may read nothing else:
    // the default compute account can hold broad roles, and a build step could take its token from the metadata server.
    // With tools, Cloud Build builds the Dockerfile as that default account, which takes the Cloud Run Builder role for it.
    function cloudRunSteps(dir, token, role, tools) {
        const app = runnerName(role);
        const account = `${app}@$PROJECT.iam.gserviceaccount.com`;
        const isBuilt = tools.length > 0;
        const services = ['run', 'secretmanager', 'iam', ...(isBuilt ? ['cloudbuild', 'artifactregistry'] : [])];
        const source = isBuilt ? '--source .' : `--image ${runnerImage(role)}`;
        const boot = isBuilt
            ? '   (if Cloud Build cannot read the sources yet, the new role is still on its way: run it again in a minute or two)'
            : ' --env-vars-file env.yaml --command sh --args=\'-c,eval "$CROSSBIND_RUNNER_BOOT"\'';
        return [
            `cd ${dir}`,
            'PROJECT=$(gcloud config get-value project) REGION=europe-west1   (any Cloud Run region)',
            `gcloud services enable ${services.map((service) => `${service}.googleapis.com`).join(' ')}`,
            ...(isBuilt ? ['gcloud projects add-iam-policy-binding $PROJECT --member=serviceAccount:$(gcloud projects describe $PROJECT --format=\'value(projectNumber)\')-compute@developer.gserviceaccount.com --role=roles/run.builder'] : []),
            `gcloud iam service-accounts create ${app}`,
            `printf %s ${token} | gcloud secrets create ${app}-token --data-file=-`,
            `gcloud secrets add-iam-policy-binding ${app}-token --member=serviceAccount:${account} --role=roles/secretmanager.secretAccessor`,
            `gcloud run deploy ${app} ${source} --region $REGION --execution-environment gen2 --cpu 4 --memory 8Gi`
                + ` --port ${RUNNER_PORT} --max 1 --max-instances 1 --timeout 3600 --allow-unauthenticated --service-account ${account}`
                + ` --set-secrets CROSSBIND_RUNNER_TOKEN=${app}-token:latest${boot}`,
        ];
    }

    // `toolsCost`, on a platform where tools change how a runner deploys, says how, for the question remote init asks.
    const PLATFORMS = {
        azure: {
            appName: runnerName,
            url: (app) => `https://${app}.<environment-domain>`,
            files: (role, app, vcpu, tools) => ({
                ...(tools.length > 0 ? { Dockerfile: dockerfile(role, tools) } : {}), 'containerapp.yaml': azureApp(role, tools),
            }),
            steps: azureSteps,
            toolsCost: (role) => `On Azure they make the deploy build the runner's image from a Dockerfile into a registry of your own (ACR), which the app pulls with an identity of its own; without them it runs the ${role} image from GHCR as it is.`,
        },
        cloudflare: {
            appName: (role) => `crossbind-runner-${role}`,
            url: (app) => `https://${app}.<account>.workers.dev`,
            files: (role, app, vcpu, tools) => ({ Dockerfile: dockerfile(role, tools), 'wrangler.jsonc': wranglerConfig(app, vcpu), 'src/worker.js': cloudflareWorker(role) }),
            steps: (dir, token) => [
                `cd ${dir}`,
                'npx wrangler deploy   (Docker must be running: wrangler builds the image locally)',
                `npx wrangler secret put CROSSBIND_RUNNER_TOKEN   (paste ${token})`,
            ],
        },
        cloudrun: {
            appName: runnerName,
            url: (app) => `https://${app}-<project-number>.<region>.run.app`,
            files: (role, app, vcpu, tools) => (tools.length > 0 ? { Dockerfile: dockerfile(role, tools) } : { 'env.yaml': cloudRunEnv(role) }),
            steps: cloudRunSteps,
            toolsCost: (role) => `On Cloud Run they make the deploy build the runner's image from a Dockerfile with Cloud Build, which keeps it in Artifact Registry; without them it runs the ${role} image from GHCR as it is.`,
        },
        fly: {
            // Fly app names are global, and fly starts the machine for any request, one without the token too: the
            // random part keeps the name free and the address hard to guess.
            appName: (role) => `crossbind-runner-${role}-${crypto.randomBytes(FLY_SUFFIX_BYTES).toString('hex')}`,
            url: (app) => `https://${app}.fly.dev`,
            files: (role, app, vcpu, tools) => ({ Dockerfile: dockerfile(role, tools), 'fly.toml': flyToml(app) }),
            steps: (dir, token) => [
                `cd ${dir}`,
                'fly launch --copy-config --no-deploy --ha=false',
                `fly secrets set CROSSBIND_RUNNER_TOKEN=${token}`,
                'fly deploy --ha=false',
            ],
        },
    };



    const deploySteps = (platform, dir, token, role, url, tools = runnerTools(role)) => [
        ...PLATFORMS[platform].steps(dir, token, role, tools),
        'then build against it:',
        ...connectCommands(role, url, token),
    ];

    // What remote init refuses, checked before it asks or writes anything.
    function assertRunnerInit({
        platform, role = 'web', dir, vcpu,
    }) {
        assertRole(role);
        if (!PLATFORMS[platform]) throw new Error(`crossbind: remote init knows ${RUNNER_PLATFORMS.join(', ')}, not ${platform}.`);
        if (vcpu !== undefined && platform !== 'cloudflare') {
            throw new Error('crossbind: --vcpu sizes a cloudflare container; fly.toml, containerapp.yaml and the Cloud Run deploy command set the size of the others.');
        }
        if (vcpu !== undefined && !(Number.isInteger(vcpu) && vcpu >= 1 && vcpu <= CLOUDFLARE_MAX_VCPU)) {
            throw new Error(`crossbind: a cloudflare runner takes 1 to ${CLOUDFLARE_MAX_VCPU} vCPUs, not ${vcpu}.`);
        }
        if (fs.existsSync(dir) && fs.readdirSync(dir).length > 0) throw new Error(`crossbind: ${dir} is not empty; remote init writes a fresh folder.`);
    }

    // The tools a new runner takes: all its builds pin but those `without` names. Where they change how the platform
    // deploys, someone at a terminal reads how and says whether they go in.
    async function chooseRunnerTools({
        platform, role = 'web', without, ask = askYesNo, canAsk = hasTerminal(),
    }) {
        const tools = runnerTools(role, without ?? []);
        const cost = PLATFORMS[platform]?.toolsCost;
        if (without !== undefined || tools.length === 0 || !cost || !canAsk) return tools;
        const pinned = tools.map((tool) => `${tool.name} (${toolRef(tool.pin)})`).join(', ');
        return (await ask(`crossbind: the builds of the ${role} image pin ${pinned}. ${cost(role)} Take them? [Y/n] `)) ? tools : [];
    }

    // What a runner holds of the tools its builds pin, said after its name.
    function toolsNote(role, tools) {
        const names = (list) => list.map((tool) => tool.name).join(', ');
        const left = buildTools(role).filter((tool) => !tools.some((held) => held.name === tool.name));
        return [
            ...(tools.length > 0 ? [`, with ${names(tools)}`] : []),
            ...(left.length > 0 ? [`, without ${names(left)}: a build step that needs ${left.length === 1 ? 'it' : 'one'} stops there`] : []),
        ].join('');
    }

    function initRunner({
        platform, role = 'web', dir, vcpu, tools = runnerTools(role),
    }) {
        assertRunnerInit({
            platform, role, dir, vcpu,
        });
        const app = PLATFORMS[platform].appName(role);
        fs.mkdirSync(path.join(dir, 'runner'), { recursive: true });
        runnerFiles().forEach((file) => fs.copyFileSync(path.join(RUNNER_SOURCE, file), path.join(dir, 'runner', file)));
        Object.entries(PLATFORMS[platform].files(role, app, vcpu, tools)).forEach(([name, text]) => {
            fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
            fs.writeFileSync(path.join(dir, name), text);
        });
        return { dir, url: PLATFORMS[platform].url(app) };
    }

    return { runnerStartArgs, startRunner, deleteRunner, deploySteps, assertRunnerInit, chooseRunnerTools, toolsNote, initRunner };
}
