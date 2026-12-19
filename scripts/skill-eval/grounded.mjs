// Whether an answer keeps to what exists: the `crossbind` commands, the `@crossbind/*` packages, the names a page
// imports from `@crossbind/extension-app/page` and `crossbind/licenses`, and the create-crossbind templates. The vocabulary comes from
// the documents an installed skill carries, the command line's own source and the workspace's packages.

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import { skillFiles } from '../../landing/src/agent-skills.js';

// The commands that take a command of their own as their next word.
const PARENT_COMMANDS = new Set(['app', 'config', 'docker-exec', 'remote', 'key']);
const IMPORT_MODULES = ['@crossbind/extension-app/page', 'crossbind/licenses'];

const FENCE = /```[^\n]*\n([\s\S]*?)```/g;
const SPAN = /`([^`\n]+)`/g;
// `crossbind` where a shell would take it as the command, then its first one or two words, whole: a word that goes on
// in a letter of another alphabet, as `masaüstü`, is prose.
const COMMAND = /(?:^\s*(?:\$ )?|&&\s*|;\s*|\bnpx |\bpnpm (?:exec |dlx )?|\byarn |\bbunx |\bnpm exec (?:-- )?)crossbind((?: +[a-z][a-z-]*(?![\p{L}\p{M}])){1,2})/gu;
const PACKAGE = /@crossbind\/([a-z0-9][a-z0-9-]*)/g;
// What comes right before a name the answer says is not there, as "there's no existing `@crossbind/extension-lz4`".
const NEGATED = /\b(?:no|not)\s+(?:existing\s+|such\s+)?[`'"*]*$/i;
const NAMED_IMPORT = /import\s*(?:type\s*)?\{([^}]*)\}\s*from\s*['"](@crossbind\/extension-app\/page|crossbind\/licenses)['"]/g;
const TEMPLATE = /npm create crossbind(?:@[\w.-]+)?\s+--\s+(?:<[^>]*>|[^\s<]\S*)\s+([^\n#&|;)]+)/g;
const SOURCE_COMMAND = /\b(program|command[A-Z][A-Za-z]*)\.command\('([a-z][a-z-]*)'/g;

// Each line of a fenced block and each inline span: where an answer writes what is to be typed.
export function codeSegments(markdown) {
    const fenced = [...markdown.matchAll(FENCE)].flatMap((match) => match[1].split('\n'));
    const inline = [...markdown.replaceAll(FENCE, '').matchAll(SPAN)].map((match) => match[1]);
    return [...fenced, ...inline];
}

function commandsOf(markdown) {
    return codeSegments(markdown).flatMap((segment) => (
        [...segment.matchAll(COMMAND)].map((match) => match[1].trim().split(/ +/))
    ));
}

function importsOf(markdown) {
    return [...markdown.matchAll(NAMED_IMPORT)].flatMap(([, names, module]) => (
        names.split(',').map((name) => name.trim().replace(/^type\s+/, '').split(/\s+as\s+/)[0]).filter(Boolean).map((name) => ({ name, module }))
    ));
}

function templatesOf(markdown) {
    return codeSegments(markdown).flatMap((segment) => (
        [...segment.matchAll(TEMPLATE)].map((match) => match[1].replaceAll('"', '').trim())
    ));
}

// The documents an installed skill carries, by their path in it: SKILL.md and the guide's and the reference's pages.
export const bundledDocuments = () => skillFiles()
    .filter((file) => file.path.endsWith('.md'))
    .map((file) => ({ path: file.path, text: String(file.body) }));

function packageNames(root) {
    const listed = spawnSync('git', ['ls-files', '*package.json'], { cwd: root, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
    if (listed.status !== 0) throw new Error(`git ls-files failed in ${root}: ${listed.stderr}`);
    const names = listed.stdout.split('\n').filter(Boolean).map((file) => {
        try {
            return JSON.parse(fs.readFileSync(path.join(root, file), 'utf8')).name;
        } catch {
            // A template's package.json may be a fragment that is no JSON by itself.
            return null;
        }
    });
    return new Set(names.filter(Boolean));
}

export function buildVocabulary(root) {
    const commands = new Set();
    const subcommands = new Set();
    const take = ([first, second]) => {
        commands.add(first);
        if (second && PARENT_COMMANDS.has(first)) subcommands.add(`${first} ${second}`);
    };
    const imports = new Map(IMPORT_MODULES.map((module) => [module, new Set()]));

    for (const { text } of bundledDocuments()) {
        commandsOf(text).forEach(take);
        for (const { name, module } of importsOf(text)) imports.get(module).add(name);
    }
    for (const file of ['bin.js', 'program.js', 'publish/commands.js']) {
        const source = fs.readFileSync(path.join(root, 'core', 'crossbind', 'src', file), 'utf8');
        for (const [, owner, name] of source.matchAll(SOURCE_COMMAND)) {
            const parent = owner.slice('command'.length).toLowerCase();
            // A third word, as `android` in `key create android`, goes unchecked.
            if (owner === 'program') take([name]);
            else if (PARENT_COMMANDS.has(parent)) take([parent, name]);
        }
    }

    const templates = new Set();
    for (const entry of JSON.parse(fs.readFileSync(path.join(root, 'tooling', 'create-app', 'src', 'manifest.json'), 'utf8'))) {
        const words = [entry.group, entry.framework ?? entry.label, ...(entry.framework ? [entry.label] : [])];
        // The scaffolder asks for what is left out, so each leading part of a template's words names a start.
        words.forEach((unused, index) => templates.add(words.slice(0, index + 1).join(' ').toLowerCase()));
    }

    return { commands, subcommands, packages: packageNames(root), imports, templates };
}

// What the answer names that the vocabulary has not, each once: [{ kind, text }]; an empty list for a grounded answer.
// A name in `given`, what the run was asked and what its tools read to it, is quoted, not made up.
export function ungrounded(answer, vocabulary, given = '') {
    const slips = new Map();
    const note = (kind, text) => slips.set(`${kind}: ${text}`, { kind, text });

    for (const [first, second] of commandsOf(answer)) {
        if (!vocabulary.commands.has(first)) note('command', `crossbind ${first}`);
        else if (second && PARENT_COMMANDS.has(first) && !vocabulary.subcommands.has(`${first} ${second}`)) note('command', `crossbind ${first} ${second}`);
    }
    for (const match of answer.matchAll(PACKAGE)) {
        const name = match[1];
        // `@crossbind/extension-<name>` and `@crossbind/extension-gdal-<platform>` stand for a family, not for one package.
        const isPlaceholder = name.endsWith('-') || '<*{$'.includes(answer[match.index + match[0].length] ?? ' ');
        const isNegated = NEGATED.test(answer.slice(Math.max(0, match.index - 40), match.index));
        if (!isPlaceholder && !isNegated && !vocabulary.packages.has(`@crossbind/${name}`)) note('package', `@crossbind/${name}`);
    }
    for (const { name, module } of importsOf(answer)) {
        if (!vocabulary.imports.get(module).has(name)) note('import', `${name} from ${module}`);
    }
    for (const template of templatesOf(answer)) {
        if (!template.includes('<') && !vocabulary.templates.has(template.toLowerCase())) note('template', template);
    }
    return [...slips.values()].filter(({ text }) => !given.includes(text));
}
