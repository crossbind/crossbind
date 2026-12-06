import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createSync } from 'tar';

// crossbind.dev/.well-known/agent-skills/ (the Agent Skills Discovery RFC, v0.2.0), which `npx skills add crossbind.dev`
// reads: the repository's one skill as an archive, built from agents/skills/crossbind, so it is what main holds.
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

export function agentSkillFiles(dir = SKILL_DIR) {
    const { name, description } = metadataOf(join(dir, 'SKILL.md'));
    const archive = archiveOf(dir);
    const url = `${AGENT_SKILLS_PATH}/${name}.tar.gz`;
    const digest = `sha256:${createHash('sha256').update(archive).digest('hex')}`;
    const index = { $schema: SCHEMA, skills: [{ name, type: 'archive', description, url, digest }] };
    return [
        { path: `${AGENT_SKILLS_PATH}/index.json`, body: `${JSON.stringify(index, null, 2)}\n` },
        { path: url, body: archive },
    ];
}
