// For projects still using the old config and the old Docker container names. Removed with the translation.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { Option } from 'commander';
import runCrossbindApp from '../actions/run.js';
import { languages } from '../utils/languages.js';
import { remoteVariables } from '../utils/selectRunner.js';
import { sourceNamesOf } from '../utils/packageSources.js';
import pullDockerImage, { getDockerImage, getDockerContainerName } from '../utils/pullDockerImage.js';
import { buildTools } from '../utils/buildTools.js';
import { roleOf } from '../utils/languageRoles.js';
import { toolsRunArgs } from '../utils/toolImages.js';
import {
    RUNNER_PLATFORMS, RUNNER_ROLES, assertRunnerInit, chooseRunnerTools, deleteRunner, deploySteps, initRunner, newRunnerToken,
    runnerHostPort, startRunner, toolsNote,
} from '../actions/runnerCommands.js';
import { containerRootOf, sourceRoot } from '../utils/runPackageSource.js';

export default function legacyCommands(program, config) {
    // A container belongs to one image: the web container carries no NDK, and android runs a forced platform.
    const IMAGE_ROLES = ['web', 'android', 'android-app', 'linux', 'windows'];
    const dockerContainerName = (role) => {
        if (!IMAGE_ROLES.includes(role)) {
            console.error(`crossbind: unknown image "${role}" - expected one of ${IMAGE_ROLES.join(', ')}.`);
            process.exit(1);
        }
        return getDockerContainerName(config.paths.base, role);
    };

    const dockerExec = (args) => {
        try {
            execFileSync('docker', args, { stdio: 'inherit' });
        } catch (e) {
            console.error(`crossbind: docker command failed with exit code ${e?.status ?? 'unknown'}.`);
            process.exit(e?.status || 1);
        }
    };

    const commandDocker = program.command('docker').description('manage docker');

    commandDocker.command('run')
        .description('run docker application')
        .argument('<program>', 'program to execute inside the container')
        .argument('[params...]', 'arguments passed to the program')
        .action((programName, params) => runCrossbindApp(programName, params, null, null, { console: true }));

    const imageArgument = (command) => command.argument('[image]', `image to act on (${IMAGE_ROLES.join(', ')})`, 'web');

    imageArgument(commandDocker.command('create').description('create docker container'))
        .action((image) => {
            // Google ships the linux NDK for x86_64 only, so an android or android-app container is always amd64.
            const platform = ['android', 'android-app'].includes(image) ? 'linux/amd64' : undefined;
            const sources = sourceNamesOf(config);
            const languageMounts = languages().flatMap((language) => roleOf(language).containerMounts());
            // Docker on Linux makes a missing mount source owned by root, which the user's builds cannot write.
            [...languageMounts.map(({ source }) => source), ...sources.map((name) => sourceRoot(name))].forEach((dir) => fs.mkdirSync(dir, { recursive: true }));
            // The tools the project's builds need, as Rust's for a project with Rust: a step in a container made without one
            // stops, naming how to make it again.
            const tools = buildTools(image).filter((tool) => tool.isNeededBy(config));
            if (tools.length > 0) pullDockerImage(image, platform);
            dockerExec([
                'run', '-dit',
                ...(platform ? ['--platform', platform] : []),
                '--name', dockerContainerName(image),
                '-v', `${config.paths.base}:/tmp/crossbind/live`,
                // A language's caches, as cargo's registry cache, shared with host builds and with every other project,
                // and each package source's store and work directories, which every other container build of it uses.
                ...languageMounts.flatMap(({ source, target }) => ['-v', `${source}:${target}`]),
                ...sources.flatMap((name) => ['-v', `${sourceRoot(name)}:${containerRootOf(name)}`]),
                ...toolsRunArgs(tools, getDockerImage(image, platform)),
                getDockerImage(image, platform),
                'bash',
            ]);
        });

    imageArgument(commandDocker.command('start').description('start docker container'))
        .action((image) => dockerExec(['start', dockerContainerName(image)]));

    imageArgument(commandDocker.command('stop').description('stop docker container'))
        .action((image) => dockerExec(['stop', dockerContainerName(image)]));

    imageArgument(commandDocker.command('delete').description('delete docker container'))
        .action((image) => dockerExec(['rm', dockerContainerName(image)]));

    const runnerAction = (fn) => async (...args) => {
        try {
            await fn(...args);
        } catch (e) {
            console.error(e.message);
            process.exit(1);
        }
    };
    const roleOption = () => new Option('--role <role>', 'toolchain image the runner serves').choices(RUNNER_ROLES).default('web');
    const withoutOption = () => new Option('--without <tool...>', 'tool images the builds pin to leave out of the runner (the command names the ones it holds)');

    const commandRunner = program.command('runner')
        .description('run the remote build runner that RUNNER=REMOTE sends builds to');

    commandRunner.command('start')
        .description('start a runner in local docker, from the toolchain image this CLI pins')
        .addOption(roleOption())
        .option('--port <port>', `host port (default: ${RUNNER_ROLES.map((role) => `${runnerHostPort(role)} for ${role}`).join(', ')})`)
        .option('--host <address>', 'host address to listen on', '127.0.0.1')
        .option('--token <token>', 'token builds must send (default: $CROSSBIND_RUNNER_TOKEN, else a new one)')
        .addOption(withoutOption())
        .action(runnerAction((options) => {
            const runner = startRunner({
                role: options.role, port: options.port && Number(options.port), host: options.host, token: options.token, without: options.without,
            });
            console.log(`crossbind: ${runner.name} is running${toolsNote(options.role, runner.tools)}. Build against it with:`);
            const variables = remoteVariables(options.role);
            console.log('  crossbind config set RUNNER REMOTE');
            console.log('  crossbind config set ' + variables.key + ' ' + runner.url);
            console.log('  export ' + variables.token + '=' + runner.displayToken);
        }));

    commandRunner.command('delete')
        .description('stop and delete the local runner')
        .addOption(roleOption())
        .action(runnerAction((options) => deleteRunner({ role: options.role })));

    commandRunner.command('init')
        .description('write a folder that deploys a runner to a hosting platform')
        .argument('<platform>', `hosting platform (${RUNNER_PLATFORMS.join(', ')})`)
        .addOption(roleOption())
        .option('--dir <dir>', 'folder to write (default: crossbind-runner-<platform>-<role>)')
        .option('--vcpu <count>', 'cloudflare: vCPUs of the container (1-4), with the least memory Cloudflare allows them (default: standard-4)')
        .addOption(withoutOption())
        .action(runnerAction(async (platform, options) => {
            const runner = {
                platform,
                role: options.role,
                dir: options.dir ?? `crossbind-runner-${platform}-${options.role}`,
                vcpu: options.vcpu === undefined ? undefined : Number(options.vcpu),
            };
            assertRunnerInit(runner);
            const tools = await chooseRunnerTools({ platform, role: options.role, without: options.without });
            const { dir, url } = initRunner({ ...runner, tools });
            console.log(`crossbind: wrote ${dir}${toolsNote(options.role, tools)}. Deploy it:`);
            deploySteps(platform, dir, newRunnerToken(), options.role, url, tools).forEach((step) => console.log(`  ${step}`));
        }));
}
