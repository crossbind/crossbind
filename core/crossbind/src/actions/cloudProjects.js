import fs from 'node:fs';
import { cloudClient } from '@crossbind/core-account';

export function addCloudCommands(program, loadSystemConfig) {
    const cloud = program.command('cloud').description('workspaces, projects and managed WebAssembly builds');
    const actions = [
        ['workspaces', 'list accessible workspaces', (client) => client.workspaces()],
        ['usage', 'show workspace limits and usage', (client, opts) => client.usage(opts.workspace)],
        ['projects', 'list projects', (client, opts) => client.projects(opts.workspace)],
        ['create <name>', 'create a project', (client, opts, name) => client.createProject(opts.workspace, name)],
        ['builds', 'list recent builds', (client, opts) => client.builds(opts.workspace, opts.project)],
        ['logs <id>', 'read a build log', (client, opts, id) => client.logs(opts.workspace, opts.project, id)],
        ['artifact <id>', 'print a build result as JSON', (client, opts, id) => client.artifact(opts.workspace, opts.project, id)],
        ['previews', 'list shared preview versions', (client, opts) => client.previews(opts.workspace, opts.project)],
        ['upload <directory>', 'share a web build with project members', (client, opts, dir) => client.upload(opts.workspace, opts.project, dir)],
        ['compile <file>', 'compile a JSON project with files and packages', (client, opts, file) => {
            const source = JSON.parse(fs.readFileSync(file, 'utf8'));
            return client.compile(opts.workspace, opts.project, source, opts.key);
        }],
    ];
    for (const [command, description, run] of actions) {
        const cmd = cloud.command(command).description(description);
        if (command !== 'workspaces') cmd.option('-w, --workspace <id>', 'workspace ID (CROSSBIND_WORKSPACE)');
        if (!['workspaces', 'projects', 'usage', 'create <name>'].includes(command)) cmd.option('-p, --project <id>', 'project ID (CROSSBIND_PROJECT)');
        if (command === 'compile <file>') cmd.option('--key <id>', 'idempotency key for retries');
        cmd.action(async (...args) => {
            const client = await cloudClient({ system: loadSystemConfig() });
            const options = args.at(-2);
            const result = await run(client, options, ...args.slice(0, -2));
            console.log(JSON.stringify(result, null, 2));
            if (result.state === 'failed' || result.state === 'interrupted') process.exitCode = 1;
        });
    }
}
