import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { hostname } from 'node:os';
import dockerRun, { command, container, describe, invocation, prepare } from '@crossbind/extension-docker';

const label = 'dev.crossbind.workspace';
const hash = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const ownerOf = workspace => hash([hostname(), workspace]);
const live = new Set();

function docker(args) {
    try {
        return execFileSync('docker', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
    } catch (error) {
        throw new Error(`crossbind: docker ${args[0]} failed: ${error.stderr || error.code}`, { cause: error });
    }
}

function containers(owner) {
    return docker(['ps', '-a', '--filter', `label=${label}=${owner}`, '--format', '{{.ID}} {{.Names}} {{.State}}'])
        .split('\n').filter(Boolean).map(line => line.split(' '));
}

// Docker reserves the name before a container becomes visible. A second build waits for that specific workspace.
function open(name, owner, image, args) {
    const until = Date.now() + 10000;
    for (;;) {
        const state = containers(owner).find(([, found]) => found === name)?.[2];
        if (state === 'running') return;
        if (state === 'exited' || state === 'dead' || (state && Date.now() >= until)) {
            throw new Error('crossbind: the workspace container is ' + state
                + '. After other builds finish, run crossbind docker-exec delete and try again.');
        }
        if (!state) {
            try {
                docker(['run', '-d', '--rm', '--init', '--name', name, '--label', label + '=' + owner, ...args, image, 'sleep', 'infinity']);
                return;
            } catch (error) {
                if (!/already in use/i.test(error.message) || Date.now() >= until) throw error;
            }
        }
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 100);
    }
}

export const inContainer = (step, name) => invocation(step, ['exec', ...command(step, name)]);

export default (options = {}) => ({
    name: 'docker-exec', contract: 13, root: import.meta.dirname, options,
    runner: Object.assign(function run(input) {
        // A signing key must not remain mounted after the signing command finishes.
        if (input.mounts.some(mount => mount.temporary)) return dockerRun().runner(input);
        const step = prepare(input, true);
        const owner = ownerOf(step.workspace ?? step.mounts[0].host);
        const args = container(step);
        const name = 'crossbind-' + hash([owner, args, step.image]).slice(0, 24);
        if (!live.has(name)) {
            open(name, owner, step.image, args);
            live.add(name);
        }
        // docker exec requires a working directory that already exists. A tool can work
        // outside the bind mounts, for example Cargo in a clean directory under /tmp.
        if (step.cwd && !step.mounts.some(({ container }) => step.cwd === container || step.cwd.startsWith(container + '/'))) {
            const prepare = { cwd: '/', argv: ['mkdir', '-p', '--', step.cwd], env: {} };
            docker(['exec', ...command(prepare, name)]);
        }
        return inContainer(step, name);
    }, {
        previousName: 'DOCKER_EXEC', describe, usesDocker: true, supportsSccache: true,
    }),
    commands: {
        delete: {
            help: 'remove this workspace’s containers, interrupting any builds still using them',
            run({ project, log }) {
                const own = containers(ownerOf(project.workspace));
                if (own.length) docker(['rm', '--force', ...own.map(([id]) => id)]);
                for (const [, name] of own) live.delete(name);
                log(`crossbind: removed ${own.length} workspace container(s).`);
            },
        },
    },
});
