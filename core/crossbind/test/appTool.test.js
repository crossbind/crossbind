import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import { beforeEach, describe, expect, test, vi } from 'vitest';

const holder = { integrations: [] };
vi.mock('../src/integration/crossbind.js', () => ({ projectIntegrations: () => holder.integrations }));
vi.mock('../src/state/index.js', () => ({ default: { config: { paths: { project: '/project' } } } }));

const { appTool, runTool } = await import('../src/actions/appTool.js');

// Made-up tools, which a project has once their config file is there.
const madeUp = (name) => ({
    name,
    integration: {
        tool: {
            owns: ({ project }) => fs.existsSync(upath.join(project, `${name}.config.js`)),
            command: (action, args) => ({ script: `${name}.js`, args: [action, ...args] }),
        },
    },
});

let project;
beforeEach(() => {
    project = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'app-tool-')));
    holder.integrations = [madeUp('alpha'), madeUp('beta'), { name: 'gamma', integration: {} }];
});

describe("the tool that builds an app's page", () => {
    test('is the one integration whose tool the project has, which the core names nowhere', () => {
        fs.writeFileSync(upath.join(project, 'beta.config.js'), '');

        const owner = appTool(project);

        expect(owner.name).toBe('beta');
        expect(owner.context).toEqual({ project });
        expect(owner.integration.tool.command('build', ['--mode', 'x'], owner.context)).toEqual({ script: 'beta.js', args: ['build', '--mode', 'x'] });
    });

    test('names the integrations that run one, and how to give the project its tool, when it has none', () => {
        expect(() => appTool(project)).toThrow(
            `crossbind: crossbind app builds the page with the project's own tool, and none of the integrations that run one (alpha and beta) finds its tool in ${project}: add the config of the tool that builds the page, with crossbind() in it, or list the extension for that tool in crossbind.config.js.`,
        );
    });

    test('names both tools a project has', () => {
        fs.writeFileSync(upath.join(project, 'alpha.config.js'), '');
        fs.writeFileSync(upath.join(project, 'beta.config.js'), '');

        expect(() => appTool(project)).toThrow(`crossbind: crossbind app builds the page with one tool, and ${project} has those of alpha and beta.`);
    });
});

describe('a run of the tool', () => {
    test('runs its command for the action in the project, with the environment given, and gives its exit code', async () => {
        const out = upath.join(project, 'ran.json');
        const script = upath.join(project, 'tool.js');
        fs.writeFileSync(script, `require('node:fs').writeFileSync(${JSON.stringify(out)}, JSON.stringify({ args: process.argv.slice(2), cwd: process.cwd(), mark: process.env.MARK }));\nprocess.exit(3);\n`);
        const owner = { integration: { tool: { command: (action, args) => ({ script, args: [action, ...args] }) } }, context: { project } };

        const code = await runTool(owner, 'build', ['--mode', 'staging'], { ...process.env, MARK: 'given' });

        expect(code).toBe(3);
        const ran = JSON.parse(fs.readFileSync(out, 'utf8'));
        expect(ran).toMatchObject({ args: ['build', '--mode', 'staging'], mark: 'given' });
        expect(upath.normalize(fs.realpathSync(ran.cwd))).toBe(upath.normalize(fs.realpathSync(project)));
    });
});
