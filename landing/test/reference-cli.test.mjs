import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import systemKeys from '../../core/crossbind/src/utils/systemKeys.js';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const PAGES = new URL('../src/reference/pages/cli/', import.meta.url);
// The commands a page other than their own gives; npm create crossbind is a package of its own.
const PAGE_OF = { login: 'account', logout: 'account', usage: 'account' };
const NOT_COMMANDS = ['overview', 'create-crossbind'];

// crossbind's commands as commander holds them, read in an app project, so that crossbind app's are among them, with a
// HOME of its own.
function commandTree() {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-reference-cli-'));
    try {
        const project = path.join(dir, 'project');
        fs.mkdirSync(project);
        fs.writeFileSync(path.join(project, 'package.json'), JSON.stringify({ name: 'reference-cli', private: true, type: 'module' }));
        const app = pathToFileURL(path.join(ROOT, 'extensions', 'app', 'crossbind.extension.js')).href;
        fs.writeFileSync(
            path.join(project, 'crossbind.config.js'),
            `import app from '${app}';\n\nexport default { paths: { base: ${JSON.stringify(ROOT)} }, extensions: [app()] };\n`,
        );
        const result = spawnSync(
            process.execPath,
            ['--import', new URL('./describe-cli.mjs', import.meta.url).href, path.join(ROOT, 'core', 'crossbind', 'src', 'cli.js'), 'app'],
            { cwd: project, encoding: 'utf8', env: { ...process.env, HOME: dir, USERPROFILE: dir } },
        );
        assert.equal(result.status, 0, result.stderr);
        return JSON.parse(result.stdout);
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
}

const flatten = (command, path = []) =>
    command.commands.flatMap((sub) => {
        const at = [...path, sub.name];
        return [{ path: at.join(' '), options: sub.options }, ...flatten(sub, at)];
    });

const pages = Object.fromEntries(
    await Promise.all(
        fs
            .readdirSync(PAGES)
            .filter((file) => file.endsWith('.js'))
            .map(async (file) => [file.replace(/\.js$/, ''), (await import(new URL(file, PAGES))).default]),
    ),
);

// What a page names: the code in its entries' names and in its tables' first cells.
function named(page) {
    const names = page.blocks.flatMap((block) => {
        if (block.type === 'entries') return block.items.map((item) => item.name);
        if (block.type === 'table') return block.rows.map(([first]) => first);
        return [];
    });
    const spans = names.flatMap((name) => [...name.matchAll(/`([^`]+)`/g)].map(([, span]) => span));
    return {
        commands: new Set(spans.map((span) => /^[a-z][a-z-]*(?: [a-z][a-z-]*)*(?= |$)/.exec(span)?.[0]).filter(Boolean)),
        options: new Set(spans.flatMap((span) => span.match(/(?<![\w-])--?[a-zA-Z][\w-]*/g) ?? [])),
        keys: new Set(spans.filter((span) => /^[A-Z][A-Z0-9_]+$/.test(span))),
    };
}

const commands = flatten(commandTree());
const pageOf = (command) => {
    const top = command.path.split(' ')[0];
    return PAGE_OF[top] ?? top;
};

test('every command and option of the CLI has an entry on its reference page', () => {
    for (const command of commands) {
        const slug = pageOf(command);
        assert.ok(pages[slug], `crossbind ${command.path} has no page: write landing/src/reference/pages/cli/${slug}.js`);
        const { commands: given, options } = named(pages[slug]);
        if (command.path !== slug) assert.ok(given.has(command.path), `cli/${slug} has no entry for crossbind ${command.path}`);
        for (const { long, short } of command.options) {
            assert.ok(options.has(long ?? short), `cli/${slug} has no entry for crossbind ${command.path} ${long ?? short}`);
        }
    }
});

test('every command and option a reference page names is one of the CLI', () => {
    for (const [slug, page] of Object.entries(pages).filter(([slug]) => !NOT_COMMANDS.includes(slug))) {
        const own = commands.filter((command) => pageOf(command) === slug);
        assert.ok(own.length > 0, `cli/${slug} is the page of no command`);
        const { commands: given, options } = named(page);
        for (const name of given) assert.ok(own.some((command) => command.path === name), `cli/${slug} names crossbind ${name}, which is no command`);
        const taken = new Set(own.flatMap((command) => command.options.flatMap(({ long, short }) => [long, short])));
        for (const option of options) assert.ok(taken.has(option), `cli/${slug} names ${option}, which no command of it takes`);
    }
});

test("the overview's table gives every command", () => {
    const { commands: given } = named(pages.overview);
    for (const command of commands.filter(({ path }) => !path.includes(' '))) {
        assert.ok([...given].some((name) => name === command.path || name.startsWith(`${command.path} `)), `the CLI overview does not give crossbind ${command.path}`);
    }
});

test('the config page gives every key crossbind config keys lists, and no other', () => {
    const { keys } = named(pages.config);
    assert.deepEqual([...keys].sort(), Object.keys(systemKeys).sort());
});
