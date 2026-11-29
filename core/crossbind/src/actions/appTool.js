import os from 'node:os';
import { spawn } from 'node:child_process';
import state from '../state/index.js';
import { projectIntegrations } from '../integration/crossbind.js';

// The tool that builds an app's page, which crossbind app runs: the one integration whose tool the project has, as its
// tool's owns says. The core names no tool.
const SIGNALS = ['SIGINT', 'SIGTERM', 'SIGHUP'];

const listed = (names) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0]);
const namesOf = (integrations) => listed(integrations.map(({ name }) => name));

export function appTool(project = state.config.paths.project) {
    const context = Object.freeze({ project });
    const candidates = projectIntegrations(project).filter(({ integration }) => integration.tool);
    const owners = candidates.filter(({ integration }) => integration.tool.owns(context));
    if (owners.length === 1) return { name: owners[0].name, integration: owners[0].integration, context };
    if (owners.length === 0) {
        throw new Error(`crossbind: crossbind app builds the page with the project's own tool, and none of the integrations that run one (${namesOf(candidates)}) finds its tool in ${project}: add the config of the tool that builds the page, with crossbind() in it, or list the extension for that tool in crossbind.config.js.`);
    }
    throw new Error(`crossbind: crossbind app builds the page with one tool, and ${project} has those of ${namesOf(owners)}.`);
}

// The tool's command for an action, dev or build, with the arguments the command line gave crossbind, and its exit code
// once it ends. A signal sent to crossbind alone reaches the tool too, which ends through its exit hooks; Ctrl-C reaches
// both. Once the tool has ended, signals stop crossbind again, as at the questions an upload asks after its build.
export function runTool({ integration, context }, action, args, env) {
    const { script, args: toolArgs } = integration.tool.command(action, args, context);
    const child = spawn(process.execPath, [script, ...toolArgs], { stdio: 'inherit', cwd: context.project, env });
    const forwards = SIGNALS.map((signal) => [signal, () => child.kill(signal)]);
    forwards.forEach(([signal, forward]) => process.prependListener(signal, forward));
    return new Promise((resolve) => {
        child.on('exit', (code, signal) => {
            forwards.forEach(([name, forward]) => process.off(name, forward));
            resolve(code ?? 128 + os.constants.signals[signal]);
        });
    });
}
