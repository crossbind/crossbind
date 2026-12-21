import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import {
    mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, utimesSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { extractSync } from 'tar';
import { SITE, SKILL_COMMAND } from '../src/data.js';
import { agentSkillFiles, skillReferences } from '../src/agent-skills.js';
import { siteDocuments } from '../src/llms/documents.js';

// What crossbind.dev tells a coding agent beside its pages: the Content Signals in robots.txt, the Link header on the
// home page, and the repository's skill under /.well-known/agent-skills/ (the Agent Skills Discovery RFC, v0.2.0).

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const SKILL_DIR = fileURLToPath(new URL('../../agents/skills/crossbind/', import.meta.url));
const INDEX_PATH = '/.well-known/agent-skills/index.json';
const filesOf = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(dir, join(entry.parentPath, entry.name)).split('\\').join('/'))
    .sort();
const temporaryDir = (t) => {
    const dir = mkdtempSync(join(tmpdir(), 'agent-skills-'));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    return dir;
};
const indexOf = (files) => JSON.parse(files.find(({ path }) => path === INDEX_PATH).body);

test('robots.txt lets every crawler search, answer from and train on the site, and names the sitemap', () => {
    assert.equal(
        read('../public/robots.txt'),
        [
            'User-agent: *',
            'Content-Signal: search=yes, ai-input=yes, ai-train=yes',
            'Allow: /',
            '',
            `Sitemap: ${SITE}/sitemap.xml`,
            '',
        ].join('\n'),
    );
});

test('the home page links the documentation, skills and both discovery catalogs', () => {
    const headers = read('../public/_headers');
    const home = headers.match(/^\/\n((?: {2}.+\n)+)/m)?.[1];
    assert.ok(home, '_headers has no rule for /');
    assert.deepEqual(home.trim().match(/^Link: (.+)$/)?.[1].split(', '), [
        '</llms.txt>; rel="describedby"; type="text/plain"',
        '</.well-known/agent-skills/index.json>; rel="describedby"; type="application/json"',
        '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
        '</.well-known/ai-catalog.json>; rel="ai-catalog"; type="application/ai-catalog+json"',
    ]);
    assert.ok(headers.includes('/.well-known/ai-catalog.json\n  Content-Type: application/ai-catalog+json'));
});

test('the skill index lists the repository skill as an archive the Skills CLI accepts, whose digest is its bytes', () => {
    const files = agentSkillFiles();
    const index = indexOf(files);
    assert.equal(index.$schema, 'https://schemas.agentskills.io/discovery/0.2.0/schema.json');
    assert.equal(index.skills.length, 1);
    const [skill] = index.skills;
    assert.equal(skill.name, 'crossbind');
    assert.equal(skill.type, 'archive');
    assert.equal(skill.description, readFileSync(join(SKILL_DIR, 'SKILL.md'), 'utf8').match(/^description: (.+)$/m)[1]);
    assert.ok(skill.description.length <= 1024);
    assert.equal(skill.url, '/.well-known/agent-skills/crossbind.tar.gz');
    const archive = files.find(({ path }) => path === skill.url).body;
    assert.equal(skill.digest, `sha256:${createHash('sha256').update(archive).digest('hex')}`);
});

test('the archive holds every file of the skill as the repository has it, SKILL.md at its root, and every page of the guide and the reference as its Markdown twin', (t) => {
    const dir = temporaryDir(t);
    const archive = join(dir, 'skill.tar.gz');
    writeFileSync(archive, agentSkillFiles().find(({ path }) => path.endsWith('.tar.gz')).body);
    const unpacked = join(dir, 'skill');
    mkdirSync(unpacked);
    extractSync({ file: archive, cwd: unpacked });
    const references = skillReferences();
    assert.ok(filesOf(SKILL_DIR).includes('SKILL.md'));
    assert.deepEqual(filesOf(unpacked), [...filesOf(SKILL_DIR), ...references.map(({ path }) => path)].sort());
    for (const file of filesOf(SKILL_DIR)) {
        assert.deepEqual(readFileSync(join(unpacked, file)), readFileSync(join(SKILL_DIR, file)), file);
    }
    const twins = new Map(siteDocuments().map(({ path, markdown }) => [`references${path}`, markdown]));
    for (const path of ['references/guide.md', 'references/guide/vite.md', 'references/reference/cli.md', 'references/reference/js/app.md']) {
        assert.ok(references.some((reference) => reference.path === path), path);
    }
    for (const { path } of references) assert.equal(readFileSync(join(unpacked, path), 'utf8'), twins.get(path), path);
});

// The Skills CLI reinstalls a skill whose digest moved, so an unchanged skill keeps it from one deploy to the next.
test('the archive carries no time, so its digest moves only when the skill does', (t) => {
    const dir = temporaryDir(t);
    mkdirSync(join(dir, 'references'));
    writeFileSync(join(dir, 'SKILL.md'), '---\nname: crossbind\ndescription: A skill.\n---\n');
    writeFileSync(join(dir, 'references', 'a.md'), 'a\n');
    const digestOf = () => indexOf(agentSkillFiles(dir)).skills[0].digest;
    const archive = agentSkillFiles(dir).find(({ path }) => path.endsWith('.tar.gz')).body;
    assert.deepEqual([...archive.subarray(4, 8)], [0, 0, 0, 0], 'the gzip header has a time');
    const before = digestOf();
    for (const file of ['SKILL.md', 'references/a.md']) utimesSync(join(dir, file), new Date('2030-01-01'), new Date('2030-01-01'));
    assert.equal(digestOf(), before);
    writeFileSync(join(dir, 'references', 'a.md'), 'b\n');
    assert.notEqual(digestOf(), before);
});

test('stops the build on a skill whose description the Skills CLI would refuse', (t) => {
    const dir = temporaryDir(t);
    writeFileSync(join(dir, 'SKILL.md'), `---\nname: crossbind\ndescription: ${'x'.repeat(1025)}\n---\n`);
    assert.throws(() => agentSkillFiles(dir), /SKILL\.md.*1024/);
    writeFileSync(join(dir, 'SKILL.md'), '---\nname: crossbind\n---\n');
    assert.throws(() => agentSkillFiles(dir), /SKILL\.md.*description/);
});

test('the install command names the site that publishes the skill index', () => {
    assert.equal(SKILL_COMMAND, `npx skills add ${new URL(SITE).host} --global --yes`);
});
