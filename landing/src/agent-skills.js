import { createHash } from 'node:crypto';
import {
    mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createSync } from 'tar';
import { GUIDE_PAGES } from './guide/nav.js';
import { pageDocument } from './llms/documents.js';
import { REFERENCE_PAGES } from './reference/nav.js';

// crossbind.dev/.well-known/agent-skills/ (the Agent Skills Discovery RFC, v0.2.0), which `npx skills add crossbind.dev`
// reads: the repository's one skill as an archive, built from agents/skills/crossbind and the guide's and the
// reference's pages, so it is what main holds.
export const AGENT_SKILLS_PATH = '/.well-known/agent-skills';
const SCHEMA = 'https://schemas.agentskills.io/discovery/0.2.0/schema.json';
const SKILL_DIR = fileURLToPath(new URL('../../agents/skills/crossbind/', import.meta.url));
// The Skills CLI refuses an index entry with a longer description.
const MAX_DESCRIPTION = 1024;
// Every entry gets the same time, so an unchanged skill makes the same bytes and keeps its digest.
const ENTRY_TIME = new Date(0);

const fieldOf = (frontmatter, name) => frontmatter?.match(new RegExp(`^${name}: (.+)$`, 'm'))?.[1];

function metadataOf(skillMd) {
    const frontmatter = readFileSync(skillMd, 'utf8').match(/^---\n([\s\S]*?)\n---\n/)?.[1];
    const name = fieldOf(frontmatter, 'name');
    const description = fieldOf(frontmatter, 'description');
    if (!name || !description) throw new Error(`${skillMd} has no name or no description in its frontmatter.`);
    if (description.length > MAX_DESCRIPTION) {
        throw new Error(`${skillMd}'s description is ${description.length} characters; the Skills CLI takes at most ${MAX_DESCRIPTION}.`);
    }
    return { name, description };
}

const filesOf = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(dir, join(entry.parentPath, entry.name)))
    .sort();

const archiveOf = (dir) => Buffer.concat([...createSync({ cwd: dir, gzip: true, portable: true, mtime: ENTRY_TIME }, filesOf(dir))]);

// Every page of the guide and the reference as its Markdown twin, under the path the site serves that at: the skill's
// references/guide/vite.md is crossbind.dev/guide/vite.md.
export const skillReferences = () => [...GUIDE_PAGES, ...REFERENCE_PAGES].map((page) => {
    const { path, markdown } = pageDocument(page);
    return { path: `references${path}`, body: markdown };
});

// Every file of the skill as it installs, by its path in it: the directory's own and the references.
export const skillFiles = (dir = SKILL_DIR, references = skillReferences()) => [
    ...filesOf(dir).map((file) => ({ path: file.split(sep).join('/'), body: readFileSync(join(dir, file)) })),
    ...references,
];

export function writeSkill(target, files = skillFiles()) {
    for (const { path, body } of files) {
        const file = join(target, path);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, body);
    }
}

export function agentSkillFiles(dir = SKILL_DIR, references = skillReferences()) {
    const stage = mkdtempSync(join(tmpdir(), 'crossbind-skill-'));
    try {
        writeSkill(stage, skillFiles(dir, references));
        const { name, description } = metadataOf(join(stage, 'SKILL.md'));
        const archive = archiveOf(stage);
        const url = `${AGENT_SKILLS_PATH}/${name}.tar.gz`;
        const digest = `sha256:${createHash('sha256').update(archive).digest('hex')}`;
        const index = { $schema: SCHEMA, skills: [{ name, type: 'archive', description, url, digest }] };
        return [
            { path: `${AGENT_SKILLS_PATH}/index.json`, body: `${JSON.stringify(index, null, 2)}\n` },
            { path: url, body: archive },
        ];
    } finally {
        rmSync(stage, { recursive: true, force: true });
    }
}
